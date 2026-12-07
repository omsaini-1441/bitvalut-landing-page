import { ContentPage } from "@/components/content-page";
import { EnvelopeDiagram } from "@/components/envelope-diagram";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";

const title = "Security Model, No Internet Permission & Recovery Encryption";
const description =
  "How MuteVault protects passwords on Android without network access, and how optional AES-256-GCM envelope encryption works for saved recovery keys.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/security",
  keywords: [
    "offline password manager security",
    "no internet permission android",
    "AES-256-GCM recovery key",
    "local encrypted password database",
    "android password vault security",
  ],
});

export default function SecurityPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Security", path: "/security" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ContentPage
        serial="DOSSIER · SECURITY MODEL"
        title="Security architecture, without hand-waving."
        deck="Two separate boundaries: an offline Android vault that cannot touch the network, and an optional website recovery-key copy protected with AES-256-GCM envelope encryption."
        currentPath="/security"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Security" },
        ]}
        related={[
          {
            href: "/why-mutevault",
            label: "Why MuteVault",
            note: "Side-by-side comparison with cloud password managers.",
          },
          {
            href: "/blog/what-no-internet-permission-actually-means-on-android",
            label: "No INTERNET permission explained",
            note: "Why Android manifest isolation beats an offline toggle.",
          },
          {
            href: "/privacy",
            label: "Privacy policy",
            note: "Exactly what the website records and what it never sees.",
          },
        ]}
      >
        <section>
          <h2>1. On-device Android vault</h2>
          <p>
            The MuteVault Android app declares no <code>INTERNET</code>{" "}
            permission in <code>AndroidManifest.xml</code>. Your logins, notes,
            and up to four optional photos per entry live solely inside an
            encrypted database on the phone.
          </p>
          <ul>
            <li>
              <strong>Master password:</strong> Created locally on first launch
              and never transmitted to this website.
            </li>
            <li>
              <strong>Optional fingerprint unlock:</strong> Bound strictly to
              that phone&apos;s hardware and automatically disabled after a{" "}
              <code>.vault</code> restore on a new device.
            </li>
            <li>
              <strong>Clipboard &amp; lock hygiene:</strong> Copied passwords
              auto-clear in roughly 20 seconds, and leaving the app triggers
              your configured auto-lock timeout.
            </li>
          </ul>
          <div className="callout-box">
            <strong>Honest cipher note:</strong>
            <p>
              Because the Android app source lives in a separate repository from
              this website, this documentation states what is verified here: the
              on-device vault database is encrypted locally and never leaves the
              phone unless you export a <code>.vault</code> backup file.
            </p>
          </div>
        </section>

        <section>
          <h2>2. Optional website recovery-key escrow</h2>
          <p>
            During setup, the Android app displays a one-time recovery key.
            Keeping an offline written copy is strongly recommended. If you
            also want a convenience copy on your website account, here is how
            this server protects it:
          </p>
          <EnvelopeDiagram />
          <p>
            When you save a recovery key on the{" "}
            <Link href="/account">account page</Link>, a random 256-bit data key
            encrypts the recovery key with AES-256-GCM, and a server-held
            key-encryption key (KEK) wraps that data key, also using
            AES-256-GCM. The database stores ciphertext only.
          </p>
        </section>

        <section>
          <h2>3. What is zero-knowledge—and what is not</h2>
          <p>
            We state this plainly: the optional website recovery-key copy is{" "}
            <strong>not zero-knowledge</strong>. Because the server holds the
            wrapping KEK, after you authenticate, the server can unwrap the
            envelope and display your recovery key back to you.
          </p>
          <p>
            Even with that access, the website still cannot read your passwords
            or logins, because the Android vault itself is never uploaded or
            synced here. Read the <Link href="/privacy">privacy policy</Link>{" "}
            and <Link href="/terms">terms</Link> for full retention details.
          </p>
        </section>

        <section>
          <h2>4. Irreversible loss boundary</h2>
          <p>
            There is no email password reset inside the Android app. If your
            master password, recovery key, and every <code>.vault</code> backup
            are all lost at the same time, the vault cannot be opened. We cannot
            reconstruct a local file we never received.
          </p>
        </section>
      </ContentPage>
    </>
  );
}
