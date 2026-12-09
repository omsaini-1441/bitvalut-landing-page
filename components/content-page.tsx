import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TrackedCtaLink } from "@/components/tracked-cta-link";
import Link from "next/link";
import type { ReactNode } from "react";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type RelatedLink = {
  href: string;
  label: string;
  note?: string;
};

export function ContentPage({
  serial,
  title,
  deck,
  currentPath,
  breadcrumbs,
  related,
  children,
}: {
  serial: string;
  title: string;
  deck: string;
  currentPath: string;
  breadcrumbs?: readonly BreadcrumbItem[];
  related?: readonly RelatedLink[];
  children: ReactNode;
}) {
  return (
    <div className="document-shell">
      <SiteHeader currentPath={currentPath} />
      <main className="editorial-page">
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <nav className="editorial-breadcrumbs" aria-label="Breadcrumb">
            {breadcrumbs.map((crumb, index) => (
              <span key={crumb.label}>
                {index > 0 ? <span aria-hidden="true"> / </span> : null}
                {crumb.href ? (
                  <Link href={crumb.href}>{crumb.label}</Link>
                ) : (
                  <span aria-current="page">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        ) : null}

        <header className="editorial-header">
          <p className="document-serial">{serial}</p>
          <h1>{title}</h1>
          <p className="editorial-deck">{deck}</p>
        </header>

        <article className="editorial-body">{children}</article>

        <section className="editorial-cta" aria-label="Get MuteVault">
          <div>
            <p className="document-serial">MuteVault · Android · Free APK</p>
            <h2>Keep your passwords off the internet.</h2>
            <p>
              Sign in to download the free Android APK. Your logins stay on your
              phone—never synced to a cloud server.
            </p>
          </div>
          <TrackedCtaLink
            className="button button-primary"
            href="/login"
            location={`editorial_cta:${currentPath}`}
          >
            Get MuteVault free
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M3 10h13M11 5l5 5-5 5" />
            </svg>
          </TrackedCtaLink>
        </section>

        {related && related.length > 0 ? (
          <aside className="editorial-related" aria-label="Related reading">
            <p className="document-serial">Further reading</p>
            <div className="editorial-related-grid">
              {related.map((item) => (
                <Link key={item.href} href={item.href} className="editorial-related-card">
                  <strong>{item.label}</strong>
                  {item.note ? <span>{item.note}</span> : null}
                </Link>
              ))}
            </div>
          </aside>
        ) : null}
      </main>
      <SiteFooter />
    </div>
  );
}
