"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, User, Clock, ChevronRight } from "lucide-react";

export interface BlogListItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  tags: string[];
  author: string;
  read_time: number;
  featured_image: string;
  created_at: string;
}

export default function BlogList({ posts: allPosts }: { posts: BlogListItem[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const counts: Record<string, number> = {};
  allPosts.forEach((p) => {
    counts[p.category] = (counts[p.category] || 0) + 1;
  });
  const categories = Object.entries(counts).map(([name, count]) => ({ name, count }));
  const posts = selectedCategory
    ? allPosts.filter((p) => p.category === selectedCategory)
    : allPosts;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* Sidebar Filters */}
      <div className="lg:col-span-1 space-y-6">
        <div className="glass-cyan p-6 rounded-2xl border border-cyan/15">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-4 text-cyan">
            Categories
          </h2>
          <div className="space-y-2">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`w-full text-left px-3 py-2 rounded-lg text-xs md:text-sm transition-colors ${
                selectedCategory === null
                  ? "bg-cyan text-slate-950 font-semibold"
                  : "text-gray-400 hover:text-white hover:bg-slate-900"
              }`}
            >
              All Posts
            </button>
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs md:text-sm transition-colors ${
                  selectedCategory === cat.name
                    ? "bg-cyan text-slate-950 font-semibold"
                    : "text-gray-400 hover:text-white hover:bg-slate-900"
                }`}
              >
                <span>{cat.name}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                  selectedCategory === cat.name ? "bg-slate-900/20 text-slate-950" : "bg-slate-900 text-gray-400"
                }`}>
                  {cat.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Posts Grid */}
      <div className="lg:col-span-3">
        {posts.length === 0 ? (
          <div className="text-center py-24 text-gray-500 glass-cyan rounded-2xl border border-cyan/10">
            <p>No blog posts found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {posts.map((post) => (
              <article
                key={post.id}
                className="glass-cyan border border-cyan/10 rounded-2xl overflow-hidden flex flex-col justify-between shadow-lg transition-transform hover:-translate-y-1 hover:border-cyan/20"
              >
                {/* Featured Image */}
                <div className="relative h-48 w-full bg-slate-900">
                  <img
                    src={post.featured_image}
                    alt={post.title}
                    className="object-cover h-full w-full opacity-80"
                  />
                  <div className="absolute top-4 left-4 bg-cyan text-slate-950 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md">
                    {post.category}
                  </div>
                </div>

                {/* Content details */}
                <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-4 text-[11px] text-gray-500">
                      <span className="flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        {new Date(post.created_at).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                      <span className="flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {post.read_time} min read
                      </span>
                    </div>
                    
                    <h2 className="text-base sm:text-lg font-bold text-white line-clamp-2 hover:text-cyan transition-colors">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>

                    <p className="text-xs sm:text-sm text-gray-400 line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="border-t border-gray-800 pt-4 mt-4 flex items-center justify-between">
                    <span className="text-[11px] text-gray-500 flex items-center">
                      <User className="h-3 w-3 mr-1 text-gold" />
                      {post.author}
                    </span>
                    
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-xs font-semibold text-cyan hover:text-white flex items-center"
                    >
                      <span>Read Article</span>
                      <ChevronRight className="h-4 w-4 ml-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
