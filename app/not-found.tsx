import { SiteFooter } from "@/components/site-footer";
import { BrandLink } from "@/components/brand-mark";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="document-shell">
      <main className="status-page">
        <BrandLink className="auth-wordmark" />
        <p className="document-serial">Missing document · 404</p>
        <h1>This page is not on file.</h1>
        <p>
          That address does not match a page on this site. The Android vault
          is not stored here either.
        </p>
        <div className="status-actions">
          <Link className="button button-primary" href="/">
            Back to MuteVault
          </Link>
          <Link className="text-link" href="/login">
            Sign in
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
