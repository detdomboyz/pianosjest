'use strict';

const assert = require('node:assert/strict');
const {randomUUID} = require('node:crypto');
const {once} = require('node:events');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const {createService, API} = require('../server.cjs');
const {PostgresDatabase} = require('../database.cjs');
const {solveChallenge} = require('../vendor/altcha-lib/pow.js');
const {deriveKey} = require('../vendor/altcha-lib/algorithms/pbkdf2.js');

const fixtureUrl = process.env.MELODIA_CAPTCHA_TEST_PG;

test(`account CAPTCHA validates the session, purpose, expiry and single use (${fixtureUrl ? 'PostgreSQL' : 'SQLite'})`, async t => {
    const root = fs.mkdtempSync(path.join(fs.realpathSync(path.resolve(__dirname, '../../tmp')), 'captcha-test-'));
    let adapter, admin, schema, service;
    t.after(async () => {
        if (service) await service.close();
        else if (adapter) await adapter.close();
        if (admin) {
            if (schema) await admin.query('DROP SCHEMA ' + schema + ' CASCADE');
            await admin.end();
        }
        assert.match(path.basename(root), /^captcha-test-/);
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
    let clock = Date.now();
    service = await createService({origin: 'http://127.0.0.1:0', development: true, dataDir: path.join(root, 'data'),
        captchaEnabled: true, now: () => clock, diskFreeBytes: () => 2 * 1024 ** 3, database: adapter});
    service.server.listen(0, '127.0.0.1');
    await once(service.server, 'listening');
    service.options.origin.port = String(service.server.address().port);
    const origin = service.options.origin.origin;

    async function client() {
        let cookie, csrf;
        async function request(route, {data, headers = {}} = {}) {
            const response = await fetch(origin + API + route, {method: data === undefined ? 'GET' : 'POST', headers: {
                ...(cookie ? {Cookie: cookie} : {}), ...headers,
                ...(data === undefined ? {} : {Origin: origin, 'X-Melodiajest-CSRF': csrf, 'Content-Type': 'application/json'})
            }, body: data === undefined ? undefined : JSON.stringify(data)});
            const json = await response.json();
            if (response.headers.get('set-cookie')) cookie = response.headers.get('set-cookie').split(';')[0];
            if (json.csrfToken) csrf = json.csrfToken;
            return {status: response.status, headers: response.headers, json};
        }
        const initial = await request('/session');
        assert.equal(initial.json.captcha.enabled, true);
        async function proof(purpose) {
            const result = await request('/auth/challenge?purpose=' + purpose);
            assert.equal(result.status, 200);
            assert.match(result.headers.get('cache-control'), /no-store/);
            const challenge = result.json;
            assert.equal(challenge.parameters.data.purpose, purpose);
            const solution = await solveChallenge({challenge, deriveKey, timeout: 5000});
            assert.ok(solution);
            return Buffer.from(JSON.stringify({challenge, solution})).toString('base64');
        }
        return {request, proof};
    }

    const first = await client(), second = await client();
    const credentials = {username: 'captcha_fixture', password: 'Local isolated piano password for testing'};
    const registration = {...credentials, displayName: 'Тестовый пианист'};
    const issue = '/auth/challenge?purpose=register';
    assert.equal((await fetch(origin + API + issue)).status, 401);
    assert.equal((await first.request(issue, {headers: {'Sec-Fetch-Site': 'cross-site'}})).status, 403);
    assert.equal((await first.request('/auth/challenge?purpose=register&purpose=login')).status, 400);
    assert.equal((await first.request('/auth/register', {data: registration})).json.error.code, 'CAPTCHA_REQUIRED');

    const captcha = await first.proof('register');
    assert.equal((await second.request('/auth/register', {data: {...registration, captcha}})).json.error.code, 'CAPTCHA_REQUIRED');
    assert.equal((await first.request('/auth/login', {data: {...credentials, captcha}})).json.error.code, 'CAPTCHA_REQUIRED');
    const edited = JSON.parse(Buffer.from(captcha, 'base64').toString('utf8'));
    edited.challenge.parameters.nonce = 'a'.repeat(32);
    assert.equal((await first.request('/auth/register', {data: {...registration, captcha: Buffer.from(JSON.stringify(edited)).toString('base64')}})).json.error.code, 'CAPTCHA_REQUIRED');

    const registered = await first.request('/auth/register', {data: {...registration, captcha}});
    assert.equal(registered.status, 200);
    assert.match(registered.json.recoveryCode, /^[A-Za-z0-9_-]{43}$/);
    const login = await second.proof('login');
    const wrongPassword = {data: {...credentials, password: 'A different local piano password', captcha: login}};
    const attempts = await Promise.all([second.request('/auth/login', wrongPassword), second.request('/auth/login', wrongPassword)]);
    assert.deepEqual(attempts.map(result => result.json.error.code).sort(), ['CAPTCHA_REQUIRED', 'LOGIN_FAILED']);
    const validLogin = await second.request('/auth/login', {data: {...credentials, captcha: await second.proof('login')}});
    assert.equal(validLogin.status, 200);
    assert.equal(validLogin.json.user.id, registered.json.user.id);

    const recovery = await client(), expired = await recovery.proof('recover');
    const request = {username: credentials.username, recoveryCode: registered.json.recoveryCode, password: 'A refreshed local fixture password'};
    clock += 301000;
    assert.equal((await recovery.request('/auth/recover', {data: {...request, captcha: expired}})).json.error.code, 'CAPTCHA_REQUIRED');
    const reset = await recovery.request('/auth/recover', {data: {...request, captcha: await recovery.proof('recover')}});
    assert.equal(reset.status, 200);
    assert.equal(reset.json.user.id, registered.json.user.id);
    const receipts = await service.store.statement("SELECT count(*) AS n FROM rate_limits WHERE bucket LIKE 'captcha:%'").get();
    assert.equal(receipts.n, 1);
});
