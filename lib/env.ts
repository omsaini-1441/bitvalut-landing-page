export type PublicSupabaseConfig = {
  url: string;
  anonKey: string;
};

/** Public origin used for canonical, og:url, sitemap, robots, schema, and llms.txt.
 *  Override with NEXT_PUBLIC_SITE_URL when a custom domain (mutevault.app) is live. */
export const DEFAULT_SITE_URL = "https://mutevault.vercel.app";

function publicOrigin(candidate: string | undefined): string | undefined {
  const trimmed = candidate?.trim();
  if (!trimmed || !URL.canParse(trimmed)) return undefined;
  const url = new URL(trimmed);
  if (
    /^https?:$/.test(url.protocol) &&
    !url.username &&
    !url.password &&
    (url.pathname === "/" || url.pathname === "") &&
    !url.search &&
    !url.hash &&
    !/(^|\.)localhost$|^127\.|^\[::1\]$|^0\.0\.0\.0$/i.test(url.hostname)
  ) {
    return url.origin;
  }
  return undefined;
}

export function getSiteUrl(): string {
  const fromEnv = publicOrigin(process.env.NEXT_PUBLIC_SITE_URL);
  if (fromEnv) return fromEnv;
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const fromVercel = publicOrigin(host ? `https://${host}` : undefined);
  if (fromVercel) return fromVercel;
  return DEFAULT_SITE_URL;
}

export function getIndexableOrigin(): string | undefined {
  if (process.env.VERCEL_ENV === "preview") return undefined;
  return getSiteUrl();
}

export function getPublicSupabaseConfig(): PublicSupabaseConfig | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  return url && anonKey ? { url, anonKey } : null;
}
