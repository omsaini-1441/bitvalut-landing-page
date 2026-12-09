import Home from "./home";
import { getSiteUrl } from "@/lib/env";
import { homeFaqs } from "@/lib/faq";
import { buildPageMetadata } from "@/lib/seo";
import { site as brand } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: brand.title,
    description: brand.description,
    path: "/",
    keywords: [
      "offline password manager",
      "offline password manager android",
      "password manager",
      "no internet password manager",
      "local password manager",
      "password manager without cloud",
      "android password vault",
      "MuteVault",
    ],
  }),
  alternates: {
    canonical: "/",
    types: {
      "text/plain": "/llms.txt",
    },
  },
};

export default function Page() {
  const origin = getSiteUrl().replace(/\/$/, "");
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${origin}/#organization`,
        name: brand.operator,
        url: origin,
        logo: `${origin}/android-chrome-512x512.png`,
        brand: {
          "@type": "Brand",
          name: brand.product,
        },
      },
      {
        "@type": "WebSite",
        name: brand.product,
        url: origin,
        description: brand.description,
        publisher: { "@id": `${origin}/#organization` },
      },
      {
        "@type": "SoftwareApplication",
        name: brand.product,
        applicationCategory: "SecurityApplication",
        applicationSubCategory: "Offline Password Manager",
        operatingSystem: "Android",
        softwareVersion: "1.0",
        url: origin,
        installUrl: `${origin}/login`,
        image: `${origin}/og.png`,
        isAccessibleForFree: true,
        description: brand.description,
        keywords:
          "offline password manager, android password manager, local password vault, no internet permission, encrypted .vault backup",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        publisher: { "@id": `${origin}/#organization` },
        featureList: [
          "No Android INTERNET permission",
          "Vault stored only on the phone",
          "Encrypted .vault file for moving phones",
          "Recovery key created by the app, with an optional AES-256-GCM copy on the website account",
          "Free APK, not listed on the Play Store",
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: homeFaqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Home />
    </>
  );
}
