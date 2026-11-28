export type PublicSupabaseConfig = {
  url: string;
  anonKey: string;
};

function getProductionOrigin(): string | undefined {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  for (const candidate of [process.env.NEXT_PUBLIC_SITE_URL, host && `https://${host}`]) {
    if (!candidate || !URL.canParse(candidate)) continue;
    const url = new URL(candidate);
    if (
      /^https?:$/.test(url.protocol) &&
      !url.username && !url.password &&
      url.pathname === "/" && !url.search && !url.hash &&
      !/(^|\.)localhost$|^127\.|^\[::1\]$|^0\.0\.0\.0$/i.test(url.hostname)
    ) return url.origin;
  }
}

export function getSiteUrl(): string {
  const production = getProductionOrigin();
  if (production) return production;
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured && URL.canParse(configured)) {
    const local = new URL(configured);
    if (local.hostname === "localhost" && /^https?:$/.test(local.protocol)) return local.origin;
  }
  return "http://localhost:3001";
}

export function getIndexableOrigin(): string | undefined {
  return process.env.VERCEL_ENV === "preview" ? undefined : getProductionOrigin();
}

export function getPublicSupabaseConfig(): PublicSupabaseConfig | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  return url && anonKey ? { url, anonKey } : null;
}
