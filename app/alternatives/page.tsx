import { ContentPage } from "@/components/content-page";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";

const title = "MuteVault vs. KeePassDX & Cloud Password Managers";
const description =
  "Honest comparison of MuteVault against KeePassDX, KeePass2Android Offline, and cloud password managers like Bitwarden and 1Password for Android users.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/alternatives",
  keywords: [
    "offline password manager alternatives",
    "KeePassDX alternative",
    "Bitwarden offline alternative",
    "best offline password manager android",
    "local password manager comparison",
    "password manager without cloud",
  ],
});

const matrixRows = [
  [
    "INTERNET permission",
    "Not declared in AndroidManifest.xml",
    "Not declared in Offline variants / KeePassDX",
    "Required for cloud sync & login",
  ],
  [
    "Where passwords live",
    "Encrypted local database on Android phone only",
    "Local .kdbx database file on device",
    "Vendor cloud servers + synced device caches",
  ],
  [
    "In-app account",
    "None (website sign-in only gates APK download)",
    "None",
    "Required to use the product",
  ],
  [
    "Cross-platform (Desktop / iOS)",
    "Android only in v1",
    "Yes, via .kdbx clients (KeePassXC, Strongbox)",
    "Yes, across mobile, desktop, and web",
  ],
  [
    "Autofill & TOTP",
    "Not in v1 (focused copy + ~20s clipboard clear)",
    "Supported",
    "Supported",
  ],
  [
    "Photo attachments per login",
    "Built in (up to 4 photos in encrypted local DB)",
    "Supported via file attachments",
    "Often gated behind paid plans",
  ],
  [
    "New-phone migration",
    "Export one .vault file, copy via USB/Nearby Share, restore",
    "Copy .kdbx file + key file if used",
    "Sign in to vendor cloud account",
  ],
  [
    "Password recovery fallback",
    "One-time recovery key + optional AES-256-GCM web copy",
    "Key file / master key only (no web fallback)",
    "Account recovery / emergency access options",
  ],
  [
    "Distribution & price",
    "Free APK via website (not on Play Store)",
    "Free / open-source (Play Store / F-Droid)",
    "Freemium or paid subscription",
  ],
] as const;

export default function AlternativesPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Alternatives & Comparison", path: "/alternatives" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ContentPage
        serial="COMPARISON · OFFLINE & CLOUD OPTIONS"
        title="Choosing between MuteVault, KeePass, and cloud vaults."
        deck="Every password manager makes a tradeoff between convenience, ecosystem reach, and network isolation. Here is an objective look at where MuteVault fits—and where another tool is the right pick."
        currentPath="/alternatives"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Alternatives & comparison" },
        ]}
        related={[
          {
            href: "/offline-password-manager",
            label: "Offline password manager overview",
            note: "Core v1 features and manifest-level isolation.",
          },
          {
            href: "/why-mutevault",
            label: "Why MuteVault",
            note: "Why local-only custody eliminates cloud breach exposure.",
          },
          {
            href: "/blog/best-offline-password-manager-for-android-checklist",
            label: "5-point offline checklist",
            note: "How to audit any Android password manager before trusting it.",
          },
        ]}
      >
        <section>
          <h2>Side-by-side comparison</h2>
          <div className="compare-wrap">
            <table className="compare-table">
              <caption>
                MuteVault compared with KeePassDX / KeePass2Android Offline and
                cloud password managers
              </caption>
              <thead>
                <tr>
                  <th scope="col">Criteria</th>
                  <th scope="col">MuteVault</th>
                  <th scope="col">KeePassDX / Offline</th>
                  <th scope="col">Cloud managers</th>
                </tr>
              </thead>
              <tbody>
                {matrixRows.map(([criteria, mv, keepass, cloud]) => (
                  <tr key={criteria}>
                    <th scope="row">{criteria}</th>
                    <td>{mv}</td>
                    <td>{keepass}</td>
                    <td>{cloud}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2>When to choose MuteVault</h2>
          <ul>
            <li>
              You want a <strong>focused, straightforward Android vault</strong>{" "}
              without managing <code>.kdbx</code> database versions, plugins, or
              cloud sync backends.
            </li>
            <li>
              You want <strong>zero INTERNET permission</strong> enforced by
              Android itself, so your logins, notes, and attached photos never
              touch a network socket.
            </li>
            <li>
              You like having an{" "}
              <strong>optional encrypted recovery-key fallback</strong> on the
              website while keeping the actual vault strictly on your phone.
            </li>
          </ul>
        </section>

        <section>
          <h2>When another tool fits better</h2>
          <ul>
            <li>
              <strong>Choose KeePassDX + KeePassXC</strong> if you need{" "}
              <code>.kdbx</code> interoperability across Windows/macOS/Linux,
              system autofill, or built-in TOTP codes while staying offline.
            </li>
            <li>
              <strong>Choose a cloud password manager</strong> if you want
              automatic sync across iPhone, laptop, and browser extensions and
              accept storing an encrypted vault on a vendor&apos;s servers.
            </li>
          </ul>
          <p>
            Still deciding? Read the{" "}
            <Link href="/security">security architecture</Link> or browse the{" "}
            <Link href="/faq">full FAQ</Link>.
          </p>
        </section>
      </ContentPage>
    </>
  );
}
