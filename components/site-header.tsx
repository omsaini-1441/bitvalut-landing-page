import { BrandLink } from "@/components/brand-mark";
import Link from "next/link";

export function SiteHeader({ currentPath }: { currentPath?: string }) {
  const navItems = [
    { href: "/why-mutevault", label: "Why MuteVault" },
    { href: "/security", label: "Security" },
    { href: "/blog", label: "Blog" },
    { href: "/faq", label: "FAQ" },
  ];

  return (
    <header className="site-nav r-nav-rule">
      <BrandLink className="r-wordmark" />
      <nav className="nav-links r-nav-links" aria-label="Primary navigation">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={currentPath === item.href ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <Link className="sign-in r-sign-in" href="/login">
        Sign in
      </Link>
    </header>
  );
}
