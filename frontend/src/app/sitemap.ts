import { MetadataRoute } from "next";
import { CLASSES, TOPICS, SAT_GENIUS_CONFIG } from "@/lib/constants";
import { getBlogPosts } from "@/lib/db";
import { absoluteUrl } from "@/lib/seo";

// Built per request so new blog posts appear without a redeploy.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getBlogPosts();

  // lastModified is set only where the real date is known. Search engines
  // ignore it for the whole site when it changes without the page changing.
  return [
    ...["/", SAT_GENIUS_CONFIG.landingPath, "/blog", "/games"].map((path) => ({ url: absoluteUrl(path) })),
    ...posts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: new Date(post.updated_at),
    })),
    ...CLASSES.map((cls) => ({ url: absoluteUrl(`/vedic-math/${cls.id}`) })),
    ...CLASSES.map((cls) => ({ url: absoluteUrl(`/math-tricks/${cls.id}`) })),
    ...TOPICS.map((topic) => ({ url: absoluteUrl(`/topics/${topic.id}`) })),
  ];
}
