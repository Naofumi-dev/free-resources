import { useState, useEffect } from "react";
import { ArrowUp, LucideIcon, Globe } from "lucide-react";
import logoIcon from "@/assets/logo-icon.png";

export interface NavItem {
  id: string;
  icon: LucideIcon;
  label: string;
}

interface ScrollNavigationProps {
  items: NavItem[];
  onScroll?: (isPastHero: boolean) => void;
}

const ScrollNavigation = ({ items, onScroll }: ScrollNavigationProps) => {
  const [isPastHero, setIsPastHero] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      
      // Calculate isPastHero (trigger after hero section is mostly out of view)
      // Usually after 80% of window height
      const pastHero = scrollY > viewportHeight * 0.2;
      setIsPastHero(pastHero);
      setShowScrollTop(scrollY > viewportHeight * 0.8);
      onScroll?.(pastHero);

      // Determine active section
      const sections = items.map((item) => document.getElementById(item.id));
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section) {
          const rect = section.getBoundingClientRect();
          // Current section is the one occupying the top/middle of viewport
          if (rect.top <= viewportHeight * 0.5) {
            setActiveSection(items[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, [items, onScroll]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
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
        {items.map((item) => (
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
    </>
  );
};

export default ScrollNavigation;
