import forge from 'node-forge'

const a = 'MjNIR3';
const e = 'RMeVZkbzF';
const c = 'aZlQxTGxY';
const b = 'NHdTQTh';
const _b = 'MSzFIMTlr';
const _i = 'NGU=';

const _z = 'oYF';
const _c = 'ZJOp';
const _k = '6h0k';
const _m = 'N87U6';

export const encryptGCM = (plaintext) => { // 0203691365

    // Decode key and nonce from base64
    const key = forge.util.decode64(a + e + c + b + _b + _i);
    const nonce = forge.util.decode64(_z + _c + _k + _m); // must be 12 bytes

    // Create the cipher
    const cipher = forge.cipher.createCipher('AES-GCM', key);

    cipher.start({
        iv: nonce,
        tagLength: 128, // bits (16 bytes)
    });

    cipher.update(forge.util.createBuffer(plaintext, 'utf8'));
    cipher.finish();

    // Get output
    const ciphertext = forge.util.encode64(cipher.output.getBytes());
    const tag = forge.util.encode64(cipher.mode.tag.getBytes());

    return {
        ciphertext,
        tag,
    };
};

export const Decryption = (encrypted, tagBase64) => {

    // Convert base64 strings to binary
    const key = forge.util.decode64(a + e + c + b + _b + _i);
    const nonce = forge.util.decode64(_z + _c + _k + _m);
    const ciphertext = forge.util.decode64(encrypted);
    const tag = forge.util.decode64(tagBase64);

    // Decrypt using node-forge
    const decipher = forge.cipher.createDecipher('AES-GCM', key);
    decipher.start({
        iv: nonce,
        tag: forge.util.createBuffer(tag),
    });
    decipher.update(forge.util.createBuffer(ciphertext));
    const success = decipher.finish();

    if (success) {
        return decipher.output.toString();

    } else {
        return "";
    }

}; 