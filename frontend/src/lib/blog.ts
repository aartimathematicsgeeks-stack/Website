import { cache } from "react";
import { getBlogPostBySlug, getRelatedPosts } from "@/lib/db";

export interface BlogArticle {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  author: string;
  read_time: number;
  featured_image: string;
  meta_title?: string;
  meta_description?: string;
  created_at?: string;
  updated_at?: string;
}

// Articles that have an address but are not in the database.
export const STATIC_BLOG_POSTS: Record<string, BlogArticle> = {
  "cbse-class-10-maths-board-exam-preparation-strategy": {
    title: "CBSE Class 10 Mathematics Board Exam 2026: Complete Preparation Strategy",
    slug: "cbse-class-10-maths-board-exam-preparation-strategy",
    excerpt: "Comprehensive preparation strategy for CBSE Class 10 Mathematics Board Exam 2026. Important questions, chapter-wise breakdown, and marking schemes.",
    category: "Exam Preparation",
    tags: ["CBSE", "class 10", "board exams", "exam strategy"],
    author: "Aarti Agarwal",
    read_time: 12,
    featured_image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200&auto=format&fit=crop&q=80",
    content: `
# CBSE Class 10 Mathematics Board Exam 2026: Complete Preparation Strategy

The CBSE Class 10 Mathematics Board Exam is a crucial milestone that shapes your academic future. This comprehensive guide provides a proven strategy to score 95%+ based on the latest CBSE pattern and expert analysis.

## Understanding the CBSE Class 10 Maths Paper Pattern 2026

### Section-wise Breakdown:
- **Section A:** 20 MCQs × 1 mark = 20 marks
- **Section B:** 5 VSA questions × 2 marks = 10 marks
- **Section C:** 6 SA questions × 3 marks = 18 marks
- **Section D:** 4 LA questions × 5 marks = 20 marks
- **Section E:** 3 Case Studies × 4 marks = 12 marks

## High Weightage Chapters & Strategy

### 1. Trigonometry (10-12 marks)
- Memorize all identities perfectly.
- Practice identity proofs daily.
- Master word problems on heights and distances.

### 2. Coordinate Geometry (6-8 marks)
- Master the distance formula and section formula.
- Focus on application-based questions.

## Month-wise Preparation Strategy

- **November - December (Syllabus Completion):** Complete entire syllabus, make formula sheets, understand all concepts.
- **January - Early February (Practice Phase):** Solve 10 complete sample papers, identify weak areas.
- **Mid-February - Exam Day (Revision):** Revise entire syllabus twice, mock tests in exam conditions.
    `,
  },
  "10-mental-math-tricks-faster-calculations": {
    title: "10 Mental Math Tricks Every Student Should Know for Faster Calculations",
    slug: "10-mental-math-tricks-faster-calculations",
    excerpt: "Learn 10 powerful mental math tricks that will help you calculate faster and more accurately. Perfect for students preparing for competitive exams.",
    category: "Mental Math",
    tags: ["mental math", "calculation tricks", "study tips"],
    author: "Aarti Agarwal",
    read_time: 7,
    featured_image: "https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?w=1200&auto=format&fit=crop&q=80",
    content: `
# 10 Mental Math Tricks Every Student Should Know

Mental math is a superpower that can transform your performance in exams and daily life. Here are the top tricks every student should master:

## 1. Multiplying by 11
- For a 2-digit number (e.g. 43 × 11), add the two digits: 4 + 3 = 7.
- Place the sum in the middle: **473**.

## 2. Multiplying by 9, 99, 999
- To multiply a number by 99 (e.g. 47 × 99), subtract 1 from the number: 47 - 1 = 46.
- Subtract that result from 99: 99 - 46 = 53.
- Combined answer: **4653**.

## 3. Multiplying large numbers by 5
- Divide the number by 2, then multiply by 10 (add a zero at the end).
- Example: 248 × 5 → 248 / 2 = 124 → add zero: **1240**.
    `,
  },
};

/** One published article, or null. Cached so a request reads (and counts) it once. */
export const getArticle = cache(async (slug: string): Promise<BlogArticle | null> => {
  const post = await getBlogPostBySlug(slug);
  if (post) return post.status === "published" ? post : null;
  return Object.hasOwn(STATIC_BLOG_POSTS, slug) ? STATIC_BLOG_POSTS[slug] : null;
});

export async function getRelatedArticles(slug: string): Promise<BlogArticle[]> {
  return getRelatedPosts(slug);
}
