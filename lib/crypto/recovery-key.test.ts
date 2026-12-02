import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import test from "node:test";
import { normalizeRecoveryKey } from "../recovery-key-file.ts";
import {
  decryptRecoveryKey,
  encryptRecoveryKey,
} from "./recovery-key.ts";

const kek = randomBytes(32).toString("base64");

test("envelope round-trips and wipes the plaintext from the returned fields", () => {
  const secret = "vault-recovery-key-sample";
  const envelope = encryptRecoveryKey(secret, kek);
  assert.equal(decryptRecoveryKey(envelope, kek), secret);
  assert.equal(JSON.stringify(envelope).includes(secret), false);
  assert.equal(envelope.keyVersion, 1);
});

test("a changed ciphertext fails the integrity check", () => {
  const envelope = encryptRecoveryKey("vault-recovery-key-sample", kek);
  const tampered = Buffer.from(envelope.ciphertext, "base64");
  tampered[0] ^= 0xff;
  envelope.ciphertext = tampered.toString("base64");
  assert.throws(() => decryptRecoveryKey(envelope, kek));
});

test("a changed authentication tag fails the integrity check", () => {
  const envelope = encryptRecoveryKey("vault-recovery-key-sample", kek);
  const tag = Buffer.from(envelope.dataTag, "base64");
  tag[0] ^= 0xff;
  envelope.dataTag = tag.toString("base64");
  assert.throws(() => decryptRecoveryKey(envelope, kek));
});

test("the wrong wrapping key fails closed", () => {
  const envelope = encryptRecoveryKey("vault-recovery-key-sample", kek);
  const otherKek = randomBytes(32).toString("base64");
  assert.throws(() => decryptRecoveryKey(envelope, otherKek));
});

test("recovery keys reject short values and control characters", () => {
  assert.equal(normalizeRecoveryKey("short-key"), null);
  assert.equal(normalizeRecoveryKey(`line-one-is-long\nline-two`), null);
  assert.equal(normalizeRecoveryKey("  grouped-recovery-key  "), "grouped-recovery-key");
});

test("exported files round-trip through the choose-file parser", async () => {
  const { parseRecoveryKeyFile, recoveryKeyFileContents } = await import("../recovery-key-file.ts");
  const secret = "vault-recovery-key-sample";
  const file = recoveryKeyFileContents(secret);
  assert.ok(file);
  const parsed = parseRecoveryKeyFile(file, Buffer.byteLength(file));
  assert.deepEqual(parsed, { status: "ok", recoveryKey: secret });
  assert.deepEqual(parseRecoveryKeyFile("too-short", 9), {
    status: "error",
    error: "That file does not contain a recovery key.",
  });
});
