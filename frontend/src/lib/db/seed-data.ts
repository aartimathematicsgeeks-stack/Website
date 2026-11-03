import { DbTestimonial, DbBlogPost, DbGameTemplate } from "./types";

export const INITIAL_TESTIMONIALS: DbTestimonial[] = [
  {
    id: "testim-1",
    name: "Rohan Malhotra (Parent of Shrey)",
    student_class: "Class 10",
    board: "ICSE",
    rating: 5,
    testimonial: "Aarti Ma'am completely transformed Shrey's attitude towards math. He went from struggling to secure passing marks to scoring a brilliant 94% in his ICSE board exams. Her focus on conceptual clarity and speed tricks works like magic.",
    improvement: "52% to 94% score improvement",
    approved: true,
    created_at: new Date(Date.now() - 12 * 86400000).toISOString(),
  },
  {
    id: "testim-2",
    name: "Meera Sen (Parent of Ananya)",
    student_class: "Class 12",
    board: "CBSE",
    rating: 5,
    testimonial: "The G.R.A.F methodology is highly structured and effective. Ananya enjoyed the live sessions and learned Vedic math shortcuts that saved her a lot of time in her MCQ sections. Highly recommend Aarti Ma'am!",
    improvement: "68% to 96% score improvement",
    approved: true,
    created_at: new Date(Date.now() - 8 * 86400000).toISOString(),
  },
  {
    id: "testim-3",
    name: "Devanshu Saxena",
    student_class: "Class 10",
    board: "CBSE",
    rating: 5,
    testimonial: "I used to get very anxious during math exams and make silly calculation mistakes. The mental math shortcuts and weekly diagnostic tests helped me build speed and double-check my answers quickly. Scored 98/100!",
    improvement: "98/100 in board exam",
    approved: true,
    created_at: new Date(Date.now() - 5 * 86400000).toISOString(),
  },
];

export const INITIAL_GAME_TEMPLATES: DbGameTemplate[] = [
  {
    id: "template-mental-sprint",
    name: "Mental Math Sprint",
    type: "mental_math",
    description: "60-second rapid-fire arithmetic challenge. Train your reflexes with addition, subtraction, multiplication, and division.",
    config: {
      time_limit: 60,
      question_count: 10,
      difficulty_min: 1,
      difficulty_max: 3,
      topics: ["mental_math", "addition", "multiplication"],
    },
    topic: "mental_math",
    class_range: [6, 7, 8, 9, 10],
    created_by: "system",
    active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "template-vedic-challenge",
    name: "Vedic Math Challenge",
    type: "vedic_tricks",
    description: "Master ancient Indian speed math sutras. Practice squaring numbers ending in 5, base multiplication, and criss-cross methods.",
    config: {
      time_limit: 90,
      question_count: 8,
      difficulty_min: 2,
      difficulty_max: 4,
      topics: ["vedic_squares", "vedic_multiplication"],
    },
    topic: "vedic_math",
    class_range: [7, 8, 9, 10, 11, 12],
    created_by: "system",
    active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "template-speed-multiplication",
    name: "Speed Multiplication",
    type: "timed_quiz",
    description: "Boost your multiplication speed up to 5x. Essential training for competitive exams and board exam MCQs.",
    config: {
      time_limit: 60,
      question_count: 10,
      difficulty_min: 2,
      difficulty_max: 4,
      topics: ["multiplication"],
    },
    topic: "multiplication",
    class_range: [6, 7, 8, 9, 10],
    created_by: "system",
    active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "template-algebra-ace",
    name: "Algebra Ace",
    type: "timed_quiz",
    description: "Solve linear equations, simplify expressions, and master algebraic identities at lightning speed.",
    config: {
      time_limit: 120,
      question_count: 8,
      difficulty_min: 2,
      difficulty_max: 5,
      topics: ["algebra"],
    },
    topic: "algebra",
    class_range: [8, 9, 10, 11, 12],
    created_by: "system",
    active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "template-percentage-pro",
    name: "Percentage Pro",
    type: "timed_quiz",
    description: "Master quick percentage conversions, profit & loss shortcuts, and real-world calculation tricks.",
    config: {
      time_limit: 90,
      question_count: 10,
      difficulty_min: 2,
      difficulty_max: 4,
      topics: ["percentages"],
    },
    topic: "percentages",
    class_range: [7, 8, 9, 10],
    created_by: "system",
    active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "template-daily-challenge",
    name: "Daily Merit Challenge",
    type: "daily_challenge",
    description: "Daily curated set of mixed speed math puzzles to keep your brain razor sharp.",
    config: {
      time_limit: 120,
      question_count: 10,
      difficulty_min: 2,
      difficulty_max: 5,
      topics: ["mental_math", "vedic_squares", "algebra", "percentages"],
    },
    topic: "general",
    class_range: [6, 7, 8, 9, 10, 11, 12],
    created_by: "system",
    active: true,
    created_at: new Date().toISOString(),
  },
];

export const INITIAL_BLOG_POSTS: DbBlogPost[] = [
  {
    id: "blog-1",
    title: "Complete Guide to Vedic Mathematics: 15 Powerful Techniques for Lightning-Fast Calculations",
    slug: "vedic-mathematics-complete-guide-techniques",
    category: "Vedic Mathematics",
    tags: ["vedic math", "mental math", "calculation techniques", "exam preparation"],
    excerpt: "Master 15 powerful Vedic Mathematics techniques that enable you to solve complex problems 10x faster. Covers squaring, base multiplication, and criss-cross shortcuts.",
    read_time: 15,
    featured_image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=1200&q=80",
    status: "published",
    views: 342,
    meta_title: "Complete Vedic Mathematics Guide: 15 Techniques for Fast Calculations",
    meta_description: "Learn 15 powerful Vedic Math techniques for lightning-fast calculations. Comprehensive guide with examples and practice problems.",
    meta_keywords: ["vedic mathematics", "fast calculation", "mental math tricks", "vedic math techniques"],
    author: "Aarti Agarwal",
    created_at: new Date(Date.now() - 30 * 86400000).toISOString(),
    updated_at: new Date().toISOString(),
    content: `# Complete Guide to Vedic Mathematics: 15 Powerful Techniques for Lightning-Fast Calculations

Vedic Mathematics is an ancient system of mathematics originating from the Vedas. Rediscovered between 1911 and 1918 by Swami Bharati Krishna Tirtha, this computational system relies on 16 Sutras (formulae) and 13 Sub-sutras.

## Why Learn Vedic Mathematics?

In traditional curricula, arithmetic operations are taught as rigid, single-track algorithms. Vedic Mathematics treats numbers organically:
1. **Speed:** Calculate 5x to 10x faster than conventional methods.
2. **Mental Math:** Carry out multi-digit operations in your head.
3. **Cross-Checking:** Built-in verification techniques (like Beejank / Digital Roots).
4. **Confidence:** Eliminates calculation anxiety during board and entrance exams.

---

## Technique 1: Ekadhikena Purvena (Squaring Numbers Ending in 5)

Formula: \`n5² = [n × (n + 1)] | 25\`

### Example 1: 35²
1. Left part: Multiply the tens digit by its successor: \`3 × 4 = 12\`
2. Right part: Square of 5: \`25\`
3. Result: **1225**

### Example 2: 75²
1. Left part: \`7 × 8 = 56\`
2. Right part: \`25\`
3. Result: **5625**

---

## Technique 2: Nikhilam Navatashcaramam Dashatah (All from 9 and the Last from 10)

This sutra is unmatched for multiplying numbers close to a power of 10 (bases 10, 100, 1000).

### Example: 98 × 93 (Base 100)
- Deficiencies from 100:
  - 98 is \`-02\`
  - 93 is \`-07\`
- Cross subtract: \`98 - 7 = 91\` (or \`93 - 2 = 91\`)
- Multiply deficiencies: \`(-2) × (-7) = 14\`
- Answer: **9114**

---

## Technique 3: Urdhva Tiryagbhyam (Vertically and Crosswise)

The universal multiplication formula applicable to all numbers.

### Example: 23 × 12
1. Vertical (right): \`3 × 2 = 6\`
2. Crosswise: \`(2 × 2) + (3 × 1) = 4 + 3 = 7\`
3. Vertical (left): \`2 × 1 = 2\`
4. Answer: **276**

---

## Start Your Speed Math Journey

At **Mathematics Geeks**, students from Class 6 to 12 learn these methods step-by-step through our proprietary **G.R.A.F Framework** (Goal-setting, Rapid diagnostic, Adaptive mastery, Fast-track revision). Book a free diagnostic demo session today!`,
  },
  {
    id: "blog-2",
    title: "How to Score 95%+ in Class 10 Math Board Exams: Proven Strategy by Aarti Agarwal",
    slug: "how-to-score-95-percent-class-10-math-board-exam",
    category: "Exam Preparation",
    tags: ["CBSE", "ICSE", "class 10 math", "board exams", "study strategy"],
    excerpt: "A battle-tested 4-phase preparation blueprint that has helped over 500+ students secure 95%+ marks in CBSE and ICSE Class 10 Board Examinations.",
    read_time: 12,
    featured_image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200&q=80",
    status: "published",
    views: 489,
    meta_title: "Score 95%+ in Class 10 Math Board Exams: 4-Phase Blueprint",
    meta_description: "Proven preparation roadmap for Class 10 CBSE/ICSE Math board exams. Step-by-step study schedule and presentation tips.",
    meta_keywords: ["class 10 math", "board exam tips", "CBSE 10th math", "ICSE math tips"],
    author: "Aarti Agarwal",
    created_at: new Date(Date.now() - 20 * 86400000).toISOString(),
    updated_at: new Date().toISOString(),
    content: `# How to Score 95%+ in Class 10 Math Board Exams: Proven Strategy

Scoring 95% or higher in Class 10 Mathematics is not reserved for prodigies. With the right strategy, consistent practice, and error analysis, any dedicated student can achieve this benchmark.

## Phase 1: Conceptual Clarity & NCERT/Textbook Mastery (Months 1–3)
- Never memorize steps. Understand the mathematical rationale behind theorems.
- Solve every solved example in the textbook. In board exams, up to 30% of questions come straight from standard textbook examples.
- Create your own **Formula Summary Sheet** for each chapter.

## Phase 2: High-Yield Topic Prioritization (Month 4)
Focus heavily on chapters carrying maximum weightage:
1. **Algebra (20 Marks):** Quadratic equations, Arithmetic Progressions, Polynomials.
2. **Geometry (15 Marks):** Triangles and Circles theorems.
3. **Trigonometry (12 Marks):** Identities and Heights & Distances.
4. **Surface Areas & Volumes (10 Marks):** Watch unit conversions and calculation accuracy!

## Phase 3: Speed Calculation & Vedic Shortcuts (Month 5)
- Board exam papers are lengthy. Saving 15–20 minutes on calculation allows you to review your paper twice.
- Master fast squaring and division shortcuts.

## Phase 4: Full-Length Timed Mocks (Final Month)
- Simulate exam hall conditions with 3-hour mock papers.
- Presentation matters: Draw neat pencil figures, write clear steps, and box final answers with units.

Join Mathematics Geeks to get personalized one-on-one mentorship and weekly diagnostic tests!`,
  },
  {
    id: "blog-3",
    title: "Overcoming Math Anxiety: Psychological Hacks & Confidence Building for Students",
    slug: "overcoming-math-anxiety-confidence-building",
    category: "Mental Math",
    tags: ["math anxiety", "study habits", "mindset", "student success"],
    excerpt: "Practical psychological strategies to conquer math test anxiety, eliminate calculation dread, and build unshakable exam hall confidence.",
    read_time: 8,
    featured_image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1200&q=80",
    status: "published",
    views: 215,
    meta_title: "Overcoming Math Anxiety: Strategies for Students & Parents",
    meta_description: "How to overcome math anxiety and build confidence. Actionable advice from 15+ years of math coaching experience.",
    meta_keywords: ["math anxiety", "fear of math", "math confidence", "student exam stress"],
    author: "Aarti Agarwal",
    created_at: new Date(Date.now() - 10 * 86400000).toISOString(),
    updated_at: new Date().toISOString(),
    content: `# Overcoming Math Anxiety: Psychological Hacks for Confident Problem Solving

Math anxiety is a very real cognitive roadblock. When students face a daunting math problem, their working memory capacity temporarily drops due to stress hormones.

## 3 Core Reasons for Math Anxiety
1. **Fear of Negative Evaluation:** Worrying about looking foolish if an answer is wrong.
2. **Timed Pressure:** Speed tests without proper conceptual foundational training.
3. **The "Math Gene" Myth:** The mistaken belief that math ability is fixed rather than a learned skill.

## 4 Actionable Strategies to Overcome Fear
1. **Adopt a Growth Mindset:** Mistakes are data points showing where neurons are expanding.
2. **Break Down Complex Problems:** Read the problem 3 times. Write 'Given', 'To Find', and 'Formula' before solving.
3. **Daily Low-Stakes Practice:** 15 minutes of gamified speed math builds automaticity and demystifies numbers.
4. **Keep an Error Journal:** Record silly mistakes and classify them (conceptual vs calculation vs reading error).

At **Mathematics Geeks**, we foster an encouraging, judgment-free learning space where every student develops a love for numbers.`,
  },
];

