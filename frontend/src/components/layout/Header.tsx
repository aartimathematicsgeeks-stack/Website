"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  ChevronRight,
  ChevronDown,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import { SAT_GENIUS_CONFIG } from "@/lib/constants";
import { getGamificationProfile, GamificationProfile } from "@/lib/gamification";
import { trackSatGeniusCtaClick } from "@/lib/analytics";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"resources" | "products" | null>(null);
  const [profile, setProfile] = useState<GamificationProfile | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);

    const loadProfile = () => {
      setProfile(getGamificationProfile());
    };
    loadProfile();
    window.addEventListener("gamificationUpdate", loadProfile);

    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("gamificationUpdate", loadProfile);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const resourceLinks = [
    { name: "Blog & Study Guides", href: "/blog", desc: "Vedic math & board exam articles" },
    { name: "Math Games Hub", href: "/games", desc: "Timed mental math challenges" },
    { name: "Vedic Math by Class", href: "/vedic-math/class-10", desc: "Classes 6–12 speed tricks" },
    { name: "Math Topic Clusters", href: "/topics/algebra", desc: "Algebra, geometry & more" },
    { name: "Student Profile", href: "/profile", desc: "Track badges & XP progress" },
  ];

  const productLinks = [
    {
      name: "SAT Genius Overview",
      href: SAT_GENIUS_CONFIG.landingPath,
      desc: "Flagship Digital SAT prep companion",
      external: false,
      badge: "NEW",
    },
    {
      name: "Launch SAT Genius Platform",
      href: SAT_GENIUS_CONFIG.url,
      desc: "Open sat.mathematicsgeek.com",
      external: true,
      badge: null,
    },
    {
      name: "Live Coaching (Classes 6–12)",
      href: "/#courses",
      desc: "CBSE, ICSE, IB, GCSE & Oxford",
      external: false,
      badge: null,
    },
    {
      name: "Speed Math Games",
      href: "/games",
      desc: "Interactive gamified practice",
      external: false,
      badge: null,
    },
  ];

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "glass-cyan shadow-lg py-3"
          : "bg-[#F9FAFB]/85 backdrop-blur-md border-b border-slate-200/50 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2.5 group shrink-0">
            <div className="relative flex items-center justify-center bg-[#ffffff] p-1 rounded-full shadow-sm border border-cyan/10">
              <img
                src="/logo.png"
                alt="Mathematics Geeks Logo"
                className="h-9 w-9 sm:h-10 sm:w-10 object-contain transition-transform group-hover:scale-105"
              />
            </div>
            <div>
              <span className="font-bold text-base sm:text-lg tracking-tight bg-gradient-to-r from-[#0f172a] via-[#0891b2] to-[#d97706] bg-clip-text text-transparent whitespace-nowrap">
                Mathematics Geeks
              </span>
              <span className="block text-[10px] text-gold font-semibold uppercase tracking-widest whitespace-nowrap">
                Merit Score Expert
              </span>
            </div>
          </Link>

          {/* Desktop Navigation: Home | About | Learning Resources | Our Products | SAT Genius | Contact */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center space-x-4 xl:space-x-6"
          >
            <Link
              href="/#"
              className="text-sm font-medium text-[#374151] hover:text-[#0e7490] transition-colors whitespace-nowrap py-2"
            >
              Home
            </Link>

            <Link
              href="/#about"
              className="text-sm font-medium text-[#374151] hover:text-[#0e7490] transition-colors whitespace-nowrap py-2"
            >
              About
            </Link>

            {/* Learning Resources Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("resources")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={openDropdown === "resources"}
                onClick={() =>
                  setOpenDropdown(openDropdown === "resources" ? null : "resources")
                }
                className="inline-flex items-center gap-1 text-sm font-medium text-[#374151] hover:text-[#0e7490] transition-colors whitespace-nowrap py-2 cursor-pointer"
              >
                <span>Learning Resources</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    openDropdown === "resources" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openDropdown === "resources" && (
                <div className="absolute left-0 top-full pt-2 w-64 z-50">
                  <div className="rounded-2xl bg-[#FFFFFF] border border-slate-200 shadow-xl p-2 space-y-1">
                    {resourceLinks.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setOpenDropdown(null)}
                        className="block rounded-xl px-3.5 py-2.5 hover:bg-[#F9FAFB] transition-colors"
                      >
                        <span className="block text-sm font-semibold text-[#111827]">
                          {item.name}
                        </span>
                        <span className="block text-xs text-[#4b5563]">
                          {item.desc}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Our Products Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("products")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={openDropdown === "products"}
                onClick={() =>
                  setOpenDropdown(openDropdown === "products" ? null : "products")
                }
                className="inline-flex items-center gap-1 text-sm font-medium text-[#374151] hover:text-[#0e7490] transition-colors whitespace-nowrap py-2 cursor-pointer"
              >
                <span>Our Products</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    openDropdown === "products" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openDropdown === "products" && (
                <div className="absolute left-0 top-full pt-2 w-72 z-50">
                  <div className="rounded-2xl bg-[#FFFFFF] border border-slate-200 shadow-xl p-2 space-y-1">
                    {productLinks.map((item) =>
                      item.external ? (
                        <a
                          key={item.name}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => {
                            trackSatGeniusCtaClick(
                              item.name,
                              "header_products_dropdown",
                              item.href
                            );
                            setOpenDropdown(null);
                          }}
                          className="flex items-start justify-between rounded-xl px-3.5 py-2.5 hover:bg-[#F0FDFA] transition-colors"
                        >
                          <div>
                            <span className="block text-sm font-semibold text-[#0e7490]">
                              {item.name}
                            </span>
                            <span className="block text-xs text-[#4b5563]">
                              {item.desc}
                            </span>
                          </div>
                          <ArrowUpRight className="h-4 w-4 text-[#0e7490] shrink-0 mt-0.5" />
                        </a>
                      ) : (
                        <Link
                          key={item.name}
                          href={item.href}
                          onClick={() => {
                            if (item.href === SAT_GENIUS_CONFIG.landingPath) {
                              trackSatGeniusCtaClick(
                                item.name,
                                "header_products_dropdown",
                                item.href
                              );
                            }
                            setOpenDropdown(null);
                          }}
                          className="flex items-start justify-between rounded-xl px-3.5 py-2.5 hover:bg-[#F9FAFB] transition-colors"
                        >
                          <div>
                            <span className="block text-sm font-semibold text-[#111827]">
                              {item.name}
                            </span>
                            <span className="block text-xs text-[#4b5563]">
                              {item.desc}
                            </span>
                          </div>
                          {item.badge && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FFFBEB] text-[#b45309] border border-[#d97706]/30">
                              {item.badge}
                            </span>
                          )}
                        </Link>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Distinct SAT Genius Nav Item */}
            <a
              href={SAT_GENIUS_CONFIG.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackSatGeniusCtaClick(
                  "SAT Genius Nav",
                  "header_nav",
                  SAT_GENIUS_CONFIG.url
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-bold whitespace-nowrap bg-gradient-to-r from-[#f0fdfa] to-[#fffbeb] border border-[#0891b2]/35 text-[#0e7490] hover:border-[#d97706] hover:shadow-sm transition-all"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#d97706]" />
              <span>SAT Genius</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <Link
              href="/#contact"
              className="text-sm font-medium text-[#374151] hover:text-[#0e7490] transition-colors whitespace-nowrap py-2"
            >
              Contact
            </Link>
          </nav>

          {/* CTA & Gamification Button */}
          <div className="hidden lg:flex items-center space-x-3 shrink-0">
            {profile && (
              <Link
                href="/profile"
                className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-bold hover:border-gold hover:scale-105 transition-all text-[#111827] whitespace-nowrap"
              >
                <span className="flex items-center">
                  🔥 <span className="ml-1 text-[#374151]">{profile.streak}</span>
                </span>
                <span className="w-[1px] h-3 bg-slate-300"></span>
                <span className="flex items-center text-[#b45309]">
                  ⭐ <span className="ml-1 text-[#374151]">Lvl {profile.level}</span>
                </span>
              </Link>
            )}

            <Link
              href="/#contact"
              className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-xs font-semibold text-white rounded-lg group bg-gradient-to-br from-cyan to-gold whitespace-nowrap"
            >
              <span className="relative px-3.5 py-2 transition-all ease-in duration-75 bg-[#111827] text-[#FFFFFF] rounded-md group-hover:bg-opacity-90">
                Book Free Demo <ChevronRight className="inline-block h-3.5 w-3.5 ml-0.5" />
              </span>
            </Link>
          </div>

          {/* Mobile / Tablet Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <a
              href={SAT_GENIUS_CONFIG.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackSatGeniusCtaClick(
                  "SAT Genius Mobile Pill",
                  "header_mobile_bar",
                  SAT_GENIUS_CONFIG.url
                )
              }
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-[#f0fdfa] border border-[#0891b2]/30 text-[#0e7490]"
            >
              <Sparkles className="h-3 w-3 text-[#d97706]" />
              <span>SAT Genius</span>
            </a>

            <button
              type="button"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#111827] hover:text-[#0e7490] focus:outline-none p-1.5 rounded-lg"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div
        className={`lg:hidden fixed inset-x-0 top-[68px] bg-[#FFFFFF]/98 backdrop-blur-md border-b border-slate-200 shadow-xl transition-all duration-300 ease-in-out z-40 overflow-y-auto ${
          isOpen ? "max-h-[85vh] opacity-100 py-5" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="px-4 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <Link
              href="/#"
              onClick={() => setIsOpen(false)}
              className="px-3 py-2 rounded-xl text-sm font-semibold text-[#111827] hover:bg-[#F9FAFB]"
            >
              Home
            </Link>
            <Link
              href="/#about"
              onClick={() => setIsOpen(false)}
              className="px-3 py-2 rounded-xl text-sm font-semibold text-[#111827] hover:bg-[#F9FAFB]"
            >
              About
            </Link>
            <Link
              href="/#courses"
              onClick={() => setIsOpen(false)}
              className="px-3 py-2 rounded-xl text-sm font-semibold text-[#111827] hover:bg-[#F9FAFB]"
            >
              Our Courses
            </Link>
            <Link
              href="/#contact"
              onClick={() => setIsOpen(false)}
              className="px-3 py-2 rounded-xl text-sm font-semibold text-[#111827] hover:bg-[#F9FAFB]"
            >
              Contact
            </Link>
          </div>

          {/* Highlighted SAT Genius Product Box */}
          <div className="rounded-2xl bg-gradient-to-r from-[#f0fdfa] to-[#fffbeb] border border-[#0891b2]/25 p-3.5 space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0e7490] flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#d97706]" />
              Our Flagship Product
            </span>
            <div className="flex flex-col sm:flex-row gap-2">
              <a
                href={SAT_GENIUS_CONFIG.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackSatGeniusCtaClick(
                    "SAT Genius Mobile Drawer",
                    "header_mobile_menu",
                    SAT_GENIUS_CONFIG.url
                  );
                  setIsOpen(false);
                }}
                className="flex-1 inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[#0e7490] text-[#FFFFFF] text-sm font-bold"
              >
                <span>Open SAT Genius</span>
                <ArrowUpRight className="ml-1.5 h-4 w-4" />
              </a>
              <Link
                href={SAT_GENIUS_CONFIG.landingPath}
                onClick={() => setIsOpen(false)}
                className="flex-1 inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[#FFFFFF] border border-slate-200 text-[#111827] text-sm font-semibold"
              >
                Product Overview
              </Link>
            </div>
          </div>

          {/* Learning Resources */}
          <div className="pt-2 border-t border-slate-200">
            <span className="px-3 text-[11px] font-bold uppercase tracking-wider text-[#4b5563]">
              Learning Resources
            </span>
            <div className="mt-1.5 grid grid-cols-2 gap-1.5">
              <Link
                href="/games"
                onClick={() => setIsOpen(false)}
                className="px-3 py-2 rounded-xl text-sm font-medium text-[#374151] hover:bg-[#F9FAFB]"
              >
                Games Hub
              </Link>
              <Link
                href="/blog"
                onClick={() => setIsOpen(false)}
                className="px-3 py-2 rounded-xl text-sm font-medium text-[#374151] hover:bg-[#F9FAFB]"
              >
                Blog &amp; Tips
              </Link>
              <Link
                href="/vedic-math/class-10"
                onClick={() => setIsOpen(false)}
                className="px-3 py-2 rounded-xl text-sm font-medium text-[#374151] hover:bg-[#F9FAFB]"
              >
                Vedic Math
              </Link>
              <Link
                href="/profile"
                onClick={() => setIsOpen(false)}
                className="px-3 py-2 rounded-xl text-sm font-medium text-[#374151] hover:bg-[#F9FAFB]"
              >
                Profile
              </Link>
            </div>
          </div>

          {profile && (
            <div className="px-3 py-2 border-t border-slate-200 flex justify-between items-center text-sm font-bold text-[#111827]">
              <span>Learning Progress:</span>
              <div className="flex space-x-3">
                <span className="flex items-center">
                  🔥 <span className="ml-1 text-[#374151]">{profile.streak} days</span>
                </span>
                <span className="flex items-center text-[#b45309]">
                  ⭐ <span className="ml-1 text-[#374151]">Lvl {profile.level}</span>
                </span>
              </div>
            </div>
          )}

          <div className="pt-2 border-t border-slate-200">
            <Link
              href="/#contact"
              onClick={() => setIsOpen(false)}
              className="flex w-full items-center justify-center py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#0e7490] to-[#d97706] text-sm font-bold text-[#FFFFFF] hover:opacity-95 transition-opacity"
            >
              Book Free Demo
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
