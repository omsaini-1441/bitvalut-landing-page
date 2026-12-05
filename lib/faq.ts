export const faqs = [
  {
    question: "Is MuteVault really offline?",
    answer:
      "The Android app does not declare the INTERNET permission. It has no sync API and no account of its own. Logins, notes, and photos stay in the encrypted database on the phone unless you copy a backup file yourself.",
  },
  {
    question: "Does the Android app need an account?",
    answer:
      "No. The vault on the phone is not an account. You create a master password on the device. Fingerprint, if you turn it on, works only on that phone. This website’s sign-in is a separate account used to download the APK and, if you choose, to store a recovery key.",
  },
  {
    question: "Why does the website ask me to sign in?",
    answer:
      "The APK is behind a website account so the download is not a public link. You can sign in with Google or with an email address and password. That account records the download. It does not sign the Android app in, and it never receives the vault.",
  },
  {
    question: "Is a saved recovery key zero-knowledge?",
    answer:
      "No. If you paste the recovery key here, we store it with envelope encryption. The server holds the key that can unwrap it, and after you sign in the server can decrypt the recovery key and show it to you. Your logins are not part of that storage. Read the privacy policy before you paste a key.",
  },
  {
    question: "What encryption does MuteVault use?",
    answer:
      "The vault on the phone is encrypted. This website does not include the Android app, so it does not name the cipher used inside the on-device database. The optional recovery-key copy on this site is envelope-encrypted with AES-256-GCM: a random 256-bit data key encrypts the recovery key, and a server-held key wraps that data key, also with AES-256-GCM.",
  },
  {
    question: "How do I move MuteVault to a new phone?",
    answer:
      "Export an encrypted .vault file on the first phone. Copy that file yourself — USB, Nearby Share, or a folder you pick — and restore it on the next phone. Restore replaces the vault on that phone. It does not merge two vaults. Fingerprint is turned off after a restore because it belongs to the previous phone.",
  },
  {
    question: "What if I forget the master password?",
    answer:
      "The app shows a recovery key once during setup. With that key and the vault, you can set a new master password. There is no email reset inside the app. If the master password, the recovery key, and every backup are all gone, the vault cannot be opened. We cannot reconstruct a file we never received.",
  },
  {
    question: "Is MuteVault free, and is it on the Play Store?",
    answer:
      "The APK is free. MuteVault is not listed on the Play Store. Android may warn you because the file does not come from the store. Install it only from the download this site starts after you sign in. If a price is introduced later, it will be shown on this website before you are asked to pay.",
  },
  {
    question: "Does MuteVault include autofill, iOS, or sharing?",
    answer:
      "Not in this version. There is no autofill, no folders or tags, no shared vaults, no breach monitoring, and no one-time codes. There is no iOS, desktop, or web app. The product is an Android password manager whose vault stays on the phone.",
  },
] as const;
