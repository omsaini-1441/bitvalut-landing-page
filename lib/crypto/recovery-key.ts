import {
  createCipheriv,
  createDecipheriv,
  randomBytes,
} from "node:crypto";

const ALGORITHM = "aes-256-gcm";
const IV_LENGTH = 12;
const TAG_LENGTH = 16;
const KEY_LENGTH = 32;

export type RecoveryKeyEnvelope = {
  ciphertext: string;
  dataIv: string;
  dataTag: string;
  wrappedKey: string;
  keyIv: string;
  keyTag: string;
  keyVersion: number;
};

export function normalizeRecoveryKey(value: string) {
  const recoveryKey = value.trim();
  if (recoveryKey.length < 16 || recoveryKey.length > 512) return null;
  if (/[\u0000-\u001F\u007F]/.test(recoveryKey)) return null;
  return recoveryKey;
}

function encode(value: Buffer) {
  return value.toString("base64");
}

function decode(value: string, expectedLength?: number) {
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(value) || value.length % 4 !== 0) {
    throw new Error("Invalid encoding.");
  }
  const decoded = Buffer.from(value, "base64");
  if (expectedLength !== undefined && decoded.length !== expectedLength) {
    throw new Error("Invalid field length.");
  }
  return decoded;
}

function encrypt(value: Buffer, key: Buffer) {
  const iv = randomBytes(IV_LENGTH);
  const cipher = createCipheriv(ALGORITHM, key, iv, {
    authTagLength: TAG_LENGTH,
  });
  const ciphertext = Buffer.concat([cipher.update(value), cipher.final()]);
  return { ciphertext, iv, tag: cipher.getAuthTag() };
}

function decrypt(ciphertext: Buffer, iv: Buffer, tag: Buffer, key: Buffer) {
  const decipher = createDecipheriv(ALGORITHM, key, iv, {
    authTagLength: TAG_LENGTH,
  });
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(ciphertext), decipher.final()]);
}

export function parseKek(encodedKey: string) {
  const key = decode(encodedKey, KEY_LENGTH);
  return key;
}

export function encryptRecoveryKey(
  recoveryKey: string,
  encodedKek: string,
): RecoveryKeyEnvelope {
  const normalized = normalizeRecoveryKey(recoveryKey);
  if (!normalized) throw new Error("Recovery key is not in a supported form.");

  const kek = parseKek(encodedKek);
  const dataKey = randomBytes(KEY_LENGTH);
  try {
    const encryptedValue = encrypt(Buffer.from(normalized, "utf8"), dataKey);
    const encryptedDataKey = encrypt(dataKey, kek);
    return {
      ciphertext: encode(encryptedValue.ciphertext),
      dataIv: encode(encryptedValue.iv),
      dataTag: encode(encryptedValue.tag),
      wrappedKey: encode(encryptedDataKey.ciphertext),
      keyIv: encode(encryptedDataKey.iv),
      keyTag: encode(encryptedDataKey.tag),
      keyVersion: 1,
    };
  } finally {
    dataKey.fill(0);
    kek.fill(0);
  }
}

export function decryptRecoveryKey(
  envelope: RecoveryKeyEnvelope,
  encodedKek: string,
) {
  if (envelope.keyVersion !== 1) throw new Error("Unsupported key version.");
  const kek = parseKek(encodedKek);
  let dataKey: Buffer | null = null;
  try {
    dataKey = decrypt(
      decode(envelope.wrappedKey, KEY_LENGTH),
      decode(envelope.keyIv, IV_LENGTH),
      decode(envelope.keyTag, TAG_LENGTH),
      kek,
    );
    if (dataKey.length !== KEY_LENGTH) throw new Error("Invalid data key.");
    const recoveryKey = decrypt(
      decode(envelope.ciphertext),
      decode(envelope.dataIv, IV_LENGTH),
      decode(envelope.dataTag, TAG_LENGTH),
      dataKey,
    ).toString("utf8");
    if (!normalizeRecoveryKey(recoveryKey)) {
      throw new Error("Decrypted value is not a recovery key.");
    }
    return recoveryKey;
  } finally {
    kek.fill(0);
    dataKey?.fill(0);
  }
}
