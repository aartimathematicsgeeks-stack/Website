import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = { title: "Page Not Found | Mathematics Geek" };

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex-grow flex items-center justify-center min-h-[60vh] pt-32 pb-24 px-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Page Not Found</h1>
          <p className="text-gray-400 mb-6">This page doesn&apos;t exist or has moved.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/" className="text-cyan hover:underline">Home</Link>
            <Link href="/blog" className="text-cyan hover:underline">Blog</Link>
            <Link href="/vedic-math/class-6" className="text-cyan hover:underline">Vedic Math</Link>
            <Link href="/math-tricks/class-6" className="text-cyan hover:underline">Math Tricks</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
