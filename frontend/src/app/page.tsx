import Header from "@/components/layout/Header";
import Hero from "@/components/home/Hero";
import SatGeniusSpotlight from "@/components/home/SatGeniusSpotlight";

import VedicMathGame from "@/components/home/VedicMathGame";
import LearningPath from "@/components/home/LearningPath";
import Courses from "@/components/home/Courses";
import About from "@/components/home/About";
import ClassGallery from "@/components/home/ClassGallery";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import BlogPreview from "@/components/home/BlogPreview";
import Testimonials from "@/components/home/Testimonials";
import Faq from "@/components/home/Faq";
import ContactForm from "@/components/home/ContactForm";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import ExitIntentModal from "@/components/home/ExitIntentModal";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_METADATA, SAT_GENIUS_CONFIG } from "@/lib/constants";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: SITE_METADATA.title,
  description: SITE_METADATA.description,
  path: "/",
});

export default function Home() {
  const ecosystemSchema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": `${SITE_METADATA.siteUrl}/#organization`,
    name: SITE_METADATA.siteName,
    url: SITE_METADATA.siteUrl,
    logo: absoluteUrl("/logo.png"),
    image: absoluteUrl("/og-image.png"),
    description: SITE_METADATA.description,
    email: SITE_METADATA.email,
    telephone: SITE_METADATA.phone,
    founder: {
      "@type": "Person",
      name: SITE_METADATA.teacher,
      image: absoluteUrl("/aarti-agarwal.jpg"),
    },
    makesOffer: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "SoftwareApplication",
          name: SAT_GENIUS_CONFIG.name,
          applicationCategory: "EducationalApplication",
          operatingSystem: "Web",
          description:
            "Dedicated Digital SAT preparation and learning platform by Mathematics Geek featuring Math and Reading & Writing practice, diagnostic error logs, and full-length mock tests.",
          url: SAT_GENIUS_CONFIG.url,
          sameAs: `${SITE_METADATA.siteUrl}${SAT_GENIUS_CONFIG.landingPath}`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Course",
          name: "Vedic Math & Board Exam Coaching (Classes 6-12)",
          description:
            "Personalized online and offline mathematics coaching for CBSE, ICSE, IB, GCSE, and Oxford curricula.",
          url: `${SITE_METADATA.siteUrl}/#courses`,
        },
      },
    ],
  };

  // Tells Google which name to show for the site in search results.
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_METADATA.siteName,
    url: SITE_METADATA.siteUrl,
    publisher: { "@id": `${SITE_METADATA.siteUrl}/#organization` },
  };

  return (
    <>
      <JsonLd data={ecosystemSchema} />
      <JsonLd data={websiteSchema} />
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero />

        {/* Flagship Digital Product: SAT Genius Spotlight */}
        <SatGeniusSpotlight />
        
        {/* Interactive Vedic Math Game (Lead Magnet) */}
        <VedicMathGame />
        
        {/* Visual Learning Path Map */}
        <LearningPath />
        
        {/* Structured Courses */}
        <Courses />
        
        {/* About Ma'am & G.R.A.F Framework */}
        <About />
        
        {/* Learning Environment Gallery */}
        <ClassGallery />
        
        {/* Why Choose Us */}
        <WhyChooseUs />
        
        {/* Recent Articles & Guides */}
        <BlogPreview />
        
        {/* Testimonials & Results */}
        <Testimonials />
        
        {/* Contact Form Section */}
        <section id="contact" className="py-24 bg-slate-900 border-y border-slate-200/60 relative">
          <div className="absolute top-[-10%] right-[-10%] w-[30rem] h-[30rem] bg-cyan/5 rounded-full blur-[100px] pointer-events-none"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[30rem] h-[30rem] bg-gold/5 rounded-full blur-[100px] pointer-events-none"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <ContactForm />
          </div>
        </section>
        
        {/* FAQs */}
        <Faq />
      </main>

      <Footer />
      
      {/* Floating Utilities */}
      <WhatsAppButton />
      <ExitIntentModal />
    </>
  );
}
