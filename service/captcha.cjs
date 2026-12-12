'use strict';

const {createHmac} = require('node:crypto');
const {createChallenge, verifySolution} = require('./vendor/altcha-lib/pow.js');
const {randomInt} = require('./vendor/altcha-lib/helpers.js');
const {deriveKey} = require('./vendor/altcha-lib/algorithms/pbkdf2.js');
const {ServiceError, sha, constantEqual} = require('./security.cjs');

const PURPOSES = Object.freeze(['login', 'register', 'recover']);
const ALGORITHM = 'PBKDF2/SHA-256';
const COST = 500;
const MAX_COUNTER = 750;
const LIFETIME_MS = 5 * 60 * 1000;
const HEX_64 = /^[a-f0-9]{64}$/;

function createCaptcha({secret, now, claim}) {
    const key = label => createHmac('sha256', secret).update('melodiajest-auth-captcha-v1:' + label).digest('hex');
    const options = {deriveKey, hmacSignatureSecret: key('challenge'), hmacKeySignatureSecret: key('solution')};
    const retry = () => new ServiceError(400, 'CAPTCHA_REQUIRED', 'Пройди проверку безопасности и повтори действие.');

    function issue(purpose, session) {
        return createChallenge({...options, algorithm: ALGORITHM, cost: COST,
            counter: randomInt(Math.floor(MAX_COUNTER / 2), MAX_COUNTER),
            expiresAt: new Date(now() + LIFETIME_MS), data: {purpose, binding: sha(session)}});
    }

    async function consume(raw, purpose, session) {
        if (typeof raw !== 'string' || raw.length < 50 || raw.length > 4096 || !/^[A-Za-z0-9+/]+={0,2}$/.test(raw)) throw retry();
        let payload;
        try { payload = JSON.parse(Buffer.from(raw, 'base64').toString('utf8')); }
        catch { throw retry(); }
        const {challenge, solution} = payload || {};
        const params = challenge?.parameters;
        const expiry = params?.expiresAt * 1000;
        const time = now();
        if (params?.algorithm !== ALGORITHM || params.cost !== COST || params.keyLength !== 32 ||
            !Number.isSafeInteger(params.expiresAt) || expiry <= time || expiry > time + LIFETIME_MS ||
            params.data?.purpose !== purpose || !constantEqual(params.data?.binding, sha(session)) ||
            typeof challenge.signature !== 'string' || !HEX_64.test(challenge.signature) ||
            typeof params.keySignature !== 'string' || !HEX_64.test(params.keySignature) ||
            !Number.isSafeInteger(solution?.counter) || solution.counter < 0 || solution.counter > MAX_COUNTER ||
            typeof solution.derivedKey !== 'string' || !HEX_64.test(solution.derivedKey)) throw retry();

        let verified;
        try { verified = (await verifySolution({...options, challenge, solution})).verified; }
        catch { throw retry(); }
        const checkedAt = now();
        if (!verified || expiry <= checkedAt || !await claim(sha(challenge.signature), expiry, checkedAt)) throw retry();
    }

    return {issue, consume};
}

module.exports = {createCaptcha, PURPOSES};
