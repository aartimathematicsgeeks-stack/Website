import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import SatGeniusLandingClient from "@/components/sat/SatGeniusLandingClient";
import { SITE_METADATA, SAT_GENIUS_CONFIG } from "@/lib/constants";

const PAGE_URL = `${SITE_METADATA.siteUrl}${SAT_GENIUS_CONFIG.landingPath}`;

export const metadata: Metadata = {
  title: `SAT Genius | Digital SAT Preparation Product Overview | ${SITE_METADATA.siteName}`,
  description:
    "Explore SAT Genius by Mathematics Geeks — your personal Digital SAT preparation companion featuring structured Math and Reading & Writing practice, Mistake Detective diagnostics, and full-length score tracking.",
  keywords: [
    "SAT Genius",
    "SAT Genius by Mathematics Geeks",
    "Digital SAT preparation",
    "SAT math practice",
    "SAT reading and writing practice",
    "SAT mock tests",
    "SAT score tracking",
  ],
  openGraph: {
    title: `SAT Genius — ${SAT_GENIUS_CONFIG.tagline}`,
    description:
      "Meet SAT Genius by Mathematics Geeks. Structured Digital SAT preparation with diagnostic error tracking, spaced retests, and 400-1600 score analytics.",
    url: PAGE_URL,
    siteName: SITE_METADATA.siteName,
    type: "website",
    images: [
      {
        url: `${SITE_METADATA.siteUrl}/logo.png`,
        width: 800,
        height: 600,
        alt: "SAT Genius by Mathematics Geeks",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `SAT Genius | ${SITE_METADATA.siteName}`,
    description:
      "Your Smarter Path to SAT Excellence. Explore Digital SAT prep by Mathematics Geeks.",
  },
  alternates: {
    canonical: PAGE_URL,
  },
};

export default function SatGeniusPage() {
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SAT_GENIUS_CONFIG.name,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    description:
      "Digital SAT preparation and learning platform by Mathematics Geeks offering structured Math and Reading & Writing practice, timed mock exams, mistake diagnosis, and score tracking.",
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

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: SITE_METADATA.siteName,
        item: SITE_METADATA.siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "SAT Genius",
        item: PAGE_URL,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Header />
      <main className="flex-grow">
        <SatGeniusLandingClient />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
