import { useState, useEffect, useRef } from "react";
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
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      // Check if we've scrolled past the hero section (roughly one viewport height)
      const scrollTop = container.scrollTop;
      const viewportHeight = window.innerHeight;
      setIsPastHero(scrollTop > viewportHeight * 0.5);
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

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
    </div>
  );
};

export default Index;
