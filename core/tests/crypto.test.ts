import assert from "node:assert/strict";
import test from "node:test";
import {
  decryptText,
  encryptText,
  hashSecret,
  verifySecret,
} from "../src/infrastructure/crypto.ts";

test("AES-256-GCM round-trip", () => {
  const sealed = encryptText("insurance policy note", "correct horse battery");
  assert.notEqual(sealed.data, "insurance policy note");
  assert.equal(decryptText(sealed, "correct horse battery"), "insurance policy note");
});

test("wrong passphrase and tampering are rejected", () => {
  const sealed = encryptText("secret", "correct horse battery");
  assert.throws(() => decryptText(sealed, "wrong passphrase here"));
  const tampered = { ...sealed, data: Buffer.from("tampered!!").toString("base64") };
  assert.throws(() => decryptText(tampered, "correct horse battery"));
});

test("secret hashing verifies without storing plain text", () => {
  const stored = hashSecret("123456");
  assert.ok(!stored.includes("123456"));
  assert.equal(verifySecret("123456", stored), true);
  assert.equal(verifySecret("654321", stored), false);
});
