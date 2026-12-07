import { ContentPage } from "@/components/content-page";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";

const title = "How to Back Up & Move Your Offline .vault File to a New Phone";
const description =
  "Step-by-step guide to exporting an encrypted .vault backup from MuteVault on Android, moving it over USB or Nearby Share, and restoring safely without cloud sync.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/guides/backup-and-transfer",
  keywords: [
    "move offline password manager to new phone",
    "encrypted vault backup android",
    "transfer passwords without cloud",
    "offline password backup",
    "mutevault .vault file",
  ],
});

export default function BackupAndTransferPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Backup & Transfer Guide", path: "/guides/backup-and-transfer" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ContentPage
        serial="GUIDE · BACKUP & MIGRATION"
        title="Move one encrypted file. Not an account."
        deck="How to back up your MuteVault database and transfer your passwords to a new Android phone using USB, Nearby Share, or local storage—with zero cloud sync."
        currentPath="/guides/backup-and-transfer"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Backup & transfer guide" },
        ]}
        related={[
          {
            href: "/security",
            label: "Security & encryption model",
            note: "How local storage and recovery keys work together.",
          },
          {
            href: "/blog/how-to-store-passwords-offline-on-android-safely",
            label: "Offline password hygiene checklist",
            note: "Best practices for passphrases, backups, and auto-lock.",
          },
          {
            href: "/faq",
            label: "Full FAQ",
            note: "Answers on recovery keys, lost phones, and APK updates.",
          },
        ]}
      >
        <section>
          <h2>How phone migration works in MuteVault</h2>
          <p>
            Because MuteVault never connects to a cloud backend, upgrading or
            switching Android phones is a deliberate file transfer. You export a
            single encrypted <code>.vault</code> backup from your old phone,
            copy it using any method you trust, and import it on your new phone.
          </p>
        </section>

        <section>
          <h2>Step-by-step transfer checklist</h2>
          <ol className="steps-list">
            <li>
              <strong>Export your encrypted backup:</strong> On your current
              phone, open MuteVault Settings and export a <code>.vault</code>{" "}
              file to a folder you choose.
            </li>
            <li>
              <strong>Move the file offline:</strong> Copy that{" "}
              <code>.vault</code> file to your new Android phone via a USB
              cable, Nearby Share / Quick Share, an SD card, or local computer
              transfer.
            </li>
            <li>
              <strong>Install MuteVault on the new phone:</strong>{" "}
              <Link href="/login">Sign in</Link> to your website account on the
              new phone to download the free Android APK and install it.
            </li>
            <li>
              <strong>Restore the vault:</strong> Choose Restore inside
              MuteVault and select your <code>.vault</code> file.
            </li>
            <li>
              <strong>Verify and re-enable biometrics:</strong> Check that your
              logins, notes, and attached photos are intact, then re-enable
              fingerprint unlock if desired on the new hardware.
            </li>
          </ol>
        </section>

        <section>
          <h2>Critical rules to know before restoring</h2>
          <div className="callout-box">
            <strong>Restore replaces—it does not merge</strong>
            <p>
              Importing a <code>.vault</code> backup replaces the current vault
              on that phone completely. It does not merge entries between two
              separate vaults. Always export first if the destination phone
              already holds entries you want to keep.
            </p>
          </div>
          <ul>
            <li>
              <strong>Fingerprint stays local:</strong> Biometric unlock belongs
              to the previous device&apos;s keystore and is turned off
              automatically after a restore.
            </li>
            <li>
              <strong>Website recovery key is not a vault backup:</strong>{" "}
              Saving your recovery key on this website only helps reset a
              forgotten master password on an existing vault—it never contains
              your logins and cannot move data to a new phone.
            </li>
            <li>
              <strong>Keep two offline copies:</strong> Store a current{" "}
              <code>.vault</code> file on an external drive or second device in
              case your primary phone is lost or broken.
            </li>
          </ul>
        </section>
      </ContentPage>
    </>
  );
}
