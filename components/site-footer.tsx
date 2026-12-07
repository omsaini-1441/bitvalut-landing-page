import { BrandLink } from "@/components/brand-mark";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <BrandLink className="footer-brand" variant="light" />
      <p>Local vault. Optional web recovery. Android only.</p>
      <nav className="footer-legal" aria-label="Legal">
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
      </nav>
    </footer>
  );
}
