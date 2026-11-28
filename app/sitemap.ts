import { getIndexableOrigin } from "@/lib/env";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getIndexableOrigin();
  if (!origin) return [];
  return ["/", "/privacy", "/terms"].map((path) => ({ url: new URL(path, origin).href }));
}
