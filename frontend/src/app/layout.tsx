import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { SITE_METADATA } from "@/lib/constants";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export const metadata: Metadata = {
  title: SITE_METADATA.title,
  description: SITE_METADATA.description,
  keywords: [
    "vedic mathematics",
    "mental math tricks",
    "math tricks for students",
    "CBSE math coaching",
    "ICSE math tutor",
    "IB math online",
    "GCSE mathematics",
    "private math tutor",
    "exam preparation math",
    "merit score expert",
    "SAT Genius",
    "Digital SAT preparation",
  ],
  authors: [{ name: SITE_METADATA.teacher }],
  openGraph: {
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    url: SITE_METADATA.siteUrl,
    siteName: SITE_METADATA.siteName,
    images: [
      {
        url: `${SITE_METADATA.siteUrl}/logo.png`,
        width: 800,
        height: 600,
        alt: SITE_METADATA.siteName,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    images: [`${SITE_METADATA.siteUrl}/logo.png`],
  },
  alternates: {
    canonical: SITE_METADATA.siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full scroll-smooth"
    >
      <body className="min-h-full flex flex-col bg-slate-950 text-gray-100 antialiased selection:bg-cyan/35 selection:text-white">
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}');
              `}
            </Script>
          </>
        )}
        {children}
      </body>
    </html>
  );
}
