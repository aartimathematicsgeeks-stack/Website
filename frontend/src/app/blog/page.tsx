import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import BlogList from "@/components/blog/BlogList";
import JsonLd from "@/components/seo/JsonLd";
import { getBlogPosts } from "@/lib/db";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { BookOpen } from "lucide-react";

// Rendered per request so new posts from the admin dashboard show immediately.
export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "Math Blog: Vedic Math, Exam Tips & Study Strategies | Mathematics Geek",
  description:
    "Vedic math techniques, mental math tricks and board exam strategies for Classes 6-12, written by math coach Aarti Agarwal.",
  path: "/blog",
});

export default async function BlogListing() {
  const posts = (await getBlogPosts()).map((post) => ({
    id: post.id,
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    category: post.category,
    tags: post.tags,
    author: post.author,
    read_time: post.read_time,
    featured_image: post.featured_image,
    created_at: new Date(post.created_at).toISOString(),
  }));

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Blog", path: "/blog" }])} />
      <Header />

      <main className="flex-grow pt-32 pb-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header section */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-cyan/10 border border-cyan/20 text-cyan text-xs font-semibold uppercase tracking-wider mb-3">
              <BookOpen className="h-3.5 w-3.5" />
              <span>Learning Hub</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4">
              Math Tips, Tricks & Strategies
            </h1>
            <p className="text-gray-400 text-sm md:text-base">
              Boost your speed and master complex formulas with insights from Aarti Agarwal Ma'am.
            </p>
          </div>

          <BlogList posts={posts} />
        </div>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
