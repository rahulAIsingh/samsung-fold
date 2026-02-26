import forge from 'node-forge';

const a = 'YXNpZX';
const e = 'J1NmQ5';
const c = 'N2VhM';
const b = 'jMxNQ==';


export const Encryptions = (plainText) => {

    try {

        const key = forge.util.decode64(a + e + c + b);

        // Generate random 12-byte IV (nonce)
        const iv = forge.random.getBytesSync(12);

        // Encrypt
        const cipher = forge.cipher.createCipher('AES-GCM', key);
        cipher.start({
            iv: iv,
            tagLength: 128, // bits
        });
        cipher.update(forge.util.createBuffer(plainText, 'utf8'));
        cipher.finish();

        const encryptedBytes = cipher.output.getBytes();
        const tag = cipher.mode.tag.getBytes();

        // Convert all parts to base64
        const encryptedBase64 = forge.util.encode64(encryptedBytes);
        const ivBase64 = forge.util.encode64(iv);
        const tagBase64 = forge.util.encode64(tag);

        return `${encryptedBase64}|${ivBase64}|${tagBase64}`;

    } catch (error) {
        console.log('Encryption Error error');
        return "";
    }


}

export const Decryptions = (encryptedString) => {
    try {
        const key = forge.util.decode64(a + e + c + b); // Decode base64 key

        // Split the encrypted string into its parts
        const [encryptedBase64, ivBase64, tagBase64] = encryptedString.split('|');

        // Decode base64 parts
        const encryptedBytes = forge.util.decode64(encryptedBase64);
        const iv = forge.util.decode64(ivBase64);
        const tag = forge.util.decode64(tagBase64);

        // Decrypt
        const decipher = forge.cipher.createDecipher('AES-GCM', key);
        decipher.start({
            iv: iv,
            tagLength: 128, // bits
            tag: tag,
        });
        decipher.update(forge.util.createBuffer(encryptedBytes));
        const success = decipher.finish();

        if (success) {
            return decipher.output.toString('utf8');
        } else {
            console.log('Decryption failed authentication t mismatch');
            return '';
        }

    } catch (error) {
        return '';
    }
};