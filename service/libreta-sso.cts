import type { IncomingMessage, ClientRequest } from 'node:http';

const http = require('node:http') as typeof import('node:http');
const https = require('node:https') as typeof import('node:https');
const {createHash, createHmac, createCipheriv, createDecipheriv, randomBytes} = require('node:crypto') as typeof import('node:crypto');
const S = require('./security.cjs');

const clientId = 'melodiajest';
const productionIssuer = 'https://libreta.ru';
const productionSocket = '/run/melodiajest-sso/libreta.sock';
const callbackPath = '/api/service/v1/auth/libreta/callback';
const issuers = {
    libreta: {origin: productionIssuer, socket: productionSocket, authorize: '/sso/authorize', token: '/api/sso/token', callback: callbackPath},
    praicer: {origin: 'https://praicer.ru', socket: '/run/melodiajest-sso/praicer.sock', authorize: '/sso/melodiajest',
        token: '/api/sso/melodiajest/token', callback: callbackPath + '?entry=praicer'}
} as const;
const lifetime = 600;
const readinessGrant = 'urn:melodiajest:sso:readiness';
const opaque = /^[A-Za-z0-9_-]{43}$/;
const subjectId = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;

type Configuration = {issuer?: string; clientSecret: string; socket?: string};
type Entry = keyof typeof issuers;
type Flow = {state: string; verifier: string; sessionHash: string; expiresAt: number; network?: string};
type Identity = {issuer: string; subject: string; displayName: string; libretaSubject?: string};
type SignIn = {mode: 'login' | 'link'; provider?: 'google' | 'yandex'; network?: string};
type Choice = {entry: Entry; profile?: Identity};
type Attempt = {
    id: string; sessionHash: string; expiresAt: number; automatic: boolean;
    waiting: Entry[]; current: Entry | null; choices: Choice[]; unavailable: boolean;
};

function configure(input: Configuration | undefined, origin: URL, development: boolean, sessionSecret: string, entry: Entry = 'libreta') {
    if (!input) return null;
    const policy = issuers[entry];
    const issuer = new URL(input.issuer || policy.origin);
    const loopback = development && ['127.0.0.1', 'localhost', '[::1]'].includes(issuer.hostname) &&
        ['http:', 'https:'].includes(issuer.protocol);
    S.check(issuer.origin === (input.issuer || policy.origin) && (issuer.origin === policy.origin || loopback) && issuer.origin !== origin.origin &&
        /^[A-Za-z0-9_-]{43,128}$/.test(input.clientSecret) && (loopback ? !input.socket : input.socket === policy.socket),
    500, 'SSO_CONFIG', 'Неверная конфигурация входа через ' + entry + '.');

    const redirectUri = () => origin.origin + policy.callback;
    const {socket, clientSecret} = input;
    const cookieName = (development ? 'melodiajest-dev-' : '__Host-melodiajest-') + entry + '-flow';
    const cookie = (value: string, age: number) => `${cookieName}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${age}${development ? '' : '; Secure'}`;
    const sign = (packed: string) => createHmac('sha256', sessionSecret).update('melodiajest-' + entry + '-flow-v1\0' + packed).digest('base64url');

    function start(session: string, now: number, {mode, provider, network}: SignIn) {
        const flow: Flow = {state: S.token(), verifier: S.token(), sessionHash: S.sha(session), expiresAt: now + lifetime * 1000,
            ...(network ? {network} : {})};
        const packed = Buffer.from(JSON.stringify(flow)).toString('base64url');
        const target = new URL(policy.authorize, issuer);
        target.search = new URLSearchParams({client_id: clientId, response_type: 'code', redirect_uri: redirectUri(),
            state: flow.state, code_challenge_method: 'S256', code_challenge: createHash('sha256').update(flow.verifier).digest('base64url')}).toString();
        if (network) target.searchParams.set('prompt', 'none');
        else if (mode === 'link') target.searchParams.set('prompt', 'consent');
        if (provider) target.searchParams.set('provider', provider);
        return {url: target.href, cookie: cookie(packed + '.' + sign(packed), lifetime)};
    }

    function read(header: string | undefined, parameters: URLSearchParams, session: string, now: number): Flow | null {
        const matches = String(header || '').split(';').map(part => part.trim()).filter(part => part.startsWith(cookieName + '='));
        if (matches.length !== 1 || parameters.getAll('iss').length !== 1 || parameters.get('iss') !== issuer.origin ||
            parameters.getAll('state').length !== 1) return null;
        const match = /^([A-Za-z0-9_-]{1,512})\.([A-Za-z0-9_-]{43})$/.exec(matches[0].slice(cookieName.length + 1));
        if (!match || !S.constantEqual(match[2], sign(match[1]))) return null;
        const flow: Flow = JSON.parse(Buffer.from(match[1], 'base64url').toString('utf8'));
        return flow.expiresAt > now && S.constantEqual(flow.state, parameters.get('state')) &&
            S.constantEqual(flow.sessionHash, S.sha(session)) ? flow : null;
    }

    function post(parameters: URLSearchParams, timeout: number): Promise<unknown> {
        const body = parameters.toString();
        const headers = {Authorization: 'Basic ' + Buffer.from(clientId + ':' + clientSecret).toString('base64'),
            'Content-Type': 'application/x-www-form-urlencoded', 'Content-Length': Buffer.byteLength(body), Accept: 'application/json'};
        const requestOptions = {method: 'POST', headers, signal: AbortSignal.timeout(timeout), agent: false as const};
        return new Promise<unknown>((resolve, reject) => {
            const receive = (response: IncomingMessage) => { void readIdentity(response).then(resolve, reject); };
            const endpoint = new URL(policy.token, issuer);
            const request: ClientRequest = socket
                ? http.request({...requestOptions, socketPath: socket, path: policy.token}, receive)
                : (issuer.protocol === 'https:' ? https : http).request(endpoint, requestOptions, receive);
            request.once('error', reject);
            request.end(body);
        });
    }

    async function ready() {
        try {
            const result = await post(new URLSearchParams({grant_type: readinessGrant}), 1800);
            return (result as {ready?: unknown} | null)?.ready === true;
        } catch { return false; }
    }

    async function exchange(code: string | null, flow: Flow): Promise<Identity> {
        S.check(code && opaque.test(code), 400, 'SSO_CODE', 'Начни вход заново.');
        const data = await post(new URLSearchParams({grant_type: 'authorization_code', code: code!,
            code_verifier: flow.verifier, redirect_uri: redirectUri()}), 6000);
        const identity = data as Partial<{issuer: string; audience: string; subject: string; name: string; libretaSubject: string | null}> | null;
        S.check(identity?.issuer === issuer.origin && identity.audience === clientId && typeof identity.subject === 'string' && subjectId.test(identity.subject),
            503, 'SSO_IDENTITY', 'Не удалось проверить аккаунт ' + entry + '.');
        const displayName = typeof identity?.name === 'string' ? identity.name.trim() : '';
        const checked: Identity = {issuer: issuer.origin, subject: identity!.subject!,
            displayName: displayName && displayName.length <= 60 && !/[\u0000-\u001f\u007f]/.test(displayName) ? displayName : 'Музыкант'};
        if (entry === 'praicer' && identity!.libretaSubject != null) {
            S.check(typeof identity!.libretaSubject === 'string' && subjectId.test(identity!.libretaSubject),
                503, 'SSO_IDENTITY', 'Не удалось проверить связь с libreta.');
            checked.libretaSubject = identity!.libretaSubject!;
        }
        return checked;
    }

    return {entry, issuer: issuer.origin, start, read, ready, exchange, clearCookie: cookie('', 0)};
}

function networkState(sessionSecret: string, development: boolean) {
    const name = development ? 'melodiajest-dev-network-flow' : '__Host-melodiajest-network-flow';
    const key = createHmac('sha256', sessionSecret).update('melodiajest-network-flow-v1').digest();
    const lifetimeSeconds = 300;
    const cookie = (value: string, age: number) => `${name}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${age}${development ? '' : '; Secure'}`;

    function create(session: string, now: number, automatic: boolean, waiting: Entry[], unavailable: boolean): Attempt {
        return {id: S.token(), sessionHash: S.sha(session), expiresAt: now + lifetimeSeconds * 1000,
            automatic, waiting, current: null, choices: [], unavailable};
    }
    function write(attempt: Attempt, now: number) {
        const iv = randomBytes(12);
        const cipher = createCipheriv('aes-256-gcm', key, iv);
        const data = Buffer.concat([cipher.update(JSON.stringify(attempt), 'utf8'), cipher.final()]);
        const value = Buffer.concat([iv, cipher.getAuthTag(), data]).toString('base64url');
        return cookie(value, Math.max(0, Math.ceil((attempt.expiresAt - now) / 1000)));
    }
    function read(header: string | undefined, session: string, now: number): Attempt | null {
        const matches = String(header || '').split(';').map(part => part.trim()).filter(part => part.startsWith(name + '='));
        if (matches.length !== 1) return null;
        const value = matches[0].slice(name.length + 1);
        if (!/^[A-Za-z0-9_-]{38,3200}$/.test(value)) return null;
        try {
            const packed = Buffer.from(value, 'base64url');
            const decipher = createDecipheriv('aes-256-gcm', key, packed.subarray(0, 12));
            decipher.setAuthTag(packed.subarray(12, 28));
            const attempt: Attempt = JSON.parse(Buffer.concat([decipher.update(packed.subarray(28)), decipher.final()]).toString('utf8'));
            return attempt.expiresAt > now && S.constantEqual(attempt.sessionHash, S.sha(session)) ? attempt : null;
        } catch { return null; }
    }
    return {create, write, read, clearCookie: cookie('', 0)};
}

async function readIdentity(response: IncomingMessage): Promise<unknown> {
    if (response.statusCode !== 200 || response.headers['content-type']?.split(';')[0].trim() !== 'application/json') {
        response.destroy();
        throw new S.ServiceError(503, 'SSO_EXCHANGE', 'Не удалось подтвердить вход. Попробуй ещё раз.');
    }
    const bytes: Buffer[] = [];
    let size = 0;
    for await (const part of response) {
        size += part.length;
        S.check(size <= 4096, 503, 'SSO_EXCHANGE', 'Сервис входа вернул некорректный ответ.');
        bytes.push(part);
    }
    return JSON.parse(Buffer.concat(bytes).toString('utf8'));
}

module.exports = {configure, networkState, productionSocket};
