import { getIndexableOrigin } from "@/lib/env";

export function GET() {
  const origin = getIndexableOrigin();
  const entries = origin
    ? ["/", "/privacy", "/terms"].map((path) => `  <url><loc>${origin}${path}</loc></url>`).join("\n")
    : "";
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
  return new Response(xml, {
    headers: {
      "Content-Type": "text/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
