export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  featuredOnHome?: boolean;
};

export const faqs: readonly FaqItem[] = [
  {
    id: "is-mutevault-offline",
    featuredOnHome: true,
    question: "Is MuteVault really an offline password manager?",
    answer:
      "Yes. The Android app does not declare the INTERNET permission in AndroidManifest.xml. It has no cloud sync API, no telemetry, and no vault account. Logins, notes, and attached photos stay in the encrypted database on your phone unless you manually export and copy a .vault backup file yourself.",
  },
  {
    id: "does-app-need-account",
    featuredOnHome: true,
    question: "Does the Android vault require an account or login?",
    answer:
      "No. The vault on your phone has no account. You create a master password locally on the device, with optional fingerprint unlock on that phone only. This website uses a separate account solely to gate the free APK download and, if you opt in, to store a copy of your recovery key.",
  },
  {
    id: "move-to-new-phone",
    featuredOnHome: true,
    question: "How do I move my passwords to a new Android phone?",
    answer:
      "Export an encrypted .vault backup file on your current phone, transfer that file yourself via USB cable, Nearby Share, or any folder you choose, and restore it on the new phone. Restoring replaces the vault on the destination phone rather than merging two vaults, and fingerprint unlock resets for the new hardware.",
  },
  {
    id: "free-and-play-store",
    featuredOnHome: true,
    question: "Is MuteVault free, and is it on the Google Play Store?",
    answer:
      "The APK is free. MuteVault is not listed on the Google Play Store, so Android will show its standard sideload notice during installation. Download the APK only after signing in on this website. If paid tiers are ever introduced later, pricing will be shown clearly on this website first.",
  },
  {
    id: "why-website-sign-in",
    question: "Why does the website ask me to sign in to download the APK?",
    answer:
      "Sign-in keeps the APK behind a verified access gate rather than an open public scraper link, records download history for your account, and gives you an optional place to store your recovery key. Your website account never receives your passwords, notes, photos, or .vault file.",
  },
  {
    id: "recovery-key-zero-knowledge",
    question: "Is the optional website recovery-key copy zero-knowledge?",
    answer:
      "No. If you choose to save your recovery key on this website, it is envelope-encrypted with AES-256-GCM: a random 256-bit data key encrypts the recovery key, and a server-held key-encryption key wraps that data key. Because the server holds the wrapping key, the server can decrypt and show the key to you after you sign in. Your vault logins are never part of that storage. Always keep an offline copy of your recovery key too.",
  },
  {
    id: "encryption-details",
    question: "What encryption does MuteVault use?",
    answer:
      "Your logins, notes, and attached photos are stored inside an encrypted database on the Android device. Because the Android app codebase lives separately from this website repository, this site does not guess or misstate the internal app cipher. The optional recovery-key escrow implemented on this website uses AES-256-GCM envelope encryption.",
  },
  {
    id: "forgot-master-password",
    question: "What happens if I forget my master password?",
    answer:
      "During first-time setup, MuteVault displays a recovery key once. Using that recovery key together with the vault on your phone, you can set a new master password. There is no email password reset inside the app. If your master password, recovery key, and every .vault backup are all lost together, the vault cannot be opened.",
  },
  {
    id: "autofill-ios-sharing",
    question: "Does MuteVault include autofill, TOTP, iOS, desktop, or sharing?",
    answer:
      "Not in v1. There is no browser or OS autofill, no folders or tags, no shared vaults, no breach monitoring, and no built-in TOTP one-time codes. There is no iOS, Windows, macOS, Linux, or web vault. MuteVault v1 is a focused, phone-local offline password manager for Android.",
  },
  {
    id: "what-can-be-stored",
    question: "What can I store inside the MuteVault Android app?",
    answer:
      "You can store logins (name, username, password, website, and notes), attach up to 4 optional photos per login inside the encrypted database, generate strong passwords, search entries instantly, copy credentials with ~20-second clipboard auto-clear, and configure an auto-lock timeout when leaving the app.",
  },
  {
    id: "ai-scraping-protection",
    question: "How does an offline vault protect against data leaks and AI scraping?",
    answer:
      "Cloud breaches, misconfigured sync APIs, credential-stuffing bots, and automated AI crawlers can only harvest data that sits on networked servers or crosses an internet socket. Because MuteVault declares no Android INTERNET permission and stores nothing in a vendor cloud, there is no remote vault database to breach, scrape, or leak.",
  },
] as const;

export const homeFaqs = faqs.filter((item) => item.featuredOnHome);
