"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  BarChart3,
  Brain,
  Target,
  Clock,
  Sparkles,
  BookOpen,
} from "lucide-react";
import SatGeniusLogo from "@/components/sat/SatGeniusLogo";
import { SAT_GENIUS_CONFIG } from "@/lib/constants";
import {
  trackSatGeniusImpression,
  trackSatGeniusCtaClick,
} from "@/lib/analytics";

const KEY_BENEFITS = [
  "Structured SAT preparation",
  "Mathematics and Reading & Writing practice",
  "Practice questions and assessments",
  "Performance tracking and progress monitoring",
  "Smarter preparation through data-driven learning",
];

export default function SatGeniusSpotlight() {
  const [activePreview, setActivePreview] = useState<"dashboard" | "diagnosis">(
    "dashboard"
  );
  const sectionRef = useRef<HTMLElement>(null);
  const impressionTracked = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || impressionTracked.current) return;

    if (typeof IntersectionObserver === "undefined") {
      impressionTracked.current = true;
      trackSatGeniusImpression("homepage_spotlight");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !impressionTracked.current) {
          impressionTracked.current = true;
          trackSatGeniusImpression("homepage_spotlight");
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="sat-genius"
      aria-labelledby="sat-genius-heading"
      className="py-20 lg:py-24 bg-[#FFFFFF] border-y border-slate-200/80 relative overflow-hidden"
    >
      {/* Subtle Ecosystem Accents */}
      <div className="absolute -top-24 right-[-8%] w-[32rem] h-[32rem] bg-[#0891b2]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-24 left-[-8%] w-[28rem] h-[28rem] bg-[#d97706]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Product Identity, Headline, Benefits & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f0fdfa] border border-[#0891b2]/20 text-[#0e7490] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5 text-[#d97706]" />
              <span>Flagship Digital Learning Platform</span>
            </div>

            <div>
              <SatGeniusLogo size="md" showTagline />
            </div>

            <h2
              id="sat-genius-heading"
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111827] leading-tight"
            >
              Meet SAT Genius – Your Personal SAT Preparation Companion.
            </h2>

            <p className="text-base sm:text-lg text-[#374151] leading-relaxed">
              Built by{" "}
              <span className="font-semibold text-[#0e7490]">
                Mathematics Geeks
              </span>
              , SAT Genius transforms Digital SAT prep into a focused, data-driven
              journey. Instead of blindly drilling random questions, students
              diagnose every mistake, master high-yield Math and Reading &amp;
              Writing skills, and track their 400–1600 score readiness.
            </p>

            {/* 5 Key Benefits */}
            <ul className="space-y-3 pt-1">
              {KEY_BENEFITS.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-3 text-sm sm:text-base text-[#374151] font-medium"
                >
                  <CheckCircle2 className="h-5 w-5 text-[#0891b2] shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            {/* Primary & Secondary CTAs -> sat.mathematicsgeek.com */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href={SAT_GENIUS_CONFIG.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackSatGeniusCtaClick(
                    "Explore SAT Genius",
                    "homepage_spotlight",
                    SAT_GENIUS_CONFIG.url
                  )
                }
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-2xl text-base font-bold text-[#FFFFFF] bg-gradient-to-r from-[#0e7490] to-[#0891b2] hover:from-[#0c637b] hover:to-[#0e7490] shadow-lg shadow-cyan/15 transition-all hover:-translate-y-0.5"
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
                    "homepage_spotlight",
                    SAT_GENIUS_CONFIG.url
                  )
                }
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-2xl text-base font-bold text-[#111827] bg-[#F9FAFB] border border-slate-300 hover:border-[#d97706] hover:bg-[#FFFBEB] transition-all hover:-translate-y-0.5"
              >
                <span>Start Preparing</span>
                <ArrowRight className="ml-2 h-5 w-5 text-[#d97706]" />
              </a>
            </div>

            <div className="pt-1">
              <Link
                href={SAT_GENIUS_CONFIG.landingPath}
                onClick={() =>
                  trackSatGeniusCtaClick(
                    "Learn more about SAT Genius",
                    "homepage_spotlight",
                    SAT_GENIUS_CONFIG.landingPath
                  )
                }
                className="inline-flex items-center text-sm font-semibold text-[#0e7490] hover:text-[#d97706] transition-colors group"
              >
                <span>See full SAT Genius features &amp; curriculum overview</span>
                <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Right Column: Interactive SAT Learning Experience Visual */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-slate-200 bg-[#F9FAFB] p-5 sm:p-7 shadow-xl relative overflow-hidden">
              {/* Top App Window Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#0891b2]" />
                  <span className="text-xs font-bold text-[#111827] tracking-wide">
                    sat.mathematicsgeek.com
                  </span>
                </div>

                {/* Preview Switcher */}
                <div className="inline-flex rounded-xl bg-[#FFFFFF] p-1 border border-slate-200">
                  <button
                    type="button"
                    onClick={() => setActivePreview("dashboard")}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      activePreview === "dashboard"
                        ? "bg-[#0e7490] text-[#FFFFFF]"
                        : "text-[#4b5563] hover:text-[#111827]"
                    }`}
                  >
                    Score &amp; Mastery
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivePreview("diagnosis")}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      activePreview === "diagnosis"
                        ? "bg-[#0e7490] text-[#FFFFFF]"
                        : "text-[#4b5563] hover:text-[#111827]"
                    }`}
                  >
                    Mistake Detective
                  </button>
                </div>
              </div>

              {activePreview === "dashboard" ? (
                <div className="space-y-5">
                  {/* Estimated SAT Score Banner */}
                  <div className="rounded-2xl bg-[#FFFFFF] border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#0e7490]">
                        Digital SAT Readiness
                      </span>
                      <div className="flex items-baseline gap-2.5 mt-1">
                        <span className="text-4xl font-extrabold text-[#111827]">
                          1380
                        </span>
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#059669] border border-emerald-200">
                          Target: 1450+
                        </span>
                      </div>
                      <p className="text-xs text-[#4b5563] mt-1">
                        Estimated score range (1330–1430) · Adaptive Mock Tracking
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 shrink-0">
                      <div className="rounded-xl bg-[#F0FDFA] border border-[#0891b2]/20 px-3.5 py-2.5 text-center">
                        <span className="block text-[11px] font-semibold text-[#4b5563]">
                          Math
                        </span>
                        <span className="text-lg font-extrabold text-[#0e7490]">
                          710
                        </span>
                      </div>
                      <div className="rounded-xl bg-[#FFFBEB] border border-[#d97706]/20 px-3.5 py-2.5 text-center">
                        <span className="block text-[11px] font-semibold text-[#4b5563]">
                          Reading &amp; Writing
                        </span>
                        <span className="text-lg font-extrabold text-[#b45309]">
                          670
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Domain Skill Bars */}
                  <div className="rounded-2xl bg-[#FFFFFF] border border-slate-200 p-5 space-y-3.5 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#111827] flex items-center gap-1.5">
                        <BarChart3 className="h-4 w-4 text-[#0891b2]" />
                        Domain Mastery Breakdown
                      </span>
                      <span className="text-[11px] font-semibold text-[#4b5563]">
                        30 Core SAT Skills
                      </span>
                    </div>

                    {[
                      { name: "Algebra & Linear Equations", pct: 88, color: "bg-[#0891b2]" },
                      { name: "Information & Ideas (R&W)", pct: 82, color: "bg-[#059669]" },
                      { name: "Craft & Structure (R&W)", pct: 74, color: "bg-[#d97706]" },
                      { name: "Advanced Math & Quadratics", pct: 61, color: "bg-[#0e7490]" },
                    ].map((domain) => (
                      <div key={domain.name} className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold text-[#374151]">
                          <span>{domain.name}</span>
                          <span>{domain.pct}%</span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${domain.color}`}
                            style={{ width: `${domain.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Quick Format Pills */}
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="rounded-xl bg-[#FFFFFF] border border-slate-200 p-3">
                      <BookOpen className="h-4 w-4 text-[#0891b2] mx-auto mb-1" />
                      <span className="block text-sm font-extrabold text-[#111827]">
                        98 Qs
                      </span>
                      <span className="text-[11px] text-[#4b5563]">
                        Full Digital SAT
                      </span>
                    </div>
                    <div className="rounded-xl bg-[#FFFFFF] border border-slate-200 p-3">
                      <Clock className="h-4 w-4 text-[#d97706] mx-auto mb-1" />
                      <span className="block text-sm font-extrabold text-[#111827]">
                        2h 14m
                      </span>
                      <span className="text-[11px] text-[#4b5563]">
                        4 Timed Modules
                      </span>
                    </div>
                    <div className="rounded-xl bg-[#FFFFFF] border border-slate-200 p-3">
                      <Target className="h-4 w-4 text-[#059669] mx-auto mb-1" />
                      <span className="block text-sm font-extrabold text-[#111827]">
                        400–1600
                      </span>
                      <span className="text-[11px] text-[#4b5563]">
                        Score Tracking
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Mistake Detective Sample Card */}
                  <div className="rounded-2xl bg-[#FFFFFF] border border-slate-200 p-5 shadow-sm space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#b45309] bg-[#FFFBEB] border border-[#d97706]/25 px-2.5 py-1 rounded-full">
                        <Brain className="h-3.5 w-3.5" />
                        Mistake Diagnosis: Calculation Slip
                      </span>
                      <span className="text-xs font-mono font-semibold text-[#4b5563]">
                        Math · Module 2
                      </span>
                    </div>

                    <p className="text-sm font-bold text-[#111827]">
                      Circle Equation: (x − 4)² + (y + 3)² = 25. What is the
                      radius r?
                    </p>

                    <div className="rounded-xl bg-red-50/70 border border-red-200 p-3 text-xs text-[#374151]">
                      <span className="font-bold text-[#dc2626] block mb-0.5">
                        Why points leaked:
                      </span>
                      You selected <span className="font-mono font-bold">25</span>{" "}
                      instead of <span className="font-mono font-bold">5</span>.
                      The right side of a standard circle equation is{" "}
                      <span className="font-mono font-bold">r²</span>, not{" "}
                      <span className="font-mono font-bold">r</span>.
                    </div>
                  </div>

                  {/* Spaced Review Lab Timeline */}
                  <div className="rounded-2xl bg-[#FFFFFF] border border-slate-200 p-5 shadow-sm space-y-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0e7490] block">
                      Review Lab · Retest Until It Sticks
                    </span>
                    <div className="grid grid-cols-3 gap-2.5">
                      {[
                        { day: "Today", task: "Similar question" },
                        { day: "Day 3", task: "Pattern retest" },
                        { day: "Day 7", task: "Original problem" },
                      ].map((step) => (
                        <div
                          key={step.day}
                          className="rounded-xl bg-[#F9FAFB] border border-slate-200 p-3 text-center"
                        >
                          <span className="block text-xs font-extrabold text-[#0e7490]">
                            {step.day}
                          </span>
                          <span className="text-[11px] text-[#4b5563] mt-0.5 block">
                            {step.task}
                          </span>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-[#4b5563]">
                      Every missed question is logged automatically and retested
                      so score plateaus disappear before test day.
                    </p>
                  </div>
                </div>
              )}

              <p className="text-[11px] text-[#4b5563] text-center mt-4">
                Sample interface preview · Live adaptive practice &amp;
                assessments on{" "}
                <a
                  href={SAT_GENIUS_CONFIG.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#0e7490] hover:underline"
                >
                  sat.mathematicsgeek.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
