import { getIndexableOrigin } from "@/lib/env";
import type { MetadataRoute } from "next";

const privatePaths = ["/account", "/download", "/api/", "/auth/"];
const publicAllowPaths = [
  "/",
  "/offline-password-manager",
  "/why-mutevault",
  "/alternatives",
  "/security",
  "/guides/",
  "/faq",
  "/blog",
  "/privacy",
  "/terms",
  "/sitemap.xml",
  "/robots.txt",
  "/llms.txt",
  "/llms-full.txt",
];

const aiSearchBots = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "PerplexityBot",
  "ClaudeBot",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
];

export default function robots(): MetadataRoute.Robots {
  const origin = getIndexableOrigin();
  return {
    rules: [
      {
        userAgent: "*",
        allow: publicAllowPaths,
        disallow: privatePaths,
      },
      ...aiSearchBots.map((bot) => ({
        userAgent: bot,
        allow: publicAllowPaths,
        disallow: privatePaths,
      })),
    ],
    sitemap: origin ? `${origin}/sitemap.xml` : undefined,
  };
}
