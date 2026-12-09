import { blogPosts } from "@/lib/blog";
import { getIndexableOrigin } from "@/lib/env";

type SitemapEntry = {
  path: string;
  lastmod: string;
  changefreq: string;
  priority: string;
};

export function GET() {
  const origin = getIndexableOrigin();
  const staticDate = "2026-12-09";

  const routes: SitemapEntry[] = [
    { path: "/", lastmod: staticDate, changefreq: "weekly", priority: "1.0" },
    {
      path: "/offline-password-manager",
      lastmod: staticDate,
      changefreq: "monthly",
      priority: "0.95",
    },
    { path: "/why-mutevault", lastmod: "2026-12-07", changefreq: "monthly", priority: "0.9" },
    { path: "/alternatives", lastmod: staticDate, changefreq: "monthly", priority: "0.9" },
    { path: "/security", lastmod: "2026-12-07", changefreq: "monthly", priority: "0.9" },
    {
      path: "/guides/backup-and-transfer",
      lastmod: "2026-12-07",
      changefreq: "monthly",
      priority: "0.85",
    },
    { path: "/faq", lastmod: "2026-12-07", changefreq: "monthly", priority: "0.85" },
    { path: "/blog", lastmod: staticDate, changefreq: "weekly", priority: "0.85" },
    ...blogPosts.map((post) => ({
      path: `/blog/${post.slug}`,
      lastmod: post.publishedAt,
      changefreq: "monthly",
      priority: "0.8",
    })),
    { path: "/privacy", lastmod: "2026-12-05", changefreq: "yearly", priority: "0.4" },
    { path: "/terms", lastmod: "2026-12-05", changefreq: "yearly", priority: "0.4" },
  ];

  const entries = origin
    ? routes
        .map(
          (entry) =>
            `  <url>\n    <loc>${origin}${entry.path}</loc>\n    <lastmod>${entry.lastmod}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`,
        )
        .join("\n")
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
