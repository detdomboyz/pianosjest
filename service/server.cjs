'use strict';
// A separate account API. Never imports the single-user Windows server.cjs.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { openRepository } = require('./repository.cjs');
const {PostgresDatabase}=require('./database.cjs');
const S = require('./security.cjs');
const V = require('./validation.cjs');
const {createGame}=require('./game.cjs');
const {createCaptcha, PURPOSES}=require('./captcha.cjs');
const API = '/api/service/v1';
const ID = '[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}';
const CONTRACT_FILES = Object.freeze(['catalog-transfer.js', 'catalog-personalization.js', 'music-document.js', 'piano-catalog-adapter.js', 'practice-assessment.js']);
const IMPLEMENTATION_FILES = Object.freeze(require('./implementation-files.json').sort());
function secretAt(directory) {
    const name = path.join(directory, 'session-secret');
    if (!fs.existsSync(name)) {
        try {
            fs.writeFileSync(name, crypto.randomBytes(32).toString('hex') + '\n', { flag: 'wx', mode: 0o600 });
        }
        catch (error) {
            if (error.code !== 'EEXIST')
                throw error;
        }
    }
    S.check(!fs.lstatSync(name).isSymbolicLink() && fs.statSync(name).isFile(), 500, 'SECRET', 'Некорректный файл секрета.');
    const secret = fs.readFileSync(name, 'utf8').trim();
    S.check(/^[a-f0-9]{64}$/.test(secret), 500, 'SECRET', 'Некорректный секрет сессий.');
    return secret;
}
function config(input) {
    const origin = new URL(input.origin || 'http://127.0.0.1:63370');
    const development = input.development === true;
    S.check(origin.origin === (input.origin || origin.origin) && (origin.protocol === 'https:' || (development && origin.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(origin.hostname))), 500, 'ORIGIN_CONFIG', 'Укажи канонический HTTPS-адрес сервиса.');
    S.check(!input.chiefAdminSubject || /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(input.chiefAdminSubject),
        500, 'ADMIN_CONFIG', 'Некорректная настройка главного администратора.');
    const dataDir = path.resolve(input.dataDir);
    fs.mkdirSync(dataDir, { recursive: true, mode: 0o700 });
    const actual = fs.realpathSync(dataDir);
    S.check((process.platform === 'win32' ? actual.toLowerCase() === dataDir.toLowerCase() : actual === dataDir) && !fs.lstatSync(dataDir).isSymbolicLink(), 500, 'DATA_DIRECTORY', 'Каталог данных не должен быть ссылкой.');
    return { ...input, origin, development, dataDir };
}
async function createService(input) {
    const options = config(input);
    const store = await openRepository({ filename: path.join(options.dataDir, 'accounts.sqlite'), database: input.database });
    const now = options.now || Date.now;
    let secret, libreta, praicer, network, captcha;
    try {
        secret = secretAt(options.dataDir);
        if (options.libreta || options.praicer) {
            const {configure, networkState} = require('./libreta-sso.cts');
            libreta = configure(options.libreta, options.origin, options.development, secret);
            praicer = configure(options.praicer, options.origin, options.development, secret, 'praicer');
            S.check(!libreta || !praicer || (libreta.issuer !== praicer.issuer && options.libreta.clientSecret !== options.praicer.clientSecret),
                500, 'SSO_CONFIG', 'Для каждого способа входа нужны отдельные параметры.');
            network = networkState(secret, options.development);
        }
        captcha = options.captchaEnabled === true ? createCaptcha({secret, now, claim: store.claimCaptcha}) : null;
    } catch (error) { await store.close(); throw error; }
    const libretaIssuer = libreta?.issuer || 'https://libreta.ru';
    const praicerIssuer = praicer?.issuer || 'https://praicer.ru';
    const ssoClients = [libreta, praicer].filter(Boolean);
    const contracts = Object.fromEntries(CONTRACT_FILES.map(name => [name, S.sha(fs.readFileSync(path.join(__dirname, '..', name)))]));
    const implementation = Object.fromEntries(IMPLEMENTATION_FILES.map(name => { const bytes = fs.readFileSync(path.join(__dirname, '..', name)); return [name, { bytes: bytes.length, sha256: S.sha(bytes) }]; }));
    const implementationSha256 = S.sha(JSON.stringify(implementation));
    const game=createGame(store,input.courseRegistry);
    const cookieName = options.development ? 'melodiajest-dev-session' : '__Host-melodiajest-session';
    const dummyHash = await S.hashPassword(crypto.randomBytes(24).toString('base64url'));
    let authJobs = 0, bodyJobs = 0, ssoJobs = 0;
    const jsonHeaders = Object.freeze({ 'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer',
            'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'" });
    function sendBytes(res, status, raw, extra = {}) {
        res.writeHead(status, { ...jsonHeaders, 'Content-Length': raw.length, ...extra });
        res.end(raw);
    }
    function send(res, status, data, extra = {}) {
        return sendBytes(res, status, Buffer.from(JSON.stringify(data) + '\n'), extra);
    }
    function matchesCourseValidator(value, digest) {
        if (typeof value !== 'string' || value.length > 4096) return false;
        if (/^[\t ]*\*[\t ]*$/.test(value)) return true;
        let at = 0, matched = false;
        const ows = () => { while (value[at] === ' ' || value[at] === '\t') at++; };
        while (at < value.length) {
            ows();
            if (value[at] === ',') { at++; continue; }
            if (at === value.length) break;
            if (value.slice(at, at + 2) === 'W/') at += 2;
            if (value[at++] !== '"') return false;
            const start = at;
            while (at < value.length && value[at] !== '"') {
                const code = value.charCodeAt(at);
                // etagc: visible characters except quote,plus obs-text.
                // A comma inside an opaque tag is not a list separator.
                if (code < 0x21 || code === 0x7f || code > 0xff) return false;
                at++;
            }
            if (at === value.length) return false;
            matched = value.slice(start, at) === digest || matched;
            at++; ows();
            if (at < value.length && value[at++] !== ',') return false;
        }
        // Validate the entire field before accepting any matching member.
        return matched;
    }
    function sendCourse(req, res, data) {
        // Includes current public rating aggregates as well as the registry.
        // course.contentSha256 alone does not cover those mutable ratings.
        const raw = Buffer.from(JSON.stringify(data) + '\n');
        const digest = crypto.createHash('sha256').update(raw).digest('hex');
        const headers = { 'Cache-Control': 'public, no-cache', ETag: 'W/"' + digest + '"', Vary: 'Accept-Encoding' };
        if (matchesCourseValidator(req.headers['if-none-match'], digest)) {
            res.writeHead(304, { ...jsonHeaders, ...headers });
            res.end();
            return;
        }
        return sendBytes(res, 200, raw, headers);
    }
    function cookie(raw, expires = false) {
        return `${cookieName}=${raw || ''}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${expires ? 0 : 7 * 86400}${options.development ? '' : '; Secure'}`;
    }
    async function rate(req, group, limit, seconds, account = '') {
        const address = options.trustProxy ? String(req.headers['x-real-ip'] || req.socket.remoteAddress) : req.socket.remoteAddress;
        const bucket = crypto.createHmac('sha256', secret).update(group + '\0' + (account || address)).digest('hex');
        (await store.rate(bucket, limit, seconds * 1000, now()));
    }
    async function expensive(fn) {
        S.check(authJobs < 2, 503, 'AUTH_BUSY', 'Вход временно занят. Повтори через несколько секунд.');
        authJobs++;
        try {
            return await fn();
        }
        finally {
            authJobs--;
        }
    }
    async function authenticate(req, { required = false, mutation = false } = {}) {
        const raw = S.cookieValue(req.headers.cookie, cookieName);
        const session = (await store.session(raw, now()));
        if (required) {
            S.check(session?.user_id, 401, 'SIGN_IN_REQUIRED', 'Войди, чтобы сохранить личные изменения.');
            S.check(req.headers['x-melodiajest-account'] === session.user_id, 409, 'ACCOUNT_CHANGED', 'Аккаунт в другой вкладке изменился. Сохрани свою копию и войди заново.');
        }
        if (mutation) {
            S.check(req.headers.origin === options.origin.origin, 403, 'ORIGIN', 'Запрос должен исходить с сайта MelodiaJest.');
            S.check(!req.headers['sec-fetch-site'] || req.headers['sec-fetch-site'] === 'same-origin' || req.headers['sec-fetch-site'] === 'none', 403, 'ORIGIN', 'Межсайтовый запрос отклонён.');
            S.check(session && S.constantEqual(req.headers['x-melodiajest-csrf'], S.csrf(secret, raw)), 403, 'CSRF', 'Обнови страницу перед сохранением.');
        }
        return { raw, session, user: session?.user_id ? (await store.getUser(session.user_id)) : null };
    }
    async function isChiefAdmin(user){
        if(!user||!options.chiefAdminSubject)return false;
        const [owner]=await store.identityOwners([{issuer:libretaIssuer,subject:options.chiefAdminSubject}]);
        return owner===user.id;
    }
    async function sessionResult(user, raw, methods = {}) {
        return { serviceVersion: 1, user, csrfToken: S.csrf(secret, raw), passwordEnabled: methods.password === true,
            permissions: { chiefAdmin: await isChiefAdmin(user) },
            registration: { kind: 'username-password', recovery: 'one-time-code' },
            captcha: { enabled: Boolean(captcha) },
            sso: { enabled: Boolean(libreta), linked: methods.libreta === true, linking: 'explicit-authenticated-link',
                ...(praicer ? {praicer: {enabled: true, linked: methods.praicer === true}} : {}),
                ...(network ? {network: {enabled: true}} : {}) },
            personalProgress: 'database-and-versioned-browser-history' };
    }
    async function rotate(req, res, user, oldRaw, extra = {}, expectedPasswordHash) {
        const raw = S.token();
        const methods = await store.atomic(async () => {
            if(expectedPasswordHash)S.check((await store.credentials(user.username))?.password_hash===expectedPasswordHash,409,'CREDENTIAL_CHANGED','Доступ уже изменился. Войди заново.');
            const methods = await store.accountMethods(user.id, libretaIssuer, praicerIssuer);
            (await store.revokeSession(oldRaw)); (await store.newSession(raw, user.id, now()));
            return methods;
        },user.id);
        send(res, 200, { ...await sessionResult(user, raw, methods), ...extra }, { 'Set-Cookie': cookie(raw) });
    }
    function requireWritable() {
        S.check(options.maintenanceReadOnly !== true, 503, 'MAINTENANCE_READ_ONLY', 'Обновление сервиса: чтение доступно, сохранение скоро возобновится. Твой черновик остаётся у тебя.');
        const space = options.diskFreeBytes ? options.diskFreeBytes() : (() => { const stat = fs.statfsSync(options.dataDir); return stat.bavail * stat.bsize; })();
        S.check(space >= 512 * 1024 * 1024, 503, 'DISK_RESERVE', 'Сохранение временно приостановлено: сервису нужно место для безопасной копии. Текущие данные сохранены.');
    }
    function ssoRedirect(res, location, cookies = []) {
        return sendBytes(res, 303, Buffer.alloc(0), {Location: location,
            ...(cookies.length ? {'Set-Cookie': cookies} : {})});
    }
    function ssoReturn(res, entry, result, cookies = []) { return ssoRedirect(res, '/account.html?' + entry + '=' + result, cookies); }
    function ssoAlias(profile) {
        return profile.libretaSubject ? {issuer: libretaIssuer, subject: profile.libretaSubject} : null;
    }
    async function authorizeSso(req, client, code, flow) {
        requireWritable();
        await rate(req, client.entry + '-callback', 30, 600);
        S.check(ssoJobs < 4, 503, 'AUTH_BUSY', 'Вход временно занят. Повтори через несколько секунд.');
        ssoJobs++;
        try { return await client.exchange(code, flow); }
        finally { ssoJobs--; }
    }
    async function completeSso(profile, entry, auth) {
        requireWritable();
        const raw = S.token();
        await store.completeSso(profile, ssoAlias(profile), entry, auth.raw, auth.user?.id || null, raw, options.registrationEnabled !== false, now());
        return cookie(raw);
    }
    function ssoFailure(error) {
        if (error.code === 'SSO_LINKED') return 'conflict';
        if (error.code === 'SSO_SESSION') return 'expired';
        if (error.code === 'REGISTRATION_NOT_OPEN') return 'closed';
        if (!(error instanceof S.ServiceError)) options.onError?.({code: 'SSO_UNAVAILABLE', name: error.name});
        return 'unavailable';
    }
    function nextNetworkProbe(attempt, raw) {
        attempt.current = attempt.waiting.shift() || null;
        if (!attempt.current) return null;
        const client = ssoClients.find(provider => provider.entry === attempt.current);
        const flow = client.start(raw, now(), {mode: 'login', network: attempt.id});
        return {url: flow.url, cookies: [flow.cookie, network.write(attempt, now())]};
    }
    async function matchingNetworkProfile(choices) {
        const compatible = [];
        for (const choice of choices) {
            const alias = ssoAlias(choice.profile);
            const owners = new Set((await store.identityOwners(alias ? [choice.profile, alias] : [choice.profile])).filter(Boolean));
            if (owners.size > 1) return null;
            compatible.push({choice, owner: owners.values().next().value});
        }
        const [first, second] = compatible;
        if (!second) return first;
        if (first.owner && second.owner && first.owner !== second.owner) return null;
        const praicer = compatible.find(item => item.choice.entry === 'praicer');
        const libreta = compatible.find(item => item.choice.entry === 'libreta');
        const sameAlias = praicer?.choice.profile.libretaSubject === libreta?.choice.profile.subject && !!libreta;
        if (sameAlias) return {choice: praicer.choice, owner: praicer.owner || libreta.owner};
        return first.owner && first.owner === second.owner ? first : null;
    }
    async function networkCallback(req, res, parameters, client, auth, flow) {
        const attempt = network.read(req.headers.cookie, auth.raw, now());
        if (!attempt || auth.user || attempt.id !== flow.network || attempt.current !== client.entry)
            return ssoReturn(res, 'network', 'expired');
        const cookies = [client.clearCookie];
        const error = parameters.getAll('error').length === 1 && !parameters.has('code') ? parameters.get('error') : null;
        if (error === 'consent_required') attempt.choices.push({entry: client.entry});
        else if (error !== 'login_required') {
            try {
                S.check(parameters.getAll('code').length === 1 && !parameters.has('error'), 400, 'SSO_CODE', 'Начни вход заново.');
                const profile = await authorizeSso(req, client, parameters.get('code'), flow);
                attempt.choices.push({entry: client.entry, profile});
            } catch { attempt.unavailable = true; }
        }
        const next = nextNetworkProbe(attempt, auth.raw);
        if (next) return ssoRedirect(res, next.url, [...cookies, ...next.cookies]);
        cookies.push(network.clearCookie);
        if (!attempt.choices.length) return ssoReturn(res, 'network', attempt.unavailable ? 'unavailable' : 'no-session', cookies);
        const verified = attempt.choices.filter(choice => choice.profile);
        try {
            if (!verified.length) {
                const issuer = ssoClients.find(provider => provider.entry === attempt.choices[0].entry);
                const confirmation = issuer.start(auth.raw, now(), {mode: 'login'});
                return ssoRedirect(res, confirmation.url, [...cookies, confirmation.cookie]);
            }
            // A consent prompt carries no identity. Keep an existing profile available
            // while requiring confirmation before creating one with an unresolved provider.
            const requireExistingProfile = attempt.automatic || verified.length < attempt.choices.length;
            const match = await matchingNetworkProfile(verified);
            if (match && (match.owner || !requireExistingProfile)) {
                const {profile, entry} = match.choice;
                return ssoReturn(res, 'network', 'signed-in', [...cookies, await completeSso(profile, entry, auth)]);
            }
            attempt.choices = match ? [match.choice] : verified;
            cookies.pop();
            return ssoReturn(res, 'network', 'choose', [...cookies, network.write(attempt, now())]);
        } catch (failure) { return ssoReturn(res, 'network', ssoFailure(failure), cookies); }
    }
    async function ssoCallback(req, res, parameters, client) {
        const auth = await authenticate(req);
        const flow = auth.session && client.read(req.headers.cookie, parameters, auth.raw, now());
        const {entry} = client;
        if (!flow) return ssoReturn(res, entry, 'expired');
        if (flow.network) return networkCallback(req, res, parameters, client, auth, flow);
        const cookies = [client.clearCookie];
        if (parameters.getAll('error').length === 1 && parameters.get('error') === 'access_denied' && !parameters.has('code'))
            return ssoReturn(res, entry, 'cancelled', cookies);
        if (parameters.getAll('code').length !== 1 || parameters.has('error')) return ssoReturn(res, entry, 'expired', cookies);
        try {
            const profile = await authorizeSso(req, client, parameters.get('code'), flow);
            return ssoReturn(res, entry, auth.user ? 'linked' : 'signed-in', [...cookies, await completeSso(profile, entry, auth)]);
        } catch (error) { return ssoReturn(res, entry, ssoFailure(error), cookies); }
    }
    async function body(req, maxBytes = 8192) {
        S.check(bodyJobs < 2, 503, 'BODY_BUSY', 'Сервис занят сохранением. Повтори через несколько секунд.');
        bodyJobs++;
        try {
            S.check((req.headers['content-type'] || '').split(';')[0].trim() === 'application/json', 415, 'CONTENT_TYPE', 'Ожидается JSON.');
            const length = req.headers['content-length'];
            S.check(length === undefined || (/^\d+$/.test(length) && Number(length) <= maxBytes), 413, 'BODY_SIZE', 'Слишком большой запрос.');
            const parts = [];
            let size = 0;
            for await (const part of req) {
                size += part.length;
                S.check(size <= maxBytes, 413, 'BODY_SIZE', 'Слишком большой запрос.');
                parts.push(part);
            }
            return V.boundedJson(Buffer.concat(parts).toString('utf8'), maxBytes);
        }
        finally {
            bodyJobs--;
        }
    }
    const server = http.createServer({ maxHeaderSize: 8192, requestTimeout: 15000, headersTimeout: 10000, keepAliveTimeout: 5000 }, (req, res) => {
        void route(req, res).catch(error => {
            if (res.headersSent || res.destroyed)
                return res.destroy();
            const known = error instanceof S.ServiceError;
            // Never log a request body, password, recovery code, cookie or private music.
            if (!known && options.onError)
                options.onError({ code: 'INTERNAL_ERROR', name: error.name });
            send(res, known ? error.status : 503, { error: { code: known ? error.code : 'TEMPORARILY_UNAVAILABLE', message: known ? error.message : 'Сервис временно недоступен. Сохрани свой вариант и повтори позже.' } }, { 'Connection': 'close', ...(known && error.status === 429 ? { 'Retry-After': '900' } : {}) });
        });
    });
    server.maxConnections = 80;
    server.maxRequestsPerSocket = 100;
    async function route(req, res) {
        S.check(req.headers.host === options.origin.host, 421, 'HOST', 'Недопустимый адрес сервиса.');
        S.check(['GET', 'POST', 'PUT'].includes(req.method), 405, 'METHOD', 'Метод не поддерживается.');
        const url = new URL(req.url, options.origin);
        S.check(url.pathname.startsWith(API + '/') && !/%|\\|\.\./.test(url.pathname), 404, 'NOT_FOUND', 'Путь не найден.');
        const route = url.pathname.slice(API.length);
        if (req.method === 'GET' && route === '/health') {
            const databaseHealth = await (await store.health());
            return send(res, 200, { ...databaseHealth, status: 'ok', serviceVersion: 1, schemaVersion: 1, contracts, implementationSha256, registrationEnabled: options.registrationEnabled !== false, captchaEnabled: Boolean(captcha), maintenanceReadOnly:options.maintenanceReadOnly===true,courseSha256:game.course.contentSha256 });
        }
        if (req.method !== 'GET') requireWritable();
        if (req.method === 'GET' && route === '/session') {
            const old = (await authenticate(req));
            if (old.session) {
                const methods = old.user ? await store.accountMethods(old.user.id, libretaIssuer, praicerIssuer) : undefined;
                return send(res, 200, await sessionResult(old.user, old.raw, methods));
            }
            (await rate(req, 'session', 120, 3600));
            const raw = S.token();
            (await store.newSession(raw, null, now()));
            return send(res, 200, await sessionResult(null, raw), { 'Set-Cookie': cookie(raw) });
        }
        if (req.method === 'GET' && route === '/auth/challenge') {
            S.check(captcha, 404, 'NOT_FOUND', 'Проверка безопасности не подключена.');
            const purpose = url.searchParams.get('purpose');
            S.check(url.searchParams.getAll('purpose').length === 1 && PURPOSES.includes(purpose), 400, 'CAPTCHA_PURPOSE', 'Выбери способ входа заново.');
            S.check(purpose !== 'register' || options.registrationEnabled !== false, 503, 'REGISTRATION_NOT_OPEN', 'Регистрация ещё готовится. Повтори позже.');
            S.check(!req.headers['sec-fetch-site'] || ['same-origin', 'none'].includes(req.headers['sec-fetch-site']),
                403, 'ORIGIN', 'Межсайтовый запрос отклонён.');
            const auth = await authenticate(req);
            S.check(auth.session, 401, 'SESSION_REQUIRED', 'Обнови страницу, чтобы восстановить сеанс.');
            requireWritable();
            await rate(req, 'captcha-ip', 30, 600);
            await rate(req, 'captcha-session', 20, 600, auth.raw);
            await rate(req, 'captcha-global', 300, 60, 'all');
            return send(res, 200, await captcha.issue(purpose, auth.raw));
        }
        if(req.method==='GET'&&route==='/course')return sendCourse(req,res,await game.publicCourse());
        if(req.method==='GET'&&route==='/leaderboard')return send(res,200,await game.leaderboard(url.searchParams.get('period')||'week',now()));
        if(req.method==='GET'&&route==='/publication-ranks')return send(res,200,await game.publicationRanks());
        if(req.method==='GET'&&route==='/publication-reactions'){
            const ids=[...new Set((url.searchParams.get('ids')||'').split(',').filter(Boolean))];
            S.check(ids.length<=20&&ids.every(id=>new RegExp('^'+ID+'$').test(id)),400,'PAGE','Некорректный список публикаций.');
            const auth=await authenticate(req);
            return send(res,200,await game.publicationReactions(ids,auth.user?.id));
        }
        if(req.method==='GET'&&route==='/comments'){
            const auth=await authenticate(req),cursor=url.searchParams.get('cursor')||'';S.check(cursor.length<=512,400,'PAGE','Некорректная страница.');
            return send(res,200,await game.comments(url.searchParams.get('scope')||'global',url.searchParams.get('lessonId')||'',cursor,auth.user?.id));
        }
        if (req.method === 'GET' && route === '/publications') {
            const offset = Number(url.searchParams.get('offset') || 0);
            S.check(Number.isSafeInteger(offset) && offset >= 0 && offset <= 100000, 400, 'PAGE', 'Некорректная страница.');
            return send(res, 200, { items: (await store.publicList(offset)), nextOffset: offset + 20 });
        }
        let match;
        if (req.method === 'GET' && (match = route.match(new RegExp('^/publications/(' + ID + ')$'))))
            return send(res, 200, (await store.publicMelody(match[1])));
        if (network && route === '/auth/network/start' && req.method === 'POST') {
            const auth = await authenticate(req, {mutation: true});
            S.check(!auth.user, 409, 'ACCOUNT_CHANGED', 'Ты уже вошёл в аккаунт.');
            const input = await body(req);
            S.exactFields(input, ['automatic']);
            S.check(typeof input.automatic === 'boolean', 400, 'FIELDS', 'Укажи способ проверки сеанса.');
            await rate(req, 'network-start', 20, 600);
            const ready = await Promise.all(ssoClients.map(async client => await client.ready() ? client.entry : null));
            const entries = ready.filter(Boolean);
            const attempt = network.create(auth.raw, now(), input.automatic, entries, entries.length < ready.length);
            const next = nextNetworkProbe(attempt, auth.raw);
            return next ? send(res, 200, {url: next.url}, {'Set-Cookie': next.cookies}) :
                send(res, 200, {outcome: 'unavailable'}, {'Set-Cookie': network.clearCookie});
        }
        if (network && route === '/auth/network/choice' && ['GET', 'POST'].includes(req.method)) {
            const auth = await authenticate(req, {mutation: req.method === 'POST'});
            const attempt = auth.session && !auth.user && network.read(req.headers.cookie, auth.raw, now());
            S.check(attempt && !attempt.current && !attempt.waiting.length && attempt.choices.length > 0, 409, 'SSO_SESSION', 'Проверка устарела. Начни вход заново.');
            if (req.method === 'GET') return send(res, 200, {choices: attempt.choices.map(({entry, profile}) => ({entry, name: profile?.displayName || ''}))});
            const input = await body(req);
            S.exactFields(input, ['entry']);
            const choice = attempt.choices.find(item => item.entry === input.entry);
            S.check(choice, 400, 'SSO_CHOICE', 'Выбери один из найденных сеансов.');
            await rate(req, 'network-choice', 20, 600);
            if (choice.profile) {
                const session = await completeSso(choice.profile, choice.entry, auth);
                return send(res, 200, {url: '/account.html?network=signed-in'}, {'Set-Cookie': [network.clearCookie, session]});
            }
            const issuer = ssoClients.find(provider => provider.entry === choice.entry);
            const confirmation = issuer.start(auth.raw, now(), {mode: 'login'});
            return send(res, 200, {url: confirmation.url}, {'Set-Cookie': [network.clearCookie, confirmation.cookie]});
        }
        const sso = route === '/auth/libreta/start' ? libreta : route === '/auth/praicer/start' ? praicer : null;
        if (req.method === 'POST' && sso) {
            const auth = await authenticate(req, {mutation: true});
            const input = await body(req);
            S.exactFields(input, ['mode', 'provider']);
            S.check(auth.user ? input.mode === 'link' && req.headers['x-melodiajest-account'] === auth.user.id : input.mode === 'login',
                409, 'ACCOUNT_CHANGED', 'Обнови страницу и начни вход заново.');
            S.check(input.provider === undefined || (sso.entry === 'libreta' && input.mode === 'login' && ['google', 'yandex'].includes(input.provider)),
                400, 'LIBRETA_PROVIDER', 'Выбери доступный способ входа.');
            await rate(req, sso.entry + '-start', 20, 600);
            const flow = sso.start(auth.raw, now(), input);
            return send(res, 200, {url: flow.url}, {'Set-Cookie': flow.cookie});
        }
        if (req.method === 'GET' && route === '/auth/libreta/callback') {
            const entries = url.searchParams.getAll('entry');
            if (entries.length === 0 && libreta) return ssoCallback(req, res, url.searchParams, libreta);
            if (entries.length === 1 && entries[0] === 'praicer' && praicer) return ssoCallback(req, res, url.searchParams, praicer);
        }
        if (req.method === 'POST' && ['/auth/register', '/auth/login', '/auth/recover'].includes(route)) {
            const auth = (await authenticate(req, { mutation: true }));
            (await rate(req, 'auth-ip', 30, 900));
            const input = await body(req);
            const name = S.username(input.username);
            const purpose = route.slice('/auth/'.length);
            if (purpose === 'register') S.check(options.registrationEnabled !== false, 503, 'REGISTRATION_NOT_OPEN', 'Регистрация ещё готовится. Повтори позже.');
            if (captcha) await captcha.consume(input.captcha, purpose, auth.raw);
            (await rate(req, 'auth-account', 12, 900, name));
            if (route === '/auth/register') {
                S.exactFields(input, ['username', 'password', 'displayName', 'captcha']);
                (await rate(req, 'register', 5, 86400));
                const pass = S.password(input.password), display = S.displayName(input.displayName);
                const hash = await expensive(() => S.hashPassword(pass));
                const recoveryCode = S.token();
                const user = (await store.register(name, display, hash, S.sha(recoveryCode), now()));
                return (await rotate(req, res, user, auth.raw, { recoveryCode }));
            }
            if (route === '/auth/login') {
                S.exactFields(input, ['username', 'password', 'captcha']);
                const record = (await store.credentials(name));
                const valid = await expensive(() => S.verifyPassword(input.password, record?.password_hash || dummyHash));
                S.check(valid && record, 401, 'LOGIN_FAILED', 'Не удалось войти. Проверь логин и пароль.');
                return (await rotate(req, res, (await store.getUser(record.user_id)), auth.raw, {},record.password_hash));
            }
            S.exactFields(input, ['username', 'recoveryCode', 'password', 'captcha']);
            const record = (await store.credentials(name));
            const valid = typeof input.recoveryCode === 'string' && /^[A-Za-z0-9_-]{43}$/.test(input.recoveryCode) && S.constantEqual(S.sha(input.recoveryCode), record?.recovery_hash || S.sha('missing-recovery'));
            S.check(valid && record, 401, 'RECOVERY_FAILED', 'Логин или резервный код не подошёл.');
            const hash = await expensive(() => S.hashPassword(S.password(input.password)));
            // Check once again after the asynchronous hash: parallel resets may consume the code.
            const fresh = (await store.credentials(name));
            S.check(fresh && S.constantEqual(S.sha(input.recoveryCode), fresh.recovery_hash), 401, 'RECOVERY_FAILED', 'Резервный код уже использован.');
            const recoveryCode = S.token();
            (await store.resetPassword(record.user_id, hash, S.sha(recoveryCode), now(),{passwordHash:record.password_hash,recoveryHash:record.recovery_hash}));
            return (await rotate(req, res, (await store.getUser(record.user_id)), auth.raw, { recoveryCode },hash));
        }
        const mutation = req.method !== 'GET';
        const auth = (await authenticate(req, { required: true, mutation }));
        if(route==='/admin'||route.startsWith('/admin/')){
            S.check(await isChiefAdmin(auth.user),403,'CHIEF_ADMIN_REQUIRED','Доступ открыт главному администратору.');
            if(req.method==='GET'&&route==='/admin/course')return send(res,200,await game.adminCourse());
            if(req.method==='GET'&&route==='/admin/marketing')return send(res,200,await game.marketing(url.searchParams.get('days')||'30',now()));
            const courseTarget=/^\/admin\/course\/([a-zA-Z0-9_-]{1,160})$/.exec(route);
            if(courseTarget){
                S.check(req.method==='PUT',405,'METHOD','Используй публикацию с номером редакции.');
                await rate(req,'course-text-publish',60,3600,auth.user.id);
                return send(res,200,await game.publishCourseText(auth.user.id,courseTarget[1],await body(req,32768),now()));
            }
            return send(res,404,{error:{code:'NOT_FOUND',message:'Раздел не найден.'}});
        }
        if(route==='/learning/state'&&req.method==='GET')return send(res,200,await game.state(auth.user.id));
        if(route==='/learning/history'&&req.method==='GET')return send(res,200,await game.history(auth.user.id));
        if(route==='/learning/profile'){
            if(req.method==='GET')return send(res,200,await game.profile(auth.user.id));
            S.check(req.method==='PUT',405,'METHOD','Используй сохранение с версией.');await rate(req,'learning-profile',20,60,auth.user.id);
            return send(res,200,await game.saveProfile(auth.user.id,await body(req),now()));
        }
        if(req.method==='PUT'&&(match=route.match(new RegExp('^/publications/('+ID+')/like$')))){
            await rate(req,'publication-like',60,3600,auth.user.id);
            return send(res,200,await game.savePublicationLike(auth.user.id,match[1],await body(req),now()));
        }
        if(route==='/learning/preferences'){
            if(req.method==='GET')return send(res,200,await game.preferences(auth.user.id));
            S.check(req.method==='PUT',405,'METHOD','Используй сохранение с версией.');await rate(req,'learning-preferences',60,60,auth.user.id);
            return send(res,200,await game.savePreferences(auth.user.id,await body(req),now()));
        }
        if(route==='/learning/attempts'&&req.method==='POST'){
            await rate(req,'learning-attempt',120,3600,auth.user.id);
            return send(res,201,await game.start(auth.user.id,await body(req),now()));
        }
        if((match=route.match(new RegExp('^/learning/attempts/('+ID+')$')))){
            if(req.method==='GET')return send(res,200,await game.attempt(auth.user.id,match[1],now()));
            S.check(req.method==='POST',405,'METHOD','Метод не поддерживается.');await rate(req,'learning-submit',180,3600,auth.user.id);
            return send(res,200,await game.submit(auth.user.id,match[1],await body(req,65536),now()));
        }
        if(req.method==='POST'&&(match=route.match(new RegExp('^/learning/attempts/('+ID+')/cancel$'))))return send(res,200,await game.cancel(auth.user.id,match[1],await body(req),now()));
        if((match=route.match(/^\/lessons\/([a-zA-Z0-9_-]{1,160})\/rating$/))){
            if(req.method==='GET')return send(res,200,await game.rating(auth.user.id,match[1]));
            S.check(req.method==='PUT',405,'METHOD','Метод не поддерживается.');await rate(req,'lesson-rating',100,3600,auth.user.id);
            return send(res,200,await game.saveRating(auth.user.id,match[1],await body(req),now()));
        }
        if(route==='/comments'&&req.method==='POST'){
            await rate(req,'comment-create',30,3600,auth.user.id);return send(res,201,await game.createComment(auth.user.id,await body(req,20000),now()));
        }
        if(req.method==='PUT'&&(match=route.match(new RegExp('^/comments/('+ID+')$')))){
            await rate(req,'comment-update',100,3600,auth.user.id);return send(res,200,await game.updateComment(auth.user.id,match[1],await body(req,20000),now()));
        }
        if (req.method === 'POST' && route === '/auth/logout') {
            (await store.revokeSession(auth.raw));
            return send(res, 200, { signedOut: true }, { 'Set-Cookie': cookie('', true) });
        }
        if (req.method === 'POST' && route === '/auth/password') {
            (await rate(req, 'password', 6, 900, auth.user.id));
            const input = await body(req);
            S.exactFields(input, ['currentPassword', 'password']);
            const record = (await store.credentials(auth.user.username));
            const hash = await expensive(async () => {
                S.check(await S.verifyPassword(input.currentPassword, record.password_hash), 401, 'LOGIN_FAILED', 'Текущий пароль не подошёл.');
                return S.hashPassword(S.password(input.password));
            });
            S.check((await store.credentials(auth.user.username)).password_hash === record.password_hash, 409, 'CREDENTIAL_CHANGED', 'Пароль уже изменился. Войди заново.');
            const recoveryCode = S.token();
            (await store.resetPassword(auth.user.id, hash, S.sha(recoveryCode), now(),{passwordHash:record.password_hash}));
            return (await rotate(req, res, auth.user, auth.raw, { recoveryCode },hash));
        }
        if ((match = route.match(/^\/(catalog|preferences)$/))) {
            const kind = match[1];
            if (req.method === 'GET')
                return send(res, 200, (await store.getObject(auth.user.id, kind)));
            S.check(req.method === 'PUT', 405, 'METHOD', 'Используй сохранение с версией.');
            (await rate(req, 'object-write', 120, 60, auth.user.id));
            const input = await body(req, kind === 'catalog' ? V.MAX_CATALOG + 65536 : 65536);
            S.exactFields(input, ['expectedRevision', 'raw']);
            return send(res, 200, (await store.putObject(auth.user.id, kind, V.revision(input.expectedRevision), V.objectRaw(kind, input.raw), now())));
        }
        if (route === '/library') {
            if (req.method === 'GET')
                return send(res, 200, { items: (await store.listMelodies(auth.user.id)) });
            S.check(req.method === 'POST', 405, 'METHOD', 'Метод не поддерживается.');
            (await rate(req, 'melody-create', 30, 3600, auth.user.id));
            const input = await body(req, 1024 * 1024);
            S.exactFields(input, ['data', 'operationId']);
            return send(res, 201, (await store.createMelody(auth.user.id, V.melodyData(input.data), now(), V.operationId(input.operationId))));
        }
        if ((match = route.match(new RegExp('^/library/(' + ID + ')$')))) {
            if (req.method === 'GET')
                return send(res, 200, (await store.melody(auth.user.id, match[1])));
            S.check(req.method === 'PUT', 405, 'METHOD', 'Метод не поддерживается.');
            (await rate(req, 'melody-update', 120, 3600, auth.user.id));
            const input = await body(req, 1024 * 1024);
            S.exactFields(input, ['expectedRevision', 'data']);
            return send(res, 200, (await store.updateMelody(auth.user.id, match[1], V.revision(input.expectedRevision), V.melodyData(input.data), now())));
        }
        if (req.method === 'POST' && (match = route.match(new RegExp('^/library/(' + ID + ')/(publish|unpublish)$')))) {
            (await rate(req, 'publish', 30, 86400, auth.user.id));
            const input = await body(req);
            if (match[2] === 'unpublish') {
                S.exactFields(input, ['expectedPublicationRevision']);
                return send(res, 200, (await store.unpublish(auth.user.id, match[1], V.revision(input.expectedPublicationRevision), now())));
            }
            S.exactFields(input, ['expectedRevision', 'expectedPublicationRevision', 'rightsConfirmed', 'rights']);
            S.check(input.rightsConfirmed === true, 400, 'RIGHTS', 'Подтверди право публиковать эту музыку и описание.');
            V.text(input.rights, 2000, 10);
            return send(res, 200, (await store.publish(auth.user.id, match[1], V.revision(input.expectedRevision), V.revision(input.expectedPublicationRevision), input.rights, now())));
        }
        if (route === '/feedback') {
            if (req.method === 'GET')
                return send(res, 200, { items: (await store.feedbackList(auth.user.id)) });
            S.check(req.method === 'POST', 405, 'METHOD', 'Метод не поддерживается.');
            (await rate(req, 'feedback', 10, 86400, auth.user.id));
            const input = V.feedback(await body(req, 65536));
            return send(res, 201, (await store.createFeedback(auth.user.id, input.title, input.body, input.target, now(), input.operationId)));
        }
        S.check(false, 404, 'NOT_FOUND', 'Путь не найден.');
    }
    return { server, store, game, options, close: async () => { await new Promise(resolve => { server.close(resolve); server.closeAllConnections(); }); (await store.close()); } };
}
if (require.main === module) {
    const development = process.env.MELODIA_SERVICE_DEVELOPMENT === '1';
    if (!process.env.MELODIA_SERVICE_DATA_DIR || !process.env.MELODIA_SERVICE_ORIGIN)
        throw Error('Explicit data directory and canonical origin are required');
    const database=process.env.MELODIA_POSTGRES_CONFIG?new PostgresDatabase(require('./db-config.cjs').loadPostgresConfig(process.env.MELODIA_POSTGRES_CONFIG)):undefined;
    createService({ development, database, dataDir: process.env.MELODIA_SERVICE_DATA_DIR, origin: process.env.MELODIA_SERVICE_ORIGIN,
        chiefAdminSubject: process.env.MELODIA_CHIEF_ADMIN_LIBRETA_SUBJECT,
        captchaEnabled: process.env.MELODIA_CAPTCHA_ENABLED === '1',
        libreta: process.env.MELODIA_LIBRETA_SSO_CLIENT_SECRET ? {clientSecret: process.env.MELODIA_LIBRETA_SSO_CLIENT_SECRET,
            issuer: process.env.MELODIA_LIBRETA_ORIGIN, socket:process.env.MELODIA_LIBRETA_SOCKET} : undefined,
        praicer: process.env.MELODIA_PRAICER_SSO_CLIENT_SECRET ? {clientSecret: process.env.MELODIA_PRAICER_SSO_CLIENT_SECRET,
            issuer: process.env.MELODIA_PRAICER_ORIGIN, socket:process.env.MELODIA_PRAICER_SOCKET} : undefined,
        maintenanceReadOnly:process.env.MELODIA_MAINTENANCE_READ_ONLY==='1',
        registrationEnabled: process.env.MELODIA_REGISTRATION_ENABLED === '1' || (development && process.env.MELODIA_REGISTRATION_ENABLED !== '0'),
        trustProxy: process.env.MELODIA_SERVICE_TRUST_PROXY === '1', onError: error => console.error(error.code, error.name) }).then(service => {
        const socket = process.env.MELODIA_SERVICE_SOCKET;
        service.server.once('error', async (error) => { console.error('Account API listener failed:', error.code || error.name); (await service.store.close()); process.exitCode = 1; });
        if (socket) {
            const resolved = path.resolve(socket), parent = path.dirname(resolved);
            S.check(resolved === socket && path.basename(socket) === 'api.sock' && fs.realpathSync(parent) === parent, 500, 'SOCKET_PATH', 'Некорректный путь сокета.');
            // An existing socket is never deleted automatically by an HTTP process.
            S.check(!fs.existsSync(socket), 500, 'SOCKET_BUSY', 'Сокет уже существует. Проверь прежний процесс.');
            service.server.listen(socket, () => { fs.chmodSync(socket, 0o666); console.log('MelodiaJest account API ready on private Unix socket'); });
        }
        else
            service.server.listen(Number(process.env.MELODIA_SERVICE_PORT || 8081), process.env.MELODIA_SERVICE_BIND || '127.0.0.1', () => console.log('MelodiaJest account API ready'));
        let closing = false;
        for (const signal of ['SIGTERM', 'SIGINT'])
            process.on(signal, () => { if (!closing) {
                closing = true;
                void service.close().then(() => process.exit(0));
            } });
    }).catch(error => { console.error('Account API startup failed:', error.code || error.name); process.exitCode = 1; });
}
module.exports = { createService, API, config };
