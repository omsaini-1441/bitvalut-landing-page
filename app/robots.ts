import { getIndexableOrigin } from "@/lib/env";
import type { MetadataRoute } from "next";

const privatePaths = ["/account", "/download", "/api/", "/auth/"];

export default function robots(): MetadataRoute.Robots {
  const origin = getIndexableOrigin();
  return {
    rules: {
      userAgent: "*",
      allow: ["/sitemap.xml", "/robots.txt", "/llms.txt", "/"],
      disallow: privatePaths,
    },
    sitemap: origin ? `${origin}/sitemap.xml` : undefined,
  };
}
