import { ContentPage } from "@/components/content-page";
import { compareRows } from "@/lib/compare";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";

const title = "Why MuteVault: Offline Password Manager vs. Cloud Vaults";
const description =
  "Why choose an offline password manager for Android instead of a cloud-synced vault? Compare MuteVault against cloud password managers on privacy, permissions, backups, and tradeoffs.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/why-mutevault",
  keywords: [
    "why offline password manager",
    "offline password manager vs cloud",
    "password manager without cloud sync",
    "offline password manager android",
    "local password manager",
    "password manager without account",
  ],
});

export default function WhyMuteVaultPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Why MuteVault", path: "/why-mutevault" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ContentPage
        serial="DOSSIER · WHY MUTEVAULT"
        title="Why keep your passwords offline?"
        deck="Cloud password managers trade custody for convenience. MuteVault is built for Android users who want their logins, notes, and recovery path completely off vendor servers."
        currentPath="/why-mutevault"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Why MuteVault" },
        ]}
        related={[
          {
            href: "/security",
            label: "Security & encryption model",
            note: "No INTERNET permission and AES-256-GCM recovery escrow.",
          },
          {
            href: "/guides/backup-and-transfer",
            label: "Backup & transfer guide",
            note: "Move your encrypted .vault file without cloud sync.",
          },
          {
            href: "/blog/why-ai-scraping-and-cloud-leaks-make-offline-passwords-matter",
            label: "Data leaks & AI scraping",
            note: "Why keeping credentials off the network shrinks the target.",
          },
        ]}
      >
        <section>
          <h2>1. Zero cloud attack surface</h2>
          <p>
            Every cloud password manager puts an encrypted copy of your vault on
            remote infrastructure. Even when encrypted client-side, central
            servers remain high-value targets for credential stuffing, sync-API
            bugs, metadata leaks, and large-scale scraping.
          </p>
          <p>
            MuteVault removes the server from the vault path entirely. Your
            Android phone is the only device holding your passwords, notes, and
            attached login photos.
          </p>
        </section>

        <section>
          <h2>2. Verifiable offline behavior</h2>
          <p>
            Saying an app is private is easy. MuteVault omits the{" "}
            <code>INTERNET</code> permission from{" "}
            <code>AndroidManifest.xml</code>, meaning Android itself prevents
            the app from opening network connections, syncing in the background,
            or sending telemetry.
          </p>
          <p>
            The website account exists strictly to gate the free APK download
            and optionally store an encrypted recovery key if you want a web
            fallback. Signing in here never connects to or unlocks the phone
            app.
          </p>
        </section>

        <section>
          <h2>3. MuteVault vs. typical cloud password managers</h2>
          <p>
            A cloud manager is designed around multi-device autofill and account
            resets. MuteVault is designed around local custody and deliberate
            portability. Here is how the two models compare honestly:
          </p>
          <div className="compare-wrap">
            <table className="compare-table">
              <caption>
                MuteVault compared with a typical cloud password manager
              </caption>
              <thead>
                <tr>
                  <th scope="col">Dimension</th>
                  <th scope="col">MuteVault</th>
                  <th scope="col">Typical cloud password manager</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map(([topic, local, cloud]) => (
                  <tr key={topic}>
                    <th scope="row">{topic}</th>
                    <td>{local}</td>
                    <td>{cloud}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2>4. Who MuteVault is built for (and who it is not)</h2>
          <ul>
            <li>
              <strong>Built for:</strong> Android users who want a fast,
              distraction-free local vault with strong password generation,
              instant search, auto-clearing clipboard (~20s), auto-lock, and
              portable <code>.vault</code> backups.
            </li>
            <li>
              <strong>Not built for (in v1):</strong> Users who require browser
              autofill, iOS or desktop apps, shared team vaults, TOTP codes, or
              automatic cloud sync across multiple devices.
            </li>
          </ul>
          <p>
            Want to see every technical detail? Read our{" "}
            <Link href="/security">security architecture</Link> or browse the{" "}
            <Link href="/faq">full FAQ</Link>.
          </p>
        </section>
      </ContentPage>
    </>
  );
}
