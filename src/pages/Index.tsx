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
      className="min-h-screen bg-background lg:h-screen lg:overflow-y-scroll lg:snap-y scroll-smooth"
    >
      {/* Top navbar - hidden on scroll for lg screens */}
      <div className={`lg:transition-all lg:duration-500 lg:ease-out ${showNavbar ? "lg:translate-y-0 lg:opacity-100" : "lg:-translate-y-full lg:opacity-0"}`}>
        <Navigation />
      </div>
      
      {/* Hamburger menu - appears when navbar is hidden on lg screens */}
      <div className={`fixed top-4 right-6 z-50 hidden lg:block transition-all duration-500 ease-out ${!showNavbar ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0 pointer-events-none"}`}>
        <button 
          onClick={() => navigateToSection(0)}
          className="p-3 rounded-full bg-background/80 backdrop-blur-md border border-border/50 shadow-lg hover:bg-muted transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
      
      {/* Sidebar navigation - only on lg screens */}
      <HomeSidebar activeSection={activeSection} onNavigate={navigateToSection} showSidebar={!showNavbar} />

      <section className="lg:h-screen lg:snap-start lg:flex lg:items-center">
        <Hero />
      </section>
      <section className="lg:h-screen lg:snap-start lg:flex lg:items-center">
        <ValueFraming />
      </section>
      <section className="lg:h-screen lg:snap-start lg:flex lg:items-center">
        <Services />
      </section>
      <section className="lg:h-screen lg:snap-start lg:flex lg:items-center">
        <Process />
      </section>
      <section className="lg:h-screen lg:snap-start lg:flex lg:items-center">
        <Audience />
      </section>
      <section className="lg:h-screen lg:snap-start lg:flex lg:items-center">
        <ClientSuccess />
      </section>
      <section className="lg:h-screen lg:snap-start lg:flex lg:items-center">
        <Footer />
      </section>
    </div>
  );
};

export default Index;
