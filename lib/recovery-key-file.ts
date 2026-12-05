export const RECOVERY_KEY_FILENAME = "mutevault-recovery-key.txt";

export function normalizeRecoveryKey(value: string) {
  const recoveryKey = value.replace(/^\uFEFF/, "").trim();
  if (recoveryKey.length < 16 || recoveryKey.length > 512) return null;
  if (/[\u0000-\u001F\u007F]/.test(recoveryKey)) return null;
  return recoveryKey;
}

export function parseRecoveryKeyFile(contents: string, byteLength: number) {
  if (byteLength > 4096) {
    return {
      status: "error" as const,
      error: "That file is too large to contain a supported recovery key.",
    };
  }
  const recoveryKey = normalizeRecoveryKey(contents);
  if (!recoveryKey) {
    return {
      status: "error" as const,
      error: "That file does not contain a recovery key.",
    };
  }
  return { status: "ok" as const, recoveryKey };
}

export function recoveryKeyFileContents(recoveryKey: string) {
  const normalized = normalizeRecoveryKey(recoveryKey);
  if (!normalized) return null;
  return `${normalized}\n`;
}
