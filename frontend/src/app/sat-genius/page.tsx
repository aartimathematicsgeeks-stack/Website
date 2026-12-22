import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import SatGeniusLandingClient from "@/components/sat/SatGeniusLandingClient";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_METADATA, SAT_GENIUS_CONFIG } from "@/lib/constants";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

const PAGE_URL = `${SITE_METADATA.siteUrl}${SAT_GENIUS_CONFIG.landingPath}`;

export const metadata = pageMetadata({
  title: `SAT Genius | Digital SAT Preparation Product Overview | ${SITE_METADATA.siteName}`,
  shareTitle: `SAT Genius — ${SAT_GENIUS_CONFIG.tagline}`,
  description:
    "Explore SAT Genius by Mathematics Geek — your personal Digital SAT preparation companion featuring structured Math and Reading & Writing practice, Mistake Detective diagnostics, and full-length score tracking.",
  keywords: [
    "SAT Genius",
    "SAT Genius by Mathematics Geek",
    "Digital SAT preparation",
    "SAT math practice",
    "SAT reading and writing practice",
    "SAT mock tests",
    "SAT score tracking",
  ],
  path: SAT_GENIUS_CONFIG.landingPath,
});

export default function SatGeniusPage() {
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SAT_GENIUS_CONFIG.name,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    description:
      "Digital SAT preparation and learning platform by Mathematics Geek offering structured Math and Reading & Writing practice, timed mock exams, mistake diagnosis, and score tracking.",
    url: SAT_GENIUS_CONFIG.url,
    mainEntityOfPage: PAGE_URL,
    publisher: {
      "@type": "EducationalOrganization",
      name: SITE_METADATA.siteName,
      url: SITE_METADATA.siteUrl,
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      description: "Free Quick Assessment and starter Digital SAT preparation.",
    },
  };

  return (
    <>
      <JsonLd data={productSchema} />
      <JsonLd data={breadcrumbSchema([{ name: SAT_GENIUS_CONFIG.name, path: SAT_GENIUS_CONFIG.landingPath }])} />
      <Header />
      <main className="flex-grow">
        <SatGeniusLandingClient />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
