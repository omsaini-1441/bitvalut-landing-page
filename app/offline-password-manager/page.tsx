import { ContentPage } from "@/components/content-page";
import { absoluteUrl, buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";

const title = "Offline Password Manager for Android (No Internet Permission)";
const description =
  "Looking for an offline password manager for Android with no cloud sync and no internet permission? MuteVault keeps encrypted logins on your phone only.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/offline-password-manager",
  keywords: [
    "offline password manager",
    "offline password manager for android",
    "best offline password manager android",
    "free offline password manager",
    "password manager without internet",
    "local password manager android",
    "password vault offline apk",
  ],
});

const categoryFaqs = [
  {
    question: "What is the difference between an offline password manager and offline mode?",
    answer:
      "Cloud password managers offer an offline mode that caches your vault locally when Wi-Fi is off, but the app still holds Android's INTERNET permission and syncs to vendor servers whenever a connection exists. A true offline password manager like MuteVault omits the INTERNET permission from AndroidManifest.xml completely, so the vault cannot leave the phone.",
  },
  {
    question: "Does an offline password manager need an account to store passwords?",
    answer:
      "No. MuteVault has no vault account and no cloud login inside the Android app. You set a master password on your phone and store logins, notes, and up to 4 optional photos locally. This website only uses a separate sign-in to gate the free APK download and hold an optional recovery key.",
  },
  {
    question: "How do I move passwords from an offline password manager to a new phone?",
    answer:
      "Export a single encrypted .vault file from MuteVault Settings on your old Android phone, transfer it via USB cable, Nearby Share, or local folder storage, and restore it on the new phone. Restoring replaces the vault on the destination phone and turns off fingerprint unlock until re-enabled on that device.",
  },
] as const;

export default function OfflinePasswordManagerPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Offline Password Manager", path: "/offline-password-manager" },
  ]);

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: site.product,
    applicationCategory: "SecurityApplication",
    applicationSubCategory: "Offline Password Manager",
    operatingSystem: "Android",
    url: absoluteUrl("/offline-password-manager"),
    installUrl: absoluteUrl("/login"),
    image: absoluteUrl("/og.png"),
    isAccessibleForFree: true,
    description,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: [
      "No android.permission.INTERNET declared in AndroidManifest.xml",
      "100% phone-local encrypted vault with zero cloud sync",
      "Encrypted .vault export and restore for phone migration",
      "Local password generator, instant search, ~20s clipboard auto-clear, auto-lock",
      "Optional up to 4 attached photos per login",
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: categoryFaqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ContentPage
        serial="CATEGORY · OFFLINE PASSWORD MANAGER"
        title="An offline password manager for Android that cannot go online."
        deck="MuteVault is built for one job: keeping your logins, notes, and sensitive photos in an encrypted local vault on your Android phone with no INTERNET permission and no cloud sync."
        currentPath="/offline-password-manager"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Offline password manager" },
        ]}
        related={[
          {
            href: "/alternatives",
            label: "Compare alternatives",
            note: "MuteVault vs. KeePassDX, KeePass2Android Offline, and cloud managers.",
          },
          {
            href: "/security",
            label: "Security & encryption",
            note: "No INTERNET permission and optional AES-256-GCM recovery escrow.",
          },
          {
            href: "/guides/backup-and-transfer",
            label: "Backup & transfer guide",
            note: "How .vault file backups work across Android devices.",
          },
        ]}
      >
        <section>
          <h2>What makes MuteVault a true offline password manager?</h2>
          <p>
            MuteVault is an Android password vault (package{" "}
            <code>com.bonfire.vault</code>) compiled without{" "}
            <code>android.permission.INTERNET</code>. Because the Android
            operating system blocks network sockets for apps lacking that
            manifest permission, MuteVault cannot sync to a remote server,
            upload analytics, or leak vault data over the network.
          </p>
        </section>

        <section>
          <h2>Core v1 capabilities on your phone</h2>
          <ul>
            <li>
              <strong>Zero-account local vault:</strong> Create a master
              password directly on your Android device, with optional hardware
              fingerprint unlock on that phone only.
            </li>
            <li>
              <strong>Logins, notes, and photos:</strong> Save names, usernames,
              passwords, websites, notes, and up to four optional photos inside
              the local encrypted database.
            </li>
            <li>
              <strong>Daily password hygiene:</strong> Generate strong random
              passwords, search entries instantly, clear copied passwords from the
              clipboard in roughly 20 seconds, and auto-lock on timeout.
            </li>
            <li>
              <strong>Single-file portability:</strong> Export an encrypted{" "}
              <code>.vault</code> backup and move it via USB or Nearby Share to
              your next phone.
            </li>
          </ul>
        </section>

        <section>
          <h2>What MuteVault intentionally excludes in v1</h2>
          <p>
            Knowing what an offline tool does not do is just as important as
            knowing what it does. MuteVault v1 is Android-only and does not
            include iOS, desktop, or web vaults, browser autofill, TOTP 2FA
            codes, folders/tags, breach monitoring, or shared vaults. See{" "}
            <Link href="/alternatives">how MuteVault compares</Link> with
            KeePassDX and cloud password managers.
          </p>
        </section>

        <section>
          <h2>Direct answers on offline password storage</h2>
          {categoryFaqs.map((item) => (
            <div key={item.question} className="callout-box">
              <strong>{item.question}</strong>
              <p>{item.answer}</p>
            </div>
          ))}
        </section>
      </ContentPage>
    </>
  );
}
