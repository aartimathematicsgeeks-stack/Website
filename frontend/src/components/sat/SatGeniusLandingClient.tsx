"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Brain,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  GraduationCap,
  Layers,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import SatGeniusLogo from "@/components/sat/SatGeniusLogo";
import { SAT_GENIUS_CONFIG } from "@/lib/constants";
import {
  trackSatGeniusCtaClick,
  trackSatGeniusLandingVisit,
} from "@/lib/analytics";

const CORE_CAPABILITIES = [
  {
    icon: Layers,
    title: "Structured SAT Preparation",
    desc: "Follow a clear, step-by-step study sequence across 30 core Digital SAT skills rather than jumping blindly between random worksheets.",
    accent: "cyan",
  },
  {
    icon: BookOpen,
    title: "Math & Reading & Writing Practice",
    desc: "Targeted modules covering Algebra, Advanced Math, Problem-Solving & Data, Craft & Structure, Information & Ideas, and Standard English Conventions.",
    accent: "gold",
  },
  {
    icon: Clock,
    title: "Practice Questions & Assessments",
    desc: "Build test-day stamina with quick diagnostic assessments, timed drills, and 4-module adaptive-format full-length Digital SAT mocks (98 questions, 2h 14m).",
    accent: "cyan",
  },
  {
    icon: BarChart3,
    title: "Performance Tracking & Monitoring",
    desc: "Monitor 400–1600 estimated score ranges, Math and Reading & Writing sub-scores, and parent-visible mastery trends over time.",
    accent: "gold",
  },
  {
    icon: Brain,
    title: "Smarter Data-Driven Learning",
    desc: "Every wrong answer is diagnosed (missing concept, calculation slip, misread question, trap, or timing) and brought back via spaced Review Lab retests.",
    accent: "cyan",
  },
  {
    icon: ShieldCheck,
    title: "Parent & Mentor Alignment",
    desc: "Clean, ad-free learning environment where parents and Mathematics Geeks mentors can pinpoint exactly where points are leaking.",
    accent: "gold",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Diagnose Your Baseline",
    desc: "Start with a Quick Assessment to map your current 400–1600 readiness across Math and Reading & Writing.",
  },
  {
    step: "02",
    title: "Practice With Purpose",
    desc: "Work through focused skill lessons and timed practice modules built around the Digital SAT blueprint.",
  },
  {
    step: "03",
    title: "Fix Every Mistake",
    desc: "Mistake Detective labels why an error happened and automatically logs it for Day 1, Day 3, and Day 7 retests.",
  },
  {
    step: "04",
    title: "Peak on Test Day",
    desc: "Complete full-length timed mocks and enter your SAT exam with measurable accuracy and pacing confidence.",
  },
];

const SAT_FAQS = [
  {
    q: "How is SAT Genius connected to Mathematics Geeks?",
    a: "SAT Genius is the dedicated Digital SAT preparation product built by Mathematics Geeks. While Mathematics Geeks provides live 1-on-1 and small-group math coaching for Classes 6–12, SAT Genius powers structured, self-paced and mentor-guided Digital SAT practice at sat.mathematicsgeek.com.",
  },
  {
    q: "Does SAT Genius cover both Math and Reading & Writing?",
    a: "Yes. SAT Genius covers the full Digital SAT score scale (400–1600), including both Mathematics (Algebra, Advanced Math, Problem-Solving & Data, Geometry & Trigonometry) and Reading & Writing (Craft & Structure, Information & Ideas, Expression of Ideas, Standard English Conventions).",
  },
  {
    q: "Can students start preparing without a credit card?",
    a: "Yes. Students can launch SAT Genius at sat.mathematicsgeek.com, take the Quick Assessment, and start preparing free with no ads.",
  },
  {
    q: "Can students combine SAT Genius with live coaching from Aarti Ma'am?",
    a: "Absolutely. Many students pair the SAT Genius platform with live strategy and speed-math coaching sessions from Mathematics Geeks to accelerate their Math score.",
  },
];

export default function SatGeniusLandingClient() {
  const [showcaseTab, setShowcaseTab] = useState<
    "mistake" | "modules" | "progress"
  >("mistake");

  useEffect(() => {
    trackSatGeniusLandingVisit();
  }, []);

  return (
    <div className="bg-[#F9FAFB] min-h-screen">
      {/* 1. Product Hero Section */}
      <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-24 overflow-hidden bg-gradient-to-b from-[#FFFFFF] to-[#F9FAFB] border-b border-slate-200">
        <div className="absolute top-12 right-[-10%] w-[34rem] h-[34rem] bg-[#0891b2]/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-[-10%] w-[28rem] h-[28rem] bg-[#d97706]/5 rounded-full blur-[110px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-semibold text-[#4b5563] mb-8"
          >
            <Link href="/" className="hover:text-[#0e7490] transition-colors">
              Mathematics Geeks
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <Link
              href="/#courses"
              className="hover:text-[#0e7490] transition-colors"
            >
              Our Products
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <span className="text-[#0e7490]">SAT Genius</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <SatGeniusLogo size="lg" showTagline />

              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#111827] leading-tight">
                Your Smarter Path to{" "}
                <span className="bg-gradient-to-r from-[#0e7490] via-[#0891b2] to-[#d97706] bg-clip-text text-transparent">
                  SAT Excellence.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#374151] leading-relaxed max-w-2xl">
                SAT Genius is the flagship Digital SAT learning platform by{" "}
                <strong className="text-[#111827]">Mathematics Geeks</strong>.
                Built around diagnostic error tracking, spaced retesting, and
                structured Math and Reading &amp; Writing mastery, it helps
                students turn every wrong answer into permanent points.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <a
                  href={SAT_GENIUS_CONFIG.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackSatGeniusCtaClick(
                      "Explore SAT Genius",
                      "sat_genius_hero",
                      SAT_GENIUS_CONFIG.url
                    )
                  }
                  className="inline-flex items-center justify-center px-8 py-4 rounded-2xl text-base font-bold text-[#FFFFFF] bg-gradient-to-r from-[#0e7490] to-[#0891b2] hover:from-[#0c637b] hover:to-[#0e7490] shadow-xl shadow-cyan/15 transition-all hover:-translate-y-0.5"
                >
                  <span>Explore SAT Genius</span>
                  <ArrowUpRight className="ml-2 h-5 w-5" />
                </a>

                <a
                  href={SAT_GENIUS_CONFIG.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackSatGeniusCtaClick(
                      "Start Preparing",
                      "sat_genius_hero",
                      SAT_GENIUS_CONFIG.url
                    )
                  }
                  className="inline-flex items-center justify-center px-8 py-4 rounded-2xl text-base font-bold text-[#111827] bg-[#FFFFFF] border border-slate-300 hover:border-[#d97706] hover:bg-[#FFFBEB] shadow-sm transition-all hover:-translate-y-0.5"
                >
                  <span>Start Preparing</span>
                  <ArrowRight className="ml-2 h-5 w-5 text-[#d97706]" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-semibold text-[#4b5563]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#059669]" />
                  Free Quick Assessment
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#059669]" />
                  400–1600 Score Scale
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#059669]" />
                  Ad-Free &amp; Parent-Friendly
                </span>
              </div>
            </div>

            {/* Right Column: Snapshot Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-[#FFFFFF] border border-slate-200 p-6 sm:p-8 shadow-xl space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0e7490]">
                      Dedicated SAT Platform
                    </span>
                    <h2 className="text-lg font-extrabold text-[#111827]">
                      sat.mathematicsgeek.com
                    </h2>
                  </div>
                  <div className="h-10 w-10 rounded-xl bg-[#f0fdfa] border border-[#0891b2]/20 flex items-center justify-center">
                    <GraduationCap className="h-5 w-5 text-[#0e7490]" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { value: "98", label: "Questions per Mock" },
                    { value: "2h 14m", label: "Digital SAT Format" },
                    { value: "30", label: "Core Skills Covered" },
                    { value: "4", label: "Timed Modules" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl bg-[#F9FAFB] border border-slate-200 p-4"
                    >
                      <span className="block text-2xl font-extrabold text-[#111827]">
                        {stat.value}
                      </span>
                      <span className="text-xs font-medium text-[#4b5563]">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>

                <a
                  href={SAT_GENIUS_CONFIG.assessmentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackSatGeniusCtaClick(
                      "Take Quick Assessment",
                      "sat_genius_snapshot",
                      SAT_GENIUS_CONFIG.assessmentUrl
                    )
                  }
                  className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-sm font-bold text-[#0e7490] bg-[#f0fdfa] border border-[#0891b2]/25 hover:bg-[#0e7490] hover:text-[#FFFFFF] transition-colors"
                >
                  <span>Take the Free Quick Assessment</span>
                  <ArrowUpRight className="ml-2 h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Capabilities Section */}
      <section className="py-20 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f0fdfa] border border-[#0891b2]/20 text-[#0e7490] text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="h-3.5 w-3.5 text-[#d97706]" />
              <span>Why SAT Genius Works</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] mb-4">
              Built for Measurable SAT Score Gains
            </h2>
            <p className="text-base text-[#374151]">
              Most score plateaus come from repeating the same few mistake
              patterns. SAT Genius pinpoints, logs, and retests every gap until
              it disappears.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_CAPABILITIES.map((item) => {
              const Icon = item.icon;
              const isCyan = item.accent === "cyan";
              return (
                <div
                  key={item.title}
                  className="rounded-3xl bg-[#FFFFFF] border border-slate-200 p-7 shadow-sm hover:shadow-md hover:border-[#0891b2]/40 transition-all"
                >
                  <div
                    className={`h-12 w-12 rounded-2xl flex items-center justify-center mb-5 border ${
                      isCyan
                        ? "bg-[#f0fdfa] border-[#0891b2]/20 text-[#0e7490]"
                        : "bg-[#FFFBEB] border-[#d97706]/20 text-[#b45309]"
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[#111827] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#374151] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Interactive Platform Interface Showcase */}
      <section className="py-20 bg-[#FFFFFF] border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] mb-4">
              Inside the SAT Genius Experience
            </h2>
            <p className="text-base text-[#374151]">
              Explore how SAT Genius turns practice sessions into a structured,
              data-driven roadmap.
            </p>
          </div>

          {/* Tab Controls */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {[
              { id: "mistake" as const, label: "Mistake Detective & Review Lab" },
              { id: "modules" as const, label: "Math & R&W Practice Modules" },
              { id: "progress" as const, label: "Score & Progress Monitoring" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setShowcaseTab(tab.id)}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold border transition-all cursor-pointer ${
                  showcaseTab === tab.id
                    ? "bg-[#0e7490] text-[#FFFFFF] border-[#0e7490] shadow-md"
                    : "bg-[#F9FAFB] text-[#374151] border-slate-200 hover:border-[#0891b2]/40"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="rounded-3xl bg-[#F9FAFB] border border-slate-200 p-6 sm:p-10 shadow-lg">
            {showcaseTab === "mistake" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#b45309] bg-[#FFFBEB] border border-[#d97706]/25 px-3 py-1 rounded-full">
                    Automatic Error Diagnosis
                  </span>
                  <h3 className="text-2xl font-extrabold text-[#111827]">
                    Every wrong answer gets a clear fix — not just a red X.
                  </h3>
                  <p className="text-sm text-[#374151] leading-relaxed">
                    SAT Genius categorizes misses into missing concepts, wrong
                    methods, calculation slips, misread questions, trap answers,
                    or pacing pressure — then retests each mistake on Day 1, Day
                    3, and Day 7 until it sticks.
                  </p>
                </div>
                <div className="rounded-2xl bg-[#FFFFFF] border border-slate-200 p-6 space-y-4 shadow-sm">
                  <div className="flex items-center justify-between text-xs font-bold text-[#4b5563]">
                    <span>ERROR LOG · RECENT LEAKS</span>
                    <span className="text-[#dc2626]">90 pts recoverable</span>
                  </div>
                  {[
                    { area: "Advanced Math", pts: "-40 pts", tag: "Concept / Formula" },
                    { area: "Problem-Solving & Data", pts: "-30 pts", tag: "Misread Stem" },
                    { area: "Standard English Conventions", pts: "-20 pts", tag: "Trap Choice" },
                  ].map((row) => (
                    <div
                      key={row.area}
                      className="flex items-center justify-between p-3 rounded-xl bg-[#F9FAFB] border border-slate-200"
                    >
                      <div>
                        <span className="block text-sm font-bold text-[#111827]">
                          {row.area}
                        </span>
                        <span className="text-xs text-[#4b5563]">{row.tag}</span>
                      </div>
                      <span className="text-sm font-extrabold text-[#b45309]">
                        {row.pts}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {showcaseTab === "modules" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#0e7490] bg-[#f0fdfa] border border-[#0891b2]/25 px-3 py-1 rounded-full">
                    Complete Digital SAT Coverage
                  </span>
                  <h3 className="text-2xl font-extrabold text-[#111827]">
                    Balanced Math and Reading &amp; Writing skill mastery.
                  </h3>
                  <p className="text-sm text-[#374151] leading-relaxed">
                    Practice authentic Digital SAT question types across all 4
                    timed modules, paired with step-by-step explanations and
                    speed-calculation habits pioneered by Mathematics Geeks.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-[#FFFFFF] border border-slate-200 p-5 space-y-2">
                    <span className="text-xs font-bold uppercase text-[#0e7490]">
                      SAT Math (200–800)
                    </span>
                    <ul className="text-xs text-[#374151] space-y-1.5">
                      <li>• Algebra &amp; Linear Functions</li>
                      <li>• Advanced Math &amp; Quadratics</li>
                      <li>• Problem-Solving &amp; Data Analysis</li>
                      <li>• Geometry &amp; Trigonometry</li>
                    </ul>
                  </div>
                  <div className="rounded-2xl bg-[#FFFFFF] border border-slate-200 p-5 space-y-2">
                    <span className="text-xs font-bold uppercase text-[#b45309]">
                      Reading &amp; Writing (200–800)
                    </span>
                    <ul className="text-xs text-[#374151] space-y-1.5">
                      <li>• Information &amp; Ideas</li>
                      <li>• Craft &amp; Structure</li>
                      <li>• Expression of Ideas</li>
                      <li>• Standard English Conventions</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {showcaseTab === "progress" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#059669] bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                    Progress &amp; Score Analytics
                  </span>
                  <h3 className="text-2xl font-extrabold text-[#111827]">
                    Clear readiness milestones for students and parents.
                  </h3>
                  <p className="text-sm text-[#374151] leading-relaxed">
                    Track estimated score progression on the 400–1600 scale,
                    spot high-leverage next lessons, and verify readiness before
                    test day.
                  </p>
                </div>
                <div className="rounded-2xl bg-[#FFFFFF] border border-slate-200 p-6 space-y-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-[#111827] flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-[#059669]" />
                      Mock Score Trajectory
                    </span>
                    <span className="text-xs font-bold text-[#059669]">
                      +190 pts progress
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    {[
                      { label: "Diagnostic", score: "1190" },
                      { label: "Mock 2", score: "1300" },
                      { label: "Mock 3", score: "1380" },
                    ].map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl bg-[#F9FAFB] border border-slate-200 p-3"
                      >
                        <span className="block text-[11px] font-semibold text-[#4b5563]">
                          {m.label}
                        </span>
                        <span className="text-lg font-extrabold text-[#0e7490]">
                          {m.score}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. G.R.A.F. Learning Loop + Ecosystem Integration */}
      <section className="py-20 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] mb-3">
              How Your SAT Journey Works
            </h2>
            <p className="text-base text-[#374151]">
              Powered by the Mathematics Geeks{" "}
              <span className="font-semibold text-[#0e7490]">
                G.R.A.F. Methodology
              </span>{" "}
              — Goal-setting, Rapid diagnosis, Adaptive practice, and Fast
              review loops.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {WORKFLOW_STEPS.map((s) => (
              <div
                key={s.step}
                className="rounded-3xl bg-[#FFFFFF] border border-slate-200 p-6 shadow-sm"
              >
                <span className="inline-block text-xs font-extrabold text-[#0e7490] bg-[#f0fdfa] border border-[#0891b2]/20 px-2.5 py-1 rounded-lg mb-4">
                  STEP {s.step}
                </span>
                <h3 className="text-base font-bold text-[#111827] mb-2">
                  {s.title}
                </h3>
                <p className="text-sm text-[#374151] leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Ecosystem Card connecting Parent Brand & Product */}
          <div className="rounded-3xl bg-[#FFFFFF] border border-slate-200 p-8 sm:p-10 shadow-md flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#b45309]">
                <Compass className="h-4 w-4" />
                <span>Part of the Mathematics Geeks Ecosystem</span>
              </div>
              <h3 className="text-2xl font-extrabold text-[#111827]">
                Pair SAT Genius with Live 1-on-1 Math Mentorship
              </h3>
              <p className="text-sm sm:text-base text-[#374151]">
                Need personalized coaching on SAT Math or school board exams
                (CBSE, ICSE, IB, GCSE)? Combine{" "}
                <strong className="text-[#111827]">SAT Genius</strong> with
                Aarti Agarwal&apos;s live speed-math sessions.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full lg:w-auto">
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-sm font-bold text-[#111827] bg-[#F9FAFB] border border-slate-300 hover:border-[#0891b2] transition-colors"
              >
                Book Live Coaching Demo
              </Link>
              <a
                href={SAT_GENIUS_CONFIG.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackSatGeniusCtaClick(
                    "Start Preparing",
                    "sat_genius_ecosystem_card",
                    SAT_GENIUS_CONFIG.url
                  )
                }
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-sm font-bold text-[#FFFFFF] bg-[#0e7490] hover:bg-[#0c637b] transition-colors"
              >
                <span>Launch SAT Genius</span>
                <ArrowUpRight className="ml-1.5 h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQs */}
      <section className="py-20 bg-[#FFFFFF] border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-[#111827] text-center mb-10">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {SAT_FAQS.map((faq) => (
              <div
                key={faq.q}
                className="rounded-2xl bg-[#F9FAFB] border border-slate-200 p-6"
              >
                <h3 className="text-base font-bold text-[#111827] mb-2">
                  {faq.q}
                </h3>
                <p className="text-sm text-[#374151] leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>

          {/* Final Bottom CTA Banner */}
          <div className="mt-14 rounded-3xl bg-gradient-to-r from-[#0e7490] to-[#0891b2] p-8 sm:p-10 text-center text-[#FFFFFF] shadow-xl">
            <Target className="h-9 w-9 mx-auto mb-3 text-[#FEF3C7]" />
            <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">
              Ready to Turn SAT Mistakes Into Points?
            </h2>
            <p className="text-sm sm:text-base text-white/90 max-w-2xl mx-auto mb-7">
              Start with a free Quick Assessment on SAT Genius and get a
              structured, data-driven study plan built by Mathematics Geeks.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href={SAT_GENIUS_CONFIG.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackSatGeniusCtaClick(
                    "Explore SAT Genius",
                    "sat_genius_bottom_cta",
                    SAT_GENIUS_CONFIG.url
                  )
                }
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-2xl text-sm font-bold bg-[#FFFFFF] text-[#0e7490] hover:bg-slate-50 transition-all"
              >
                <span>Explore SAT Genius</span>
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </a>
              <a
                href={SAT_GENIUS_CONFIG.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackSatGeniusCtaClick(
                    "Start Preparing",
                    "sat_genius_bottom_cta",
                    SAT_GENIUS_CONFIG.url
                  )
                }
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-2xl text-sm font-bold bg-[#d97706] text-[#FFFFFF] hover:bg-[#b45309] transition-all"
              >
                <span>Start Preparing</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
