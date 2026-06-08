import CryptoJS from "crypto-js";

const SECRET_KEY = process.env.CRYPTO_KEY || "erhand-nurative-secret-key";

export function encrypt(text: string): string {
  return CryptoJS.AES.encrypt(text, SECRET_KEY).toString();
}

export function decrypt(ciphertext: string): string {
  const bytes = CryptoJS.AES.decrypt(ciphertext, SECRET_KEY);
  return bytes.toString(CryptoJS.enc.Utf8);
}

export function encryptParams(params: Record<string, unknown>): string {
  const jsonString = JSON.stringify(params);
  return encodeURIComponent(encrypt(jsonString));
}

export function decryptParams(cipherParams: string): Record<string, unknown> {
  const decoded = decodeURIComponent(cipherParams);
  const decrypted = decrypt(decoded);
  return JSON.parse(decrypted);
}
