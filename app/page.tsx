import Home from "./home";
import { faqs } from "@/lib/faq";
import { getSiteUrl } from "@/lib/env";
import { site as brand } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    types: {
      "text/plain": "/llms.txt",
    },
  },
  openGraph: {
    url: "/",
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
        operatingSystem: "Android",
        url: origin,
        description: brand.description,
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
        mainEntity: faqs.map((item) => ({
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
