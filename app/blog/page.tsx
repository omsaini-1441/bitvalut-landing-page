import { ContentPage } from "@/components/content-page";
import { blogPosts } from "@/lib/blog";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";

const title = "Blog & Security Dispatches";
const description =
  "Articles on data leaks, AI scraping, Android app permissions, offline password management, and protecting credentials without cloud sync.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/blog",
  keywords: [
    "offline password manager blog",
    "password data leaks",
    "AI scraping security",
    "android security articles",
    "no internet permission android",
  ],
});

export default function BlogIndexPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ContentPage
        serial="INDEX · SECURITY DISPATCHES"
        title="Notes on leaks, AI scraping, and offline custody."
        deck="Deep dives on why moving passwords off cloud infrastructure and removing internet permissions matters more than ever."
        currentPath="/blog"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog" },
        ]}
        related={[
          {
            href: "/why-mutevault",
            label: "Why MuteVault",
            note: "Offline vs. cloud password manager comparison.",
          },
          {
            href: "/security",
            label: "Security model",
            note: "Android manifest isolation and recovery-key escrow.",
          },
          {
            href: "/faq",
            label: "Full FAQ",
            note: "Answers to common questions about MuteVault.",
          },
        ]}
      >
        <div className="blog-grid">
          {blogPosts.map((post) => (
            <article key={post.slug} className="blog-card">
              <div className="blog-card-meta">
                <span className="ledger-serial">{post.serial}</span>
                <span>{post.category}</span>
                <span>{post.readingTime}</span>
              </div>
              <h2>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p>{post.description}</p>
              <Link className="text-link" href={`/blog/${post.slug}`}>
                Read dispatch →
              </Link>
            </article>
          ))}
        </div>
      </ContentPage>
    </>
  );
}
