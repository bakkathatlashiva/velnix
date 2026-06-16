import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";

import { AboutSection } from "@/components/site/AboutSection";
import { ContactSection } from "@/components/site/ContactSection";
import { Footer } from "@/components/site/Footer";
import { FoundersSection } from "@/components/site/FoundersSection";
import { HeroSection } from "@/components/site/HeroSection";
import { Navbar } from "@/components/site/Navbar";
import { PageLoader } from "@/components/site/PageLoader";
import { PortfolioSection } from "@/components/site/PortfolioSection";
import { ProcessSection } from "@/components/site/ProcessSection";
import { ServicesSection } from "@/components/site/ServicesSection";
import { TestimonialsSection } from "@/components/site/TestimonialsSection";
import { WhyChooseSection } from "@/components/site/WhyChooseSection";
import { cn } from "@/lib/utils";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.documentElement.classList.add("dark");

    const timer = window.setTimeout(() => {
      setLoading(false);
    }, 950);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className="relative overflow-x-hidden">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-slate-950"
      >
        Skip to content
      </a>

      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[-8%] top-0 h-72 w-72 rounded-full bg-blue-600/18 blur-[120px]" />
        <div className="absolute right-[-6%] top-[18%] h-80 w-80 rounded-full bg-cyan-500/16 blur-[130px]" />
        <div className="absolute bottom-[-10%] left-[18%] h-96 w-96 rounded-full bg-blue-500/10 blur-[150px]" />
      </div>

      <AnimatePresence>{loading ? <PageLoader /> : null}</AnimatePresence>

      <div
        className={cn(
          "transition-opacity duration-500",
          loading ? "opacity-0" : "opacity-100",
        )}
      >
        <Navbar />
        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <ServicesSection />
          <WhyChooseSection />
          <PortfolioSection />
          <ProcessSection />
          <FoundersSection />
          <TestimonialsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
