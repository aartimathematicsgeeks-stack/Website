import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import ContactForm from "@/components/home/ContactForm";
import JsonLd from "@/components/seo/JsonLd";
import { getArticle, getRelatedArticles } from "@/lib/blog";
import { SITE_METADATA } from "@/lib/constants";
import { absoluteUrl, breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { Calendar, User, Clock, ArrowLeft, ChevronRight } from "lucide-react";

// Rendered per request so edits in the admin dashboard show immediately.
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

// PostgreSQL returns Date objects; the built-in posts use ISO strings.
const toIso = (date?: string) => (date ? new Date(date).toISOString() : undefined);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getArticle(slug);
  if (!post) notFound();

  return pageMetadata({
    title: post.meta_title || post.title,
    shareTitle: post.title,
    description: post.meta_description || post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.featured_image || undefined,
    article: {
      publishedTime: toIso(post.created_at),
      modifiedTime: toIso(post.updated_at),
      authors: [post.author],
      tags: post.tags,
    },
  });
}

// Simple markdown-to-HTML parser to avoid package bloat
function parseMarkdown(md: string): string {
  if (!md) return "";
  
  return md
    // The page already shows the title as its only h1, so drop the one that opens the article
    .replace(/^\s*# .*\n/, "")
    .replace(/^# (.*$)/gim, '<h2 class="text-2xl sm:text-4xl font-extrabold text-white mt-8 mb-4">$1</h2>')
    .replace(/^## (.*$)/gim, '<h2 class="text-xl sm:text-2xl font-bold text-white mt-6 mb-3 border-b border-gray-800 pb-2">$1</h2>')
    .replace(/^### (.*$)/gim, '<h3 class="text-lg sm:text-xl font-bold text-white mt-5 mb-2">$1</h3>')
    .replace(/^\* (.*$)/gim, '<li class="text-xs sm:text-sm text-gray-400 list-disc ml-6 py-1">$1</li>')
    .replace(/^- (.*$)/gim, '<li class="text-xs sm:text-sm text-gray-400 list-disc ml-6 py-1">$1</li>')
    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
    .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')
    .replace(/`(.*?)`/g, '<code class="bg-slate-900 border border-cyan/15 text-cyan px-1.5 py-0.5 rounded text-xs font-mono">$1</code>')
    .split("\n\n")
    .map((p) => {
      if (p.trim().startsWith("<h") || p.trim().startsWith("<li")) return p;
      return `<p class="text-xs sm:text-sm text-gray-400 leading-relaxed mb-4">${p.trim()}</p>`;
    })
    .join("");
}

export default async function BlogPostDetail({ params }: Props) {
  const { slug } = await params;
  const post = await getArticle(slug);
  if (!post) notFound();

  const related = await getRelatedArticles(slug);
  const path = `/blog/${post.slug}`;
  const published = toIso(post.created_at);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.meta_description || post.excerpt,
    image: post.featured_image || absoluteUrl("/og-image.png"),
    datePublished: published,
    dateModified: toIso(post.updated_at),
    author: { "@type": "Person", name: post.author, url: absoluteUrl("/#about") },
    publisher: { "@type": "Organization", name: SITE_METADATA.siteName, logo: absoluteUrl("/logo.png") },
    mainEntityOfPage: absoluteUrl(path),
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema([{ name: "Blog", path: "/blog" }, { name: post.title, path }])} />
      <Header />

      <main className="flex-grow pt-32 pb-24 bg-slate-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back button */}
          <Link
            href="/blog"
            className="inline-flex items-center space-x-2 text-xs font-semibold text-cyan hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Blog Listing</span>
          </Link>

          {/* Article Header */}
          <header className="space-y-4 mb-8">
            <span className="bg-cyan text-slate-950 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md">
              {post.category}
            </span>
            <h1 className="text-2xl sm:text-5xl font-extrabold text-white leading-tight">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 pt-2 border-b border-gray-800 pb-6">
              {published && (
                <span className="flex items-center">
                  <Calendar className="h-4 w-4 mr-1 text-cyan" />
                  <time dateTime={published}>
                    {new Date(published).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </time>
                </span>
              )}
              <span className="flex items-center">
                <Clock className="h-4 w-4 mr-1 text-cyan" />
                {post.read_time} min read
              </span>
              <span className="flex items-center">
                <User className="h-4 w-4 mr-1 text-gold" />
                By {post.author} (Merit Score Expert)
              </span>
            </div>
          </header>

          {/* Featured Image */}
          <div className="relative h-64 sm:h-96 w-full rounded-2xl overflow-hidden mb-12 bg-slate-900 border border-cyan/10">
            <img
              src={post.featured_image}
              alt={post.title}
              className="object-cover h-full w-full opacity-80"
            />
          </div>

          {/* Article Content */}
          <article 
            className="prose prose-invert max-w-none mb-16"
            dangerouslySetInnerHTML={{ __html: parseMarkdown(post.content) }}
          />

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 border-t border-gray-800 pt-6 mb-16">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-slate-900 text-gray-400 text-xs px-3 py-1 rounded-lg border border-gray-800"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Related Articles */}
          {related.length > 0 && (
            <div className="border-t border-gray-800 pt-12 mb-16">
              <h3 className="text-lg font-bold text-white mb-6">Related Articles</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {related.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/blog/${p.slug}`}
                    className="glass-cyan border border-cyan/10 p-5 rounded-2xl flex items-center justify-between hover:border-cyan/30 transition-colors group"
                  >
                    <div>
                      <span className="text-[10px] text-cyan font-bold uppercase tracking-wider block mb-1">
                        {p.category}
                      </span>
                      <h4 className="text-sm font-bold text-white group-hover:text-cyan transition-colors line-clamp-1">
                        {p.title}
                      </h4>
                    </div>
                    <ChevronRight className="h-5 w-5 text-gray-500 group-hover:text-white shrink-0 ml-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Bottom Lead Capture Form */}
          <div className="border-t border-gray-800 pt-16">
            <div className="text-center mb-8">
              <h3 className="text-xl font-bold text-white mb-2">Want to Score 95%+ in Math?</h3>
              <p className="text-xs text-gray-400">
                Book a personalized session with Aarti Agarwal to diagnostic check your learning gaps.
              </p>
            </div>
            <ContactForm />
          </div>

        </div>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
