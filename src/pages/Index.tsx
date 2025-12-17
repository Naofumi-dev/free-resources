import { useState, useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ValueFraming from "@/components/ValueFraming";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Audience from "@/components/Audience";
import ClientSuccess from "@/components/ClientSuccess";
import Footer from "@/components/Footer";

const Index = () => {
  const [isPastHero, setIsPastHero] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollTop = container.scrollTop;
      const viewportHeight = window.innerHeight;
      setIsPastHero(scrollTop > viewportHeight * 0.5);
      setShowScrollTop(scrollTop > viewportHeight * 0.8);
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    containerRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div 
      ref={containerRef}
      className="min-h-screen bg-background lg:h-screen lg:overflow-y-scroll lg:snap-smooth"
    >
      <Navigation isPastHero={isPastHero} />
      <section id="hero" className="lg:h-screen lg:snap-start lg:snap-always lg:flex lg:items-center">
        <Hero />
      </section>
      <section id="value" className="lg:h-screen lg:snap-start lg:snap-always lg:flex lg:items-center">
        <ValueFraming />
      </section>
      <section id="services" className="lg:h-screen lg:snap-start lg:snap-always lg:flex lg:items-center">
        <Services />
      </section>
      <section id="process" className="lg:h-screen lg:snap-start lg:snap-always lg:flex lg:items-center">
        <Process />
      </section>
      <section id="audience" className="lg:h-screen lg:snap-start lg:snap-always lg:flex lg:items-center">
        <Audience />
      </section>
      <section id="success" className="lg:h-screen lg:snap-start lg:snap-always lg:flex lg:items-center">
        <ClientSuccess />
      </section>
      <section id="contact" className="lg:h-screen lg:snap-start lg:snap-always lg:flex lg:items-center">
        <Footer />
      </section>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 z-50 p-3 rounded-full bg-primary text-primary-foreground shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl ${
          showScrollTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </div>
  );
};

export default Index;
