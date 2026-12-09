export type BlogPost = {
  slug: string;
  serial: string;
  title: string;
  description: string;
  publishedAt: string;
  readingTime: string;
  category: string;
  keywords: string[];
  sections: ReadonlyArray<{
    heading: string;
    paragraphs: readonly string[];
    bullets?: readonly string[];
  }>;
};

export const blogPosts: readonly BlogPost[] = [
  {
    slug: "why-ai-scraping-and-cloud-leaks-make-offline-passwords-matter",
    serial: "DISPATCH · 01",
    title: "Data Leaks, AI Scraping, and Why Passwords Should Stay Offline",
    description:
      "Cloud breaches and automated AI agents put networked data at constant risk. Learn why an offline password manager for Android removes the remote attack surface entirely.",
    publishedAt: "2026-12-05",
    readingTime: "4 min read",
    category: "Threat Model",
    keywords: [
      "offline password manager",
      "password manager data leaks",
      "AI scraping password security",
      "password manager without cloud",
      "local password vault android",
    ],
    sections: [
      {
        heading: "Every cloud account is a reachable target",
        paragraphs: [
          "Most modern password managers start with the same assumption: your encrypted vault belongs on a vendor's servers so every device can sync automatically. Convenience is real, but so is the blast radius. Whenever a cloud service exposes metadata, ships a buggy sync endpoint, or suffers a server-side compromise, attackers get a copy of millions of encrypted vaults at once.",
          "In an era where automated scrapers, credential-stuffing pipelines, and AI agents continuously probe public endpoints, misconfigured storage buckets, and leaked dumps, the safest remote server is the one that never holds your vault in the first place.",
        ],
      },
      {
        heading: "Why local-only custody changes the math",
        paragraphs: [
          "An offline password manager flips the security boundary. Instead of trusting a SaaS backend to stay unbreached forever, your logins live exclusively inside an encrypted database on your Android phone.",
        ],
        bullets: [
          "No vendor cloud database holding your logins, notes, or attached photos.",
          "No sync API for bots or compromised tokens to query remotely.",
          "No telemetry or analytics SDK shipping usage habits off your phone.",
          "Manual portability via a single encrypted .vault file that you move yourself.",
        ],
      },
      {
        heading: "How MuteVault enforces offline by construction",
        paragraphs: [
          "Many apps claim to work offline simply by caching data locally while still keeping cloud sync wired underneath. MuteVault takes a stricter path on Android: the app does not declare the INTERNET permission at all. Without that permission, the Android operating system blocks the app from opening network sockets.",
          "This website only gates the free APK download and offers an optional, separate place to store your recovery key with AES-256-GCM envelope encryption. Your vault itself never leaves your phone.",
        ],
      },
    ],
  },
  {
    slug: "what-no-internet-permission-actually-means-on-android",
    serial: "DISPATCH · 02",
    title: "What \"No INTERNET Permission\" Actually Guarantees on Android",
    description:
      "A look inside AndroidManifest.xml: why omitting android.permission.INTERNET is a verifiable technical guarantee, not marketing copy.",
    publishedAt: "2026-12-05",
    readingTime: "4 min read",
    category: "Android Security",
    keywords: [
      "no internet permission password manager",
      "AndroidManifest.xml INTERNET permission",
      "offline android password manager",
      "verifiable offline app android",
      "password manager no network access",
    ],
    sections: [
      {
        heading: "Offline mode vs. incapable of going online",
        paragraphs: [
          "Plenty of mobile apps advertise an offline mode. In practice, that usually means the app keeps working when Wi-Fi drops, then phones home the moment a signal returns. As long as the app holds Android's INTERNET permission, you have to take the developer's word on what it sends and when.",
          "Android enforces network access at the OS manifest level. Any app that wants to make an HTTP request, open a socket, send crash telemetry, or sync to a cloud server must declare android.permission.INTERNET inside its AndroidManifest.xml.",
        ],
      },
      {
        heading: "A claim anyone can verify on their own phone",
        paragraphs: [
          "When an Android APK omits the INTERNET permission completely, the operating system itself denies network socket creation at the kernel/sandbox boundary. Even an accidental third-party library cannot silently phone home.",
        ],
        bullets: [
          "You do not have to trust a privacy toggle inside Settings.",
          "Background sync, silent uploads, and ad trackers are structurally impossible.",
          "App info and APK manifest inspection tools confirm the missing permission directly.",
        ],
      },
      {
        heading: "Separate website account, untouched local vault",
        paragraphs: [
          "MuteVault keeps the boundary crisp: the website handles sign-in to download the APK and optionally holds an encrypted recovery key if you choose to paste one. The Android app has no login screen for a web account, never connects to the website, and cannot send your vault anywhere.",
        ],
      },
    ],
  },
  {
    slug: "offline-password-manager-without-cloud-sync-tradeoffs",
    serial: "DISPATCH · 03",
    title: "The Honest Tradeoffs of a Password Manager Without Cloud Sync",
    description:
      "No cloud means no remote breaches—and no email reset if you lose everything. Here is the candid breakdown of offline custody versus cloud sync.",
    publishedAt: "2026-12-06",
    readingTime: "5 min read",
    category: "Tradeoffs",
    keywords: [
      "password manager without cloud sync",
      "offline vs cloud password manager",
      "local password manager tradeoffs",
      "android password vault no sync",
      "self custody password manager",
    ],
    sections: [
      {
        heading: "What you gain when there is no vendor server",
        paragraphs: [
          "When you eliminate cloud sync, you eliminate the single biggest source of industry-wide password incidents: central server compromises, account takeovers on a vendor portal, and hidden sync telemetry.",
          "Your vault is also immune to sudden cloud outages, vendor shutdowns, subscription price hikes, or third-party AI training policies applied to hosted data.",
        ],
      },
      {
        heading: "What you take responsibility for",
        paragraphs: [
          "True local ownership comes with real responsibilities that MuteVault refuses to hide in fine print:",
        ],
        bullets: [
          "No automatic cross-device sync: moving to a new Android phone means exporting a .vault backup and copying it yourself.",
          "Restore replaces rather than merges: importing a .vault file overwrites the vault on the destination device.",
          "No email reset inside the app: if your master password, recovery key, and every .vault backup are all gone together, your passwords cannot be recovered.",
          "Focused v1 scope: Android only, with no autofill, no TOTP codes, and no shared vaults in this release.",
        ],
      },
      {
        heading: "How the optional web recovery key fits in",
        paragraphs: [
          "During setup, the app shows a recovery key once. If you want a second place to keep that key, you can paste it into your MuteVault website account, where it is envelope-encrypted with AES-256-GCM. It is still not zero-knowledge—after you sign in, the server can unwrap and show it—and it does not hold your logins. Pairing an offline paper copy of your recovery key with regular .vault exports gives you full resilience.",
        ],
      },
    ],
  },
  {
    slug: "how-to-store-passwords-offline-on-android-safely",
    serial: "DISPATCH · 04",
    title: "How to Store Passwords Offline on Android Without Losing Access",
    description:
      "Practical checklist for running an offline password manager on Android: master password selection, .vault backups, clipboard hygiene, and phone migrations.",
    publishedAt: "2026-12-06",
    readingTime: "4 min read",
    category: "Guides",
    keywords: [
      "how to store passwords offline on android",
      "offline password backup android",
      "encrypted vault backup",
      "android password manager guide",
      "password manager clipboard clear",
    ],
    sections: [
      {
        heading: "1. Pick a memorable master passphrase",
        paragraphs: [
          "Your master password unlocks the local vault on your phone. A long, memorable passphrase of four or five unrelated words is far easier to recall reliably than a short string of random symbols—and dramatically harder to crack.",
        ],
      },
      {
        heading: "2. Save the one-time recovery key immediately",
        paragraphs: [
          "MuteVault shows your recovery key once during initial setup. Write it down on paper and store it somewhere safe offline. If you want an extra fallback, you can also save an encrypted copy in your website account, while keeping the offline copy as your primary lifeline.",
        ],
      },
      {
        heading: "3. Export .vault backups on a steady rhythm",
        paragraphs: [
          "Phones get lost, dropped, or replaced. Whenever you add critical logins, export an encrypted .vault file from Settings and copy it to a trusted offline location—such as a USB drive, a home computer over cable, or a second device via Nearby Share.",
        ],
        bullets: [
          "Keep your auto-lock timeout tight so leaving the app locks the vault automatically.",
          "Rely on MuteVault's ~20-second clipboard auto-clear when copying passwords.",
          "Remember that restoring a .vault file on a new phone turns off fingerprint unlock until you re-enable it on that hardware.",
        ],
      },
    ],
  },
  {
    slug: "best-offline-password-manager-for-android-checklist",
    serial: "DISPATCH · 05",
    title: "How to Choose an Offline Password Manager for Android (5-Point Checklist)",
    description:
      "Comparing the best offline password managers for Android? Use this 5-point technical checklist—manifest permissions, local custody, backup format, recovery, and scope.",
    publishedAt: "2026-12-09",
    readingTime: "4 min read",
    category: "Buyer Guide",
    keywords: [
      "best offline password manager for android",
      "offline password manager checklist",
      "password manager no internet permission",
      "local password manager android",
      "compare offline password managers",
    ],
    sections: [
      {
        heading: "1. Check whether android.permission.INTERNET is absent",
        paragraphs: [
          "Many apps market an offline mode while still declaring the INTERNET permission in AndroidManifest.xml. A genuine offline password manager—such as MuteVault or offline KeePass builds—omits the permission altogether so the OS prevents network requests by default.",
        ],
      },
      {
        heading: "2. Confirm no in-app account is required",
        paragraphs: [
          "If an app forces you to register an email address inside the vault before creating passwords, it is tied to a backend identity. Your phone vault should unlock purely with a local master password (plus optional device-only biometrics).",
        ],
      },
      {
        heading: "3. Inspect the backup and phone-migration format",
        paragraphs: [
          "Because there is no cloud sync, moving to a new phone depends on local backups. Check how exports work before committing your logins:",
        ],
        bullets: [
          "MuteVault exports a single encrypted .vault file you copy via USB or Nearby Share.",
          "KeePassDX / KeePass2Android Offline rely on the portable .kdbx database format.",
          "Verify whether restoring overwrites or merges vaults—MuteVault intentionally replaces the vault on restore to avoid silent conflicts.",
        ],
      },
      {
        heading: "4. Check clipboard auto-clear and auto-lock timeouts",
        paragraphs: [
          "On Android, other apps can sometimes inspect recent clipboard contents depending on OS version. Prefer an offline vault that clears copied passwords automatically (MuteVault clears in roughly 20 seconds) and locks immediately when you switch away.",
        ],
      },
      {
        heading: "5. Match the feature scope to your actual workflow",
        paragraphs: [
          "If you want cross-platform desktop/iOS sync or OS-wide autofill, KeePassDX or a cloud manager fits better. If you want a dedicated, distraction-free Android vault with zero cloud exposure, local photos per login, and an optional AES-256-GCM website recovery-key copy, MuteVault is purpose-built for that role.",
        ],
      },
    ],
  },
] as const;

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
