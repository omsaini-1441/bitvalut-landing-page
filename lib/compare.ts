export const compareRows = [
  [
    "Where logins live",
    "On your Android phone only",
    "On the vendor's cloud servers, synced to devices",
  ],
  [
    "Internet permission",
    "Not declared in AndroidManifest.xml",
    "Required for accounts and cloud sync",
  ],
  [
    "Account for the vault",
    "None. Website sign-in only gates the APK download",
    "Required to create and open the vault",
  ],
  [
    "Sync & cloud exposure",
    "No cloud sync. One local encrypted .vault file",
    "Automatic cloud sync across servers and devices",
  ],
  [
    "Moving to a new phone",
    "Export .vault, copy via USB or Nearby Share, restore (replaces vault)",
    "Sign in and pull vault down from vendor cloud",
  ],
  [
    "Forgotten master password",
    "One-time recovery key + local vault. No in-app email reset",
    "Usually account-based reset or vendor recovery flow",
  ],
  [
    "Autofill, iOS, sharing",
    "Not in v1 (Android-only local vault)",
    "Commonly bundled",
  ],
  [
    "Price & distribution",
    "Free Android APK (not on Play Store)",
    "Usually freemium with paid subscription tiers",
  ],
] as const;
