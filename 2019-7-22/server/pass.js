const crypto = require('crypto');

const KEY_LEN = 64;

function hash(pass) {
    const salt = crypto.randomBytes(16).toString('hex');
    const key = crypto.scryptSync(String(pass), salt, KEY_LEN).toString('hex');
    return salt + ':' + key;
}

function verify(pass, stored) {
    if (typeof stored !== 'string' || stored.indexOf(':') === -1) {
        return false;
    }
    const [salt, key] = stored.split(':');
    const keyBuf = Buffer.from(key, 'hex');
    if (keyBuf.length !== KEY_LEN) {
        return false;
    }
    return crypto.timingSafeEqual(keyBuf, crypto.scryptSync(String(pass), salt, KEY_LEN));
}

module.exports = { hash, verify };
