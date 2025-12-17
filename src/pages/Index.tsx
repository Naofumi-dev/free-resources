import { useState, useEffect, useRef } from "react";
import { ArrowUp, Sparkles, Zap, Settings, Users, BarChart3, Mail, Home } from "lucide-react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ValueFraming from "@/components/ValueFraming";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Audience from "@/components/Audience";
import ClientSuccess from "@/components/ClientSuccess";
import Footer from "@/components/Footer";
import logoIcon from "@/assets/logo-icon.png";

const sideNavItems = [
  { id: "hero", icon: Home, label: "Home" },
  { id: "value", icon: Sparkles, label: "Value" },
  { id: "services", icon: Zap, label: "Services" },
  { id: "process", icon: Settings, label: "Process" },
  { id: "audience", icon: Users, label: "Audience" },
  { id: "success", icon: BarChart3, label: "Success" },
  { id: "contact", icon: Mail, label: "Contact" },
];

const Index = () => {
  const [isPastHero, setIsPastHero] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollTop = container.scrollTop;
      const viewportHeight = window.innerHeight;
      setIsPastHero(scrollTop > viewportHeight * 0.5);
      setShowScrollTop(scrollTop > viewportHeight * 0.8);

      // Determine active section
      const sections = sideNavItems.map(item => document.getElementById(item.id));
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= viewportHeight * 0.5) {
            setActiveSection(sideNavItems[i].id);
            break;
          }
        }
      }
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    containerRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section && containerRef.current) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div 
      ref={containerRef}
      className="min-h-screen bg-background lg:h-screen lg:overflow-y-scroll lg:snap-smooth"
    >
      <Navigation isPastHero={isPastHero} />
      
      {/* Fixed Logo - appears when past hero (lg screens only) */}
      <div
        className={`hidden lg:flex fixed top-6 left-6 z-50 transition-all duration-300 ${
          isPastHero ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <button onClick={scrollToTop} className="hover:scale-110 transition-transform">
          <img src={logoIcon} alt="Scalgent" className="h-10 w-auto" />
        </button>
      </div>

      {/* Side Navigation - appears when past hero (lg screens only) */}
      <nav
        className={`hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-50 flex-col gap-3 transition-all duration-300 ${
          isPastHero ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4 pointer-events-none"
        }`}
      >
        {sideNavItems.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className="group relative flex items-center justify-end"
          >
            {/* Tooltip Label */}
            <span className="absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-foreground text-background text-sm font-medium whitespace-nowrap opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
              {item.label}
            </span>
            {/* Icon Button */}
            <div
              className={`p-2.5 rounded-full transition-all duration-200 ${
                activeSection === item.id
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-card border border-border/50 text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <item.icon className="w-4 h-4" />
            </div>
          </button>
        ))}
      </nav>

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
