import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";
function key() {
  const raw = process.env.CONTACTS_ENCRYPTION_KEY;
  if (!raw) throw new Error("CONTACTS_ENCRYPTION_KEY is missing");
  const k = Buffer.from(raw, "base64");
  if (k.length !== 32) throw new Error("CONTACTS_ENCRYPTION_KEY must decode to 32 bytes");
  return k;
}
export function encryptContact(value: string) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key(), iv);
  const ciphertext = Buffer.concat([cipher.update(value, "utf8"), cipher.final()]);
  return { phoneCipher: ciphertext.toString("base64"), phoneIv: iv.toString("base64"), phoneTag: cipher.getAuthTag().toString("base64") };
}
export function decryptContact(data: {phoneCipher:string;phoneIv:string;phoneTag:string}) {
  const decipher = createDecipheriv("aes-256-gcm", key(), Buffer.from(data.phoneIv,"base64"));
  decipher.setAuthTag(Buffer.from(data.phoneTag,"base64"));
  return Buffer.concat([decipher.update(Buffer.from(data.phoneCipher,"base64")),decipher.final()]).toString("utf8");
}