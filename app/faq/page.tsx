import { ContentPage } from "@/components/content-page";
import { FaqAccordion } from "@/components/faq-accordion";
import { faqs } from "@/lib/faq";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import type { Metadata } from "next";

const title = "Frequently Asked Questions (FAQ)";
const description =
  "Answers about MuteVault: offline Android password storage, no INTERNET permission, APK download, recovery keys, .vault backups, and v1 capabilities.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/faq",
  keywords: [
    "MuteVault FAQ",
    "offline password manager FAQ",
    "android password manager APK",
    "no internet permission password manager",
    "password manager recovery key",
  ],
});

export default function FaqPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "FAQ", path: "/faq" },
  ]);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ContentPage
        serial="DOSSIER · FREQUENTLY ASKED QUESTIONS"
        title="Questions about the offline vault."
        deck="Everything you need to know about how MuteVault works offline on Android, why the website account is separate, and what v1 includes."
        currentPath="/faq"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "FAQ" },
        ]}
        related={[
          {
            href: "/why-mutevault",
            label: "Why MuteVault",
            note: "Compare offline custody against cloud password managers.",
          },
          {
            href: "/security",
            label: "Security & encryption",
            note: "Details on Android permissions and AES-256-GCM key storage.",
          },
          {
            href: "/guides/backup-and-transfer",
            label: "Backup & transfer guide",
            note: "How to export and restore your .vault file.",
          },
        ]}
      >
        <section>
          <FaqAccordion items={faqs} />
        </section>
      </ContentPage>
    </>
  );
}
