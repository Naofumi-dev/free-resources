import { useRef, useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import HomeSidebar from "@/components/HomeSidebar";
import Hero from "@/components/Hero";
import ValueFraming from "@/components/ValueFraming";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Audience from "@/components/Audience";
import ClientSuccess from "@/components/ClientSuccess";
import ClientSuccessStories from "@/components/ClientSuccessStories";
import Footer from "@/components/Footer";

const Index = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState(0);
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollTop, setLastScrollTop] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollTop = container.scrollTop;
      const sectionHeight = window.innerHeight;
      const currentSection = Math.round(scrollTop / sectionHeight);
      
      setActiveSection(currentSection);
      
      // Hide navbar when scrolled down, show when at top
      if (scrollTop > 100) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }
      
      setLastScrollTop(scrollTop);
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, [lastScrollTop]);

  const navigateToSection = (index: number) => {
    const container = containerRef.current;
    if (!container) return;
    
    container.scrollTo({
      top: index * window.innerHeight,
      behavior: "smooth",
    });
  };

  return (
    <div 
      ref={containerRef}
      className="min-h-screen bg-background lg:h-screen lg:overflow-y-scroll lg:snap-y lg:snap-mandatory scroll-smooth"
      style={{ scrollBehavior: "smooth" }}
    >
      {/* Top navbar - hidden on scroll for lg screens */}
      <div className={`lg:transition-transform lg:duration-300 ${showNavbar ? "lg:translate-y-0" : "lg:-translate-y-full"}`}>
        <Navigation />
      </div>
      
      {/* Sidebar navigation - only on lg screens */}
      <HomeSidebar activeSection={activeSection} onNavigate={navigateToSection} />

      <section className="lg:h-screen lg:snap-start lg:snap-always lg:flex lg:items-center">
        <Hero />
      </section>
      <section className="lg:h-screen lg:snap-start lg:snap-always lg:flex lg:items-center">
        <ValueFraming />
      </section>
      <section className="lg:h-screen lg:snap-start lg:snap-always lg:flex lg:items-center">
        <Services />
      </section>
      <section className="lg:h-screen lg:snap-start lg:snap-always lg:flex lg:items-center">
        <Process />
      </section>
      <section className="lg:h-screen lg:snap-start lg:snap-always lg:flex lg:items-center">
        <Audience />
      </section>
      <section className="lg:h-screen lg:snap-start lg:snap-always lg:flex lg:items-center">
        <ClientSuccess />
      </section>
      <section className="lg:h-screen lg:snap-start lg:snap-always lg:flex lg:items-center">
        <Footer />
      </section>
    </div>
  );
};

export default Index;
