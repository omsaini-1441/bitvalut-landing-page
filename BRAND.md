# MuteVault brand

The mark is the angular MV monogram used by the Android app. It appears in brand navy on light grounds and in white on navy.

The mixed-case **MuteVault** wordmark uses Barlow Bold on the site. The monogram also works on its own.

## Promise

Your passwords stay yours. The Android vault is not an account. Do not draw or write the product as cloud-synced, remotely readable, or automatically backed up.

## Color

| Token | Hex | Use | Do not use for |
| --- | --- | --- | --- |
| Paper ivory | `#F7F7F4` | Page ground, light emblem metal, icon background | Body text |
| Pure white | `#FFFFFF` | Type on navy, clean panels | Large empty fields that should feel like paper |
| Midnight navy | `#0B1B42` | Text, footer, trust bands, emblem plate | — |
| Brand navy | `#102340` | Monogram, wordmark, and icons | Body text |
| Deep navy | `#07142F` | Darkest fields | Body text on ivory |
| Vault cobalt | `#315DA8` | Links, buttons, emblem ring | Long paragraphs |
| Cobalt deep | `#274C88` | Button hover | — |
| Steel | `#7894BE` | Guilloché, hairline rings | Body text. It fails contrast on ivory |
| Machined silver | `#C4C8CC` | Rules, metallic highlights | Text |
| Graphite | `#303744` | Secondary text on ivory | — |
| Muted ink | `#5D6573` | Captions on ivory | Text smaller than 14px if contrast is tight |
| Alarm | `#8E2F24` | Delete and form errors only | Marketing, logos, focus rings |

Ivory on navy, navy on ivory, and white on cobalt all clear body-text contrast. Steel is linework only.

There is no dark-mode theme. Navy sections are the dark variant of the same tokens: ivory type, steel linework, cobalt actions.

## Type

- Headlines: Barlow, 700, tight leading.
- Wordmark: Barlow, 700, mixed case, tightly spaced.
- Navigation labels: Barlow Condensed, 700, uppercase, tracked where specified.
- Body: Barlow, 400–500.
- Serial numbers only: IBM Plex Mono. Do not set the interface in mono.

## Logo files

All vectors live in `public/brand/`.

| File | Variant |
| --- | --- |
| `mark.svg` | Brand navy monogram on transparent |
| `emblem.svg`, `emblem-compact.svg`, `icon.svg` | White monogram on a brand navy tile |
| `emblem-light.svg` | Navy monogram on an ivory tile |
| `emblem-mono-black.svg`, `emblem-mono-white.svg` | Black and white tile variants |
| `emblem-metallic.svg` | Navy monogram on silver |
| `logo-lockup.svg`, `logo-lockup-light.svg` | Navy and white MuteVault lockups |
| `seal.svg` | Engraved proof seal |
| `og.svg` | Source for the social image |

Use `BrandLink` for the home link and `BrandMark` for the standalone symbol. Both live in `components/brand-mark.tsx`.

The engraved seal may carry rings, waves, and the words BITVAULT, OFFLINE VAULT, and NO INTERNET. Do not put that seal in a favicon or a 16px icon.

## Icons

`public/favicon.svg`, `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `favicon-48x48.png`, `apple-touch-icon.png`, `android-chrome-192x192.png`, `android-chrome-512x512.png`, and `site.webmanifest`.

Browser and home-screen icons use the white monogram on brand navy.

This repository does not contain the Android app, so launcher XML is not generated here. The 192 and 512 images are the web icon family.

## Social

`public/og.png` and `app/opengraph-image.png` are 1200 by 630. They show the MV monogram, the MuteVault wordmark, and the tagline.

## Voice next to the mark

Say that the vault stays on the phone. Say that a website account, when it exists, only gates the download and can hold an encrypted recovery key. Do not call that storage zero-knowledge.
