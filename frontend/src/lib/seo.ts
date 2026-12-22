import type { Metadata } from "next";
import { SITE_METADATA } from "@/lib/constants";

export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: `${SITE_METADATA.siteName}: math coaching for Classes 6-12`,
};

export function absoluteUrl(path = "/"): string {
  return path === "/" ? SITE_METADATA.siteUrl : `${SITE_METADATA.siteUrl}${path}`;
}

/**
 * Full metadata for one page. Next.js replaces `openGraph` and `twitter` as
 * whole objects instead of merging them with the root layout, and an inherited
 * canonical would point at the wrong page, so every page sets all of them here.
 */
export function pageMetadata({
  title,
  description,
  path,
  shareTitle = title,
  keywords,
  image,
  article,
}: {
  title: string;
  description: string;
  path: string;
  shareTitle?: string;
  keywords?: string[];
  image?: string;
  article?: { publishedTime?: string; modifiedTime?: string; authors: string[]; tags?: string[] };
}): Metadata {
  const images = image ? [{ url: image, alt: shareTitle }] : [OG_IMAGE];
  const shared = {
    title: shareTitle,
    description,
    url: absoluteUrl(path),
    siteName: SITE_METADATA.siteName,
    locale: "en_IN",
    images,
  };

  return {
    title,
    description,
    ...(keywords && { keywords }),
    alternates: { canonical: absoluteUrl(path) },
    openGraph: article
      ? { ...shared, type: "article", ...article }
      : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title: shareTitle, description, images },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
