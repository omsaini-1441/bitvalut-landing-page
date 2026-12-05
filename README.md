# MuteVault

Landing site and website account for **MuteVault**, a free offline password manager for Android by Bonfire (`com.bonfire.vault`).

The Android app has no internet permission and no cloud sync. This website is separate: it gates the APK download and can store an optional recovery key. That stored key is envelope-encrypted with AES-256-GCM and is not zero-knowledge. The site does not receive vault contents.

Tagline: **Your passwords, on silent.**
Supporting line: **No signal. No cloud. No leaks.**

The site layout, type, and palette are unchanged (ivory, navy, cobalt). The muted-lock mark is drawn in those colours, not the mint concept art.

Public site: https://mutevault.vercel.app

## Site URL

Canonical URLs, `og:url`, the sitemap, robots, JSON-LD, and `llms.txt` all use `getSiteUrl()` in `lib/env.ts`.

1. `NEXT_PUBLIC_SITE_URL` when it is a public origin
2. Otherwise `https://$VERCEL_PROJECT_PRODUCTION_URL`
3. Otherwise `https://mutevault.vercel.app`

Set `NEXT_PUBLIC_SITE_URL=https://mutevault.app` when that domain is live. Localhost values are ignored.

## Develop

```bash
cp .env.example .env
npm install
npm run dev
```

`npm run build` produces the production build. `npm run check:recovery` checks recovery-key encryption.

## Identifiers left unchanged

These stay so existing accounts and recovery keys keep working:

- Cookie `bv-next` (in-flight sign-in redirect)
- Supabase table and column names, including `recovery_keys`
- Environment variable names (`RECOVERY_KEY_KEK`, `APK_DOWNLOAD_URL`, `NEXT_PUBLIC_SUPABASE_*`)
- Android package `com.bonfire.vault`
- npm package name `bitvault-landing-page`
- GitHub repository path `omsaini-1441/bitvalut-landing-page` (the real repo and APK host)

The downloaded recovery-key filename is `mutevault-recovery-key.txt`. Older files named `bitvault-recovery-key.txt` still import, because the parser reads the file contents, not the name.

## TODO

- Add real Android app screenshots when image files exist in this repo. Do not use mock screenshots.
- The on-device vault cipher is not documented in this repository, so the site does not name it.
- When `mutevault.app` is live, set `NEXT_PUBLIC_SITE_URL`.
