'use strict';

const assert = require('node:assert/strict');
const {createHash, randomUUID} = require('node:crypto');
const {once} = require('node:events');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const test = require('node:test');
const {PostgresDatabase} = require('../database.cjs');
const {createService, API} = require('../server.cjs');
const {token} = require('../security.cjs');

const password = 'Long isolated piano password for SSO';
const fixtureUrl = process.env.MELODIA_SSO_TEST_PG;

async function listen(server) {
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    return `http://127.0.0.1:${server.address().port}`;
}

test(`Portal login and explicit account linking through HTTP (${fixtureUrl ? 'PostgreSQL' : 'SQLite'})`, async t => {
    const root = fs.mkdtempSync(path.join(fs.realpathSync(path.resolve(__dirname, '../../tmp')), 'sso-test-'));
    let adapter, admin, schema, service;
    const issued = new Map(), secret = token(), praicerSecret = token(), subject = randomUUID(), otherSubject = randomUUID();
    const readiness = {libreta: true, praicer: true};
    let exchangeCount = 0;
    const tokenServer = (entry, clientSecret) => http.createServer(async (req, res) => {
        let body = '';
        for await (const part of req) body += part;
        const params = new URLSearchParams(body), code = params.get('code'), grant = issued.get(code);
        const tokenPath = entry === 'libreta' ? '/api/sso/token' : '/api/sso/melodiajest/token';
        const authenticated = req.method === 'POST' && req.url === tokenPath && req.headers.authorization === 'Basic ' + Buffer.from('melodiajest:' + clientSecret).toString('base64');
        if (authenticated && params.get('grant_type') === 'urn:melodiajest:sso:readiness' && params.size === 1) {
            res.writeHead(readiness[entry] ? 200 : 503, {'Content-Type': 'application/json'});
            return res.end(JSON.stringify({ready: readiness[entry]}));
        }
        const valid = authenticated &&
            params.get('grant_type') === 'authorization_code' && grant?.entry === entry && params.get('redirect_uri') === grant.redirectUri &&
            createHash('sha256').update(params.get('code_verifier') || '').digest('base64url') === grant.challenge;
        if (!valid) { res.writeHead(400); return res.end(); }
        issued.delete(code);
        exchangeCount++;
        res.writeHead(200, {'Content-Type': 'application/json'});
        res.end(JSON.stringify({issuer: grant.issuer, audience: grant.audience, subject: grant.subject,
            name: 'Тестовый пианист', libretaSubject: grant.libretaSubject}));
    });
    const provider = tokenServer('libreta', secret), praicerProvider = tokenServer('praicer', praicerSecret);
    t.after(async () => {
        if (service) await service.close();
        else if (adapter) await adapter.close();
        for (const server of [provider, praicerProvider]) {
            server.closeAllConnections();
            await new Promise(resolve => server.close(resolve));
        }
        if (admin) {
            if (schema) await admin.query('DROP SCHEMA ' + schema + ' CASCADE');
            await admin.end();
        }
        assert.match(path.basename(root), /^sso-test-/);
        fs.rmSync(root, {recursive: true, force: true});
    });
    if (fixtureUrl) {
        const url = new URL(fixtureUrl), {Client} = require('pg');
        assert.equal(url.hostname, '127.0.0.1');
        assert.equal(url.username, 'sso_fixture');
        assert.ok(Number(url.port) > 1024);
        admin = new Client({connectionString: url.href});
        await admin.connect();
        schema = 'melodiajest_test_' + randomUUID().replaceAll('-', '');
        await admin.query('CREATE SCHEMA ' + schema);
        await admin.query('SET search_path TO ' + schema + ',pg_catalog');
        await admin.query(fs.readFileSync(path.resolve(__dirname, '../schema.pg.sql'), 'utf8'));
        adapter = new PostgresDatabase({connectionString: url.href, schema});
    }
    const issuer = await listen(provider), praicerIssuer = await listen(praicerProvider);
    let clock = Date.now();
    service = await createService({origin: 'http://127.0.0.1:0', development: true, dataDir: path.join(root, 'data'),
        libreta: {issuer, clientSecret: secret}, praicer: {issuer: praicerIssuer, clientSecret: praicerSecret},
        now: () => clock, diskFreeBytes: () => 2 * 1024 ** 3, database: adapter});
    const origin = await listen(service.server);
    service.options.origin.port = new URL(origin).port;

    async function client() {
        const cookies = new Map();
        let csrf, user;
        async function request(route, method = 'GET', body, headers = {}) {
            const response = await fetch(origin + API + route, {method, redirect: 'manual', headers: {
                Cookie: [...cookies.values()].join('; '), ...(user ? {'X-Melodiajest-Account': user.id} : {}),
                ...(method === 'GET' ? {} : {Origin: origin, 'X-Melodiajest-CSRF': csrf, 'Content-Type': 'application/json'}),
                ...headers}, body: body === undefined ? undefined : JSON.stringify(body)});
            for (const header of response.headers.getSetCookie()) {
                const pair = header.split(';')[0], key = pair.split('=')[0];
                if (/; Max-Age=0(?:;|$)/.test(header)) cookies.delete(key);
                else cookies.set(key, pair);
            }
            const json = response.status === 303 ? null : await response.json();
            if (json?.csrfToken) { csrf = json.csrfToken; user = json.user; }
            return {response, json};
        }
        assert.equal((await request('/session')).json.sso.enabled, true);
        return {request, async start(mode = 'login', provider, entry = 'libreta') {
            const started = await request('/auth/' + entry + '/start', 'POST', {mode, provider});
            assert.equal(started.response.status, 200);
            assert.match(started.response.headers.get('set-cookie'), /HttpOnly; SameSite=Lax; Max-Age=600/);
            return new URL(started.json.url);
        }};
    }
    function callback(target, {identity = subject, audience = 'melodiajest', approved = true, error = 'access_denied', libretaSubject} = {}) {
        assert.ok([issuer, praicerIssuer].includes(target.origin));
        const entry = target.origin === issuer ? 'libreta' : 'praicer';
        assert.equal(target.searchParams.get('client_id'), 'melodiajest');
        assert.equal(target.searchParams.get('code_challenge_method'), 'S256');
        const redirectUri = target.searchParams.get('redirect_uri'), url = new URL(redirectUri);
        assert.equal(url.origin, origin);
        assert.equal(url.searchParams.get('entry'), entry === 'praicer' ? entry : null);
        url.searchParams.set('iss', target.origin);
        url.searchParams.set('state', target.searchParams.get('state'));
        if (approved) {
            const code = token();
            issued.set(code, {entry, issuer: target.origin, redirectUri, challenge: target.searchParams.get('code_challenge'),
                subject: identity, audience, libretaSubject});
            url.searchParams.set('code', code);
        } else url.searchParams.set('error', error);
        return url.pathname.slice(API.length) + url.search;
    }
    const location = async (browser, route) => (await browser.request(route)).response.headers.get('location');

    const a = await client(), b = await client();
    assert.equal((await a.request('/auth/libreta/start', 'POST', {mode: 'login'}, {'X-Melodiajest-CSRF': ''})).response.status, 403);
    assert.equal((await a.request('/auth/libreta/start', 'POST', {mode: 'login', provider: 'untrusted'})).response.status, 400);
    const google = await a.start('login', 'google');
    assert.equal(google.searchParams.get('provider'), 'google');
    assert.equal(google.searchParams.has('prompt'), false);
    const first = callback(google);
    assert.equal(await location(b, first), '/account.html?libreta=expired');
    assert.equal(await location(a, first.replace(encodeURIComponent(issuer), 'https%3A%2F%2Fother.invalid')), '/account.html?libreta=expired');
    assert.equal(exchangeCount, 0);
    assert.equal(await location(a, first), '/account.html?libreta=signed-in');
    assert.equal(await location(a, first), '/account.html?libreta=expired');
    const aUser = (await a.request('/session')).json;
    assert.equal(aUser.user.displayName, 'Тестовый пианист');
    assert.equal(aUser.passwordEnabled, false);
    assert.equal(aUser.sso.linked, true);
    const yandex = await b.start('login', 'yandex');
    assert.equal(yandex.searchParams.get('provider'), 'yandex');
    assert.equal(await location(b, callback(yandex)), '/account.html?libreta=signed-in');
    assert.equal((await b.request('/session')).json.user.id, aUser.user.id);

    const local = await client();
    const registered = (await local.request('/auth/register', 'POST', {username: 'local_sso_fixture', displayName: 'Своя библиотека', password})).json;
    assert.equal(registered.passwordEnabled, true);
    const saved = await local.request('/preferences', 'PUT', {expectedRevision: 0, raw: '{"materialMode":"hidden"}'});
    assert.equal(saved.response.status, 200);
    assert.equal(await location(local, callback(await local.start('link'))), '/account.html?libreta=conflict');
    const link = await local.start('link');
    assert.equal(link.searchParams.get('prompt'), 'consent');
    assert.equal(await location(local, callback(link, {identity: otherSubject})), '/account.html?libreta=linked');
    const after = (await local.request('/session')).json;
    assert.equal(after.user.id, registered.user.id);
    assert.equal(after.passwordEnabled, true);
    assert.equal(after.sso.linked, true);
    assert.equal((await local.request('/preferences')).json.raw, '{"materialMode":"hidden"}');
    const login = await client();
    assert.equal(await location(login, callback(await login.start(), {identity: otherSubject})), '/account.html?libreta=signed-in');
    assert.equal((await login.request('/session')).json.user.id, registered.user.id);

    const invalid = await client();
    assert.equal(await location(invalid, callback(await invalid.start(), {audience: 'praicer'})), '/account.html?libreta=unavailable');
    assert.equal(await location(invalid, callback(await invalid.start(), {approved: false})), '/account.html?libreta=cancelled');
    const late = callback(await invalid.start());
    clock += 601000;
    assert.equal(await location(invalid, late), '/account.html?libreta=expired');
    assert.equal((await invalid.request('/session')).json.user, null);
    assert.equal((await service.store.statement('SELECT count(*) AS n FROM users').get()).n, 2);
    assert.equal((await service.store.statement('SELECT count(*) AS n FROM identities').get()).n, 2);

    const praicer = await client(), praicerSubject = randomUUID();
    const fromPraicer = await praicer.start('login', undefined, 'praicer');
    assert.equal(fromPraicer.pathname, '/sso/melodiajest');
    const linkedCallback = callback(fromPraicer, {identity: praicerSubject, libretaSubject: otherSubject});
    const exchangesBefore = exchangeCount;
    assert.equal(await location(praicer, linkedCallback.replace('entry=praicer&', '')), '/account.html?libreta=expired');
    assert.equal(await location(praicer, linkedCallback.replace(encodeURIComponent(praicerIssuer), encodeURIComponent(issuer))), '/account.html?praicer=expired');
    assert.equal(exchangeCount, exchangesBefore);
    assert.equal(await location(praicer, linkedCallback), '/account.html?praicer=signed-in');
    const linkedAccount = (await praicer.request('/session')).json;
    assert.equal(linkedAccount.user.id, registered.user.id);
    assert.deepEqual(linkedAccount.sso.praicer, {enabled: true, linked: true});
    assert.equal((await praicer.request('/preferences')).json.raw, '{"materialMode":"hidden"}');

    const independent = await client(), independentSubject = randomUUID();
    assert.equal(await location(independent, callback(await independent.start('login', undefined, 'praicer'), {identity: independentSubject})),
        '/account.html?praicer=signed-in');
    const independentAccount = (await independent.request('/session')).json;
    assert.equal(independentAccount.sso.linked, false);
    assert.equal(independentAccount.sso.praicer.linked, true);
    assert.notEqual(independentAccount.user.id, linkedAccount.user.id);
    assert.equal((await independent.request('/preferences')).json.raw, null);

    const conflict = await client();
    assert.equal(await location(conflict, callback(await conflict.start('login', undefined, 'praicer'),
        {identity: independentSubject, libretaSubject: otherSubject})), '/account.html?praicer=conflict');
    assert.equal((await conflict.request('/session')).json.user, null);
    assert.equal((await service.store.statement('SELECT count(*) AS n FROM users').get()).n, 3);
    assert.equal((await service.store.statement('SELECT count(*) AS n FROM identities').get()).n, 4);

    async function networkStart(browser, automatic = true) {
        const started = await browser.request('/auth/network/start', 'POST', {automatic});
        assert.equal(started.response.status, 200);
        const target = new URL(started.json.url);
        assert.equal(target.searchParams.get('prompt'), 'none');
        return target;
    }
    const noLogin = {approved: false, error: 'login_required'};
    const needsConsent = {approved: false, error: 'consent_required'};
    await t.test('both authorized sessions with a verified link reopen the existing progress automatically', async () => {
        const guest = await client();
        const next = new URL(await location(guest, callback(await networkStart(guest), {identity: otherSubject})));
        assert.equal(next.origin, praicerIssuer);
        assert.equal(next.searchParams.get('prompt'), 'none');
        assert.equal(await location(guest, callback(next, {identity: praicerSubject, libretaSubject: otherSubject})),
            '/account.html?network=signed-in');
        assert.equal((await guest.request('/session')).json.user.id, registered.user.id);
        assert.equal((await guest.request('/preferences')).json.raw, '{"materialMode":"hidden"}');
    });
    await t.test('one authorized session opens the existing profile even if the other asks for consent', async () => {
        const libretaProfile = {identity: otherSubject};
        const praicerProfile = {identity: praicerSubject, libretaSubject: otherSubject};
        for (const [first, second] of [[libretaProfile, needsConsent], [needsConsent, praicerProfile]]) {
            const guest = await client();
            const next = new URL(await location(guest, callback(await networkStart(guest), first)));
            assert.equal(await location(guest, callback(next, second)), '/account.html?network=signed-in');
            assert.equal((await guest.request('/session')).json.user.id, registered.user.id);
            assert.equal((await guest.request('/preferences')).json.raw, '{"materialMode":"hidden"}');
        }
    });
    await t.test('two sessions awaiting consent continue directly to one confirmation', async () => {
        const guest = await client();
        const next = new URL(await location(guest, callback(await networkStart(guest), needsConsent)));
        const confirmation = new URL(await location(guest, callback(next, needsConsent)), origin);
        assert.equal(confirmation.origin, issuer);
        assert.equal(confirmation.searchParams.has('prompt'), false);
        assert.equal((await guest.request('/session')).json.user, null);
        assert.equal((await guest.request('/auth/network/choice')).response.status, 409);
        assert.equal(await location(guest, callback(confirmation, {identity: otherSubject})), '/account.html?libreta=signed-in');
        assert.equal((await guest.request('/session')).json.user.id, registered.user.id);
    });
    await t.test('independent authorized sessions require an explicit choice', async () => {
        const guest = await client();
        const next = new URL(await location(guest, callback(await networkStart(guest), {identity: otherSubject})));
        const returned = await location(guest, callback(next, {identity: independentSubject}));
        assert.equal(returned, '/account.html?network=choose');
        assert.equal((await guest.request('/session')).json.user, null);
        const choices = (await guest.request('/auth/network/choice')).json.choices;
        assert.deepEqual(choices.map(choice => choice.entry), ['libreta', 'praicer']);
        assert.equal((await guest.request('/auth/network/choice', 'POST', {entry: 'other'})).response.status, 400);
        assert.equal((await guest.request('/auth/network/choice', 'POST', {entry: 'praicer'})).json.url, '/account.html?network=signed-in');
        assert.equal((await guest.request('/session')).json.user.id, independentAccount.user.id);
        assert.equal((await guest.request('/preferences')).json.raw, null);
        assert.equal((await guest.request('/auth/network/choice')).response.status, 409);
    });
    await t.test('absence of a session advances to the next service and first authorization requires consent', async () => {
        const guest = await client();
        const spectator = await client();
        const firstProbe = await networkStart(guest);
        assert.equal(await location(spectator, callback(firstProbe, noLogin)), '/account.html?libreta=expired');
        const next = new URL(await location(guest, callback(firstProbe, noLogin)));
        const response = new URL(await location(guest, callback(next, needsConsent)));
        assert.equal(response.origin, praicerIssuer);
        assert.equal(response.searchParams.has('prompt'), false);
        assert.equal((await guest.request('/session')).json.user, null);
        assert.equal(await location(guest, callback(response, {identity: praicerSubject, libretaSubject: otherSubject})), '/account.html?praicer=signed-in');
        assert.equal((await guest.request('/session')).json.user.id, registered.user.id);
    });
    await t.test('automatic detection never creates a profile before an explicit action', async () => {
        for (const second of [noLogin, needsConsent]) {
            const guest = await client();
            const next = new URL(await location(guest, callback(await networkStart(guest), {identity: randomUUID()})));
            assert.equal(await location(guest, callback(next, second)), '/account.html?network=choose');
            assert.equal((await guest.request('/session')).json.user, null);
            assert.deepEqual((await guest.request('/auth/network/choice')).json.choices.map(choice => choice.entry), ['libreta']);
            assert.equal((await service.store.statement('SELECT count(*) AS n FROM users').get()).n, 3);
        }
    });
    await t.test('first sign-in with two verified sessions for one identity asks once', async () => {
        const guest = await client(), newLibretaSubject = randomUUID();
        const next = new URL(await location(guest, callback(await networkStart(guest), {identity: newLibretaSubject})));
        assert.equal(await location(guest, callback(next, {identity: randomUUID(), libretaSubject: newLibretaSubject})), '/account.html?network=choose');
        assert.equal((await guest.request('/session')).json.user, null);
        assert.deepEqual((await guest.request('/auth/network/choice')).json.choices.map(choice => choice.entry), ['praicer']);
        assert.equal((await service.store.statement('SELECT count(*) AS n FROM users').get()).n, 3);
    });
    await t.test('either provider can sign in independently while the other is down', async () => {
        for (const [disabled, expectedIssuer, identity, user] of [
            ['libreta', praicerIssuer, independentSubject, independentAccount],
            ['praicer', issuer, otherSubject, registered]
        ]) {
            readiness[disabled] = false;
            const guest = await client();
            const target = await networkStart(guest);
            assert.equal(target.origin, expectedIssuer);
            assert.equal(await location(guest, callback(target, {identity})), '/account.html?network=signed-in');
            assert.equal((await guest.request('/session')).json.user.id, user.user.id);
            readiness[disabled] = true;
        }
        readiness.libreta = readiness.praicer = false;
        const guest = await client();
        assert.deepEqual((await guest.request('/auth/network/start', 'POST', {automatic: false})).json, {outcome: 'unavailable'});
        assert.equal((await local.request('/session')).json.user.id, registered.user.id);
    });
});
