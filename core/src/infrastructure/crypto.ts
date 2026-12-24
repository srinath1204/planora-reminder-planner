import {
  createCipheriv,
  createDecipheriv,
  randomBytes,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";

/**
 * Authenticated encryption for sensitive fields at rest.
 *
 * - AES-256-GCM: confidentiality + tamper detection (auth tag).
 * - scrypt: memory-hard key derivation from a user passphrase/PIN.
 * - Fresh random salt + IV per encryption; never reuse an IV with a key.
 *
 * In a real mobile app, keep the key in iOS Keychain / Android Keystore
 * (hardware-backed where available) and unlock with biometrics/PIN.
 * Never hard-code a key in source code.
 */

const KEY_LENGTH = 32; // 256-bit
const SALT_LENGTH = 16;
const IV_LENGTH = 12; // recommended for GCM
const SCRYPT_PARAMS = { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 } as const;

export interface EncryptedEnvelope {
  readonly v: 1;
  readonly alg: "aes-256-gcm";
  readonly kdf: "scrypt";
  readonly salt: string; // base64
  readonly iv: string; // base64
  readonly tag: string; // base64
  readonly data: string; // base64 ciphertext
}

function deriveKey(passphrase: string, salt: Buffer): Buffer {
  if (passphrase.length < 8) {
    throw new Error("Passphrase must be at least 8 characters");
  }
  return scryptSync(passphrase, salt, KEY_LENGTH, SCRYPT_PARAMS);
}

export function encryptText(plaintext: string, passphrase: string): EncryptedEnvelope {
  const salt = randomBytes(SALT_LENGTH);
  const iv = randomBytes(IV_LENGTH);
  const key = deriveKey(passphrase, salt);
  try {
    const cipher = createCipheriv("aes-256-gcm", key, iv);
    const data = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
    return {
      v: 1,
      alg: "aes-256-gcm",
      kdf: "scrypt",
      salt: salt.toString("base64"),
      iv: iv.toString("base64"),
      tag: cipher.getAuthTag().toString("base64"),
      data: data.toString("base64"),
    };
  } finally {
    key.fill(0); // best-effort key hygiene
  }
}

export function decryptText(envelope: EncryptedEnvelope, passphrase: string): string {
  if (envelope.v !== 1 || envelope.alg !== "aes-256-gcm") {
    throw new Error("Unsupported encrypted envelope");
  }
  const key = deriveKey(passphrase, Buffer.from(envelope.salt, "base64"));
  try {
    const decipher = createDecipheriv(
      "aes-256-gcm",
      key,
      Buffer.from(envelope.iv, "base64"),
    );
    decipher.setAuthTag(Buffer.from(envelope.tag, "base64"));
    // Throws if the passphrase is wrong or the data was tampered with.
    return Buffer.concat([
      decipher.update(Buffer.from(envelope.data, "base64")),
      decipher.final(),
    ]).toString("utf8");
  } finally {
    key.fill(0);
  }
}

/** Hash a PIN/passphrase for verification (never store it in plain text). */
export function hashSecret(secret: string): string {
  const salt = randomBytes(SALT_LENGTH);
  const hash = scryptSync(secret, salt, KEY_LENGTH, SCRYPT_PARAMS);
  return `scrypt$${salt.toString("base64")}$${hash.toString("base64")}`;
}

export function verifySecret(secret: string, stored: string): boolean {
  const parts = stored.split("$");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;
  const salt = Buffer.from(parts[1] ?? "", "base64");
  const expected = Buffer.from(parts[2] ?? "", "base64");
  const actual = scryptSync(secret, salt, expected.length, SCRYPT_PARAMS);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}
