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

test(`Libreta login and explicit account linking through HTTP (${fixtureUrl ? 'PostgreSQL' : 'SQLite'})`, async t => {
    const root = fs.mkdtempSync(path.join(fs.realpathSync(path.resolve(__dirname, '../../tmp')), 'sso-test-'));
    let adapter, admin, schema, service;
    const issued = new Map(), secret = token(), subject = randomUUID(), otherSubject = randomUUID();
    let exchangeCount = 0;
    const provider = http.createServer(async (req, res) => {
        let body = '';
        for await (const part of req) body += part;
        const params = new URLSearchParams(body), code = params.get('code'), grant = issued.get(code);
        const valid = req.method === 'POST' && req.url === '/api/sso/token' && req.headers.authorization === 'Basic ' + Buffer.from('melodiajest:' + secret).toString('base64') &&
            params.get('grant_type') === 'authorization_code' && grant && params.get('redirect_uri') === grant.redirectUri &&
            createHash('sha256').update(params.get('code_verifier') || '').digest('base64url') === grant.challenge;
        if (!valid) { res.writeHead(400); return res.end(); }
        issued.delete(code);
        exchangeCount++;
        res.writeHead(200, {'Content-Type': 'application/json'});
        res.end(JSON.stringify({issuer, audience: grant.audience, subject: grant.subject, name: 'Тестовый пианист'}));
    });
    t.after(async () => {
        if (service) await service.close();
        else if (adapter) await adapter.close();
        provider.closeAllConnections();
        await new Promise(resolve => provider.close(resolve));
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
    const issuer = await listen(provider);
    let clock = Date.now();
    service = await createService({origin: 'http://127.0.0.1:0', development: true, dataDir: path.join(root, 'data'),
        libreta: {issuer, clientSecret: secret}, now: () => clock, diskFreeBytes: () => 2 * 1024 ** 3, database: adapter});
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
        return {request, async start(mode = 'login', provider) {
            const started = await request('/auth/libreta/start', 'POST', {mode, provider});
            assert.equal(started.response.status, 200);
            assert.match(started.response.headers.get('set-cookie'), /HttpOnly; SameSite=Lax; Max-Age=600/);
            return new URL(started.json.url);
        }};
    }
    function callback(target, {identity = subject, audience = 'melodiajest', approved = true} = {}) {
        assert.equal(target.origin, issuer);
        assert.equal(target.searchParams.get('client_id'), 'melodiajest');
        assert.equal(target.searchParams.get('code_challenge_method'), 'S256');
        const redirectUri = target.searchParams.get('redirect_uri'), url = new URL(redirectUri);
        assert.equal(url.origin, origin);
        url.searchParams.set('iss', issuer);
        url.searchParams.set('state', target.searchParams.get('state'));
        if (approved) {
            const code = token();
            issued.set(code, {redirectUri, challenge: target.searchParams.get('code_challenge'), subject: identity, audience});
            url.searchParams.set('code', code);
        } else url.searchParams.set('error', 'access_denied');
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
});
