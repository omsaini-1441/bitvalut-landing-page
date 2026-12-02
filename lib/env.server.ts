import "server-only";

import { parseKek } from "@/lib/crypto/recovery-key";

export type ServerConfig = {
  apkDownloadUrl: string;
  supabaseServiceRoleKey: string;
  recoveryKeyKek: string;
};

function deliveryUrl(value: string | undefined) {
  const trimmed = value?.trim();
  if (!trimmed || !URL.canParse(trimmed)) return undefined;
  const url = new URL(trimmed);
  const local = url.hostname === "localhost" || url.hostname === "127.0.0.1";
  const protocolOk =
    url.protocol === "https:" ||
    (process.env.NODE_ENV !== "production" && local && url.protocol === "http:");
  if (!protocolOk || url.username || url.password) return undefined;
  return url.toString();
}

export function getServerConfig(): ServerConfig | null {
  const apkDownloadUrl = deliveryUrl(process.env.APK_DOWNLOAD_URL);
  const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  const recoveryKeyKek = process.env.RECOVERY_KEY_KEK?.trim();
  if (!apkDownloadUrl || !supabaseServiceRoleKey || !recoveryKeyKek) return null;

  try {
    const key = parseKek(recoveryKeyKek);
    key.fill(0);
  } catch {
    return null;
  }

  return { apkDownloadUrl, supabaseServiceRoleKey, recoveryKeyKek };
}
