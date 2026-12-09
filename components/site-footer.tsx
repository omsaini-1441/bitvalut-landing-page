import { BrandLink } from "@/components/brand-mark";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <BrandLink className="footer-brand" variant="light" />
      <p>Offline Android vault. No cloud sync. No internet permission.</p>
      <nav className="footer-legal" aria-label="Site links">
        <Link href="/offline-password-manager">Offline vault</Link>
        <Link href="/why-mutevault">Why MuteVault</Link>
        <Link href="/alternatives">Alternatives</Link>
        <Link href="/security">Security</Link>
        <Link href="/guides/backup-and-transfer">Backup guide</Link>
        <Link href="/blog">Blog</Link>
        <Link href="/faq">FAQ</Link>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
      </nav>
    </footer>
  );
}
