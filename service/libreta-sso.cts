import type { IncomingMessage, ClientRequest } from 'node:http';

const http = require('node:http') as typeof import('node:http');
const https = require('node:https') as typeof import('node:https');
const {createHash, createHmac} = require('node:crypto') as typeof import('node:crypto');
const S = require('./security.cjs');

const clientId = 'melodiajest';
const productionIssuer = 'https://libreta.ru';
const productionSocket = '/run/melodiajest-sso/libreta.sock';
const callbackPath = '/api/service/v1/auth/libreta/callback';
const tokenPath = '/api/sso/token';
const lifetime = 600;
const opaque = /^[A-Za-z0-9_-]{43}$/;
const subjectId = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;

type Configuration = {issuer?: string; clientSecret: string; socket?: string};
type Flow = {state: string; verifier: string; sessionHash: string; expiresAt: number};
type Identity = {issuer: string; subject: string; displayName: string};
type SignIn = {mode: 'login' | 'link'; provider?: 'google' | 'yandex'};

function configure(input: Configuration | undefined, origin: URL, development: boolean, sessionSecret: string) {
    if (!input) return null;
    const issuer = new URL(input.issuer || productionIssuer);
    const loopback = development && ['127.0.0.1', 'localhost', '[::1]'].includes(issuer.hostname) &&
        ['http:', 'https:'].includes(issuer.protocol);
    S.check(issuer.origin === (input.issuer || productionIssuer) && (issuer.origin === productionIssuer || loopback) && issuer.origin !== origin.origin &&
        /^[A-Za-z0-9_-]{43,128}$/.test(input.clientSecret) && (loopback ? !input.socket : input.socket === productionSocket),
    500, 'LIBRETA_CONFIG', 'Неверная конфигурация входа через Libreta.');

    const redirectUri = () => origin.origin + callbackPath;
    const {socket, clientSecret} = input;
    const cookieName = development ? 'melodiajest-dev-libreta-flow' : '__Host-melodiajest-libreta-flow';
    const cookie = (value: string, age: number) => `${cookieName}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${age}${development ? '' : '; Secure'}`;
    const sign = (packed: string) => createHmac('sha256', sessionSecret).update('melodiajest-libreta-flow-v1\0' + packed).digest('base64url');

    function start(session: string, now: number, {mode, provider}: SignIn) {
        const flow: Flow = {state: S.token(), verifier: S.token(), sessionHash: S.sha(session), expiresAt: now + lifetime * 1000};
        const packed = Buffer.from(JSON.stringify(flow)).toString('base64url');
        const target = new URL('/sso/authorize', issuer);
        target.search = new URLSearchParams({client_id: clientId, response_type: 'code', redirect_uri: redirectUri(),
            state: flow.state, code_challenge_method: 'S256', code_challenge: createHash('sha256').update(flow.verifier).digest('base64url')}).toString();
        if (mode === 'link') target.searchParams.set('prompt', 'consent');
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

    async function exchange(code: string | null, flow: Flow): Promise<Identity> {
        S.check(code && opaque.test(code), 400, 'LIBRETA_CODE', 'Начни вход через Libreta заново.');
        const body = new URLSearchParams({grant_type: 'authorization_code', code: code!, code_verifier: flow.verifier, redirect_uri: redirectUri()}).toString();
        const headers = {Authorization: 'Basic ' + Buffer.from(clientId + ':' + clientSecret).toString('base64'),
            'Content-Type': 'application/x-www-form-urlencoded', 'Content-Length': Buffer.byteLength(body), Accept: 'application/json'};
        const requestOptions = {method: 'POST', headers, signal: AbortSignal.timeout(6000), agent: false as const};
        const data = await new Promise<unknown>((resolve, reject) => {
            const receive = (response: IncomingMessage) => { void readIdentity(response).then(resolve, reject); };
            const endpoint = new URL(tokenPath, issuer);
            const request: ClientRequest = socket
                ? http.request({...requestOptions, socketPath: socket, path: tokenPath}, receive)
                : (issuer.protocol === 'https:' ? https : http).request(endpoint, requestOptions, receive);
            request.once('error', reject);
            request.end(body);
        });
        const identity = data as Partial<{issuer: string; audience: string; subject: string; name: string}> | null;
        S.check(identity?.issuer === issuer.origin && identity.audience === clientId && typeof identity.subject === 'string' && subjectId.test(identity.subject),
            503, 'LIBRETA_IDENTITY', 'Не удалось проверить аккаунт Libreta.');
        const displayName = typeof identity?.name === 'string' ? identity.name.trim() : '';
        return {issuer: issuer.origin, subject: identity!.subject!,
            displayName: displayName && displayName.length <= 60 && !/[\u0000-\u001f\u007f]/.test(displayName) ? displayName : 'Музыкант'};
    }

    return {issuer: issuer.origin, start, read, exchange, clearCookie: cookie('', 0)};
}

async function readIdentity(response: IncomingMessage): Promise<unknown> {
    if (response.statusCode !== 200 || response.headers['content-type']?.split(';')[0].trim() !== 'application/json') {
        response.destroy();
        throw new S.ServiceError(503, 'LIBRETA_EXCHANGE', 'Libreta не подтвердила вход. Попробуй ещё раз.');
    }
    const bytes: Buffer[] = [];
    let size = 0;
    for await (const part of response) {
        size += part.length;
        S.check(size <= 4096, 503, 'LIBRETA_EXCHANGE', 'Libreta вернула некорректный ответ.');
        bytes.push(part);
    }
    return JSON.parse(Buffer.concat(bytes).toString('utf8'));
}

module.exports = {configure, productionSocket};
