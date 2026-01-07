import { useState, useEffect, useRef } from "react";
import { ArrowUp, Sparkles, Zap, Settings, Users, BarChart3, Mail, Home, Rocket } from "lucide-react";
import { Navigation, Footer, ScrollNavigation, type NavItem } from "@/components/shared";
import { Hero, ValueFraming, FastMethodology, Services, Process, Audience, GlobalOutcomes } from "@/components/sections/home";

const sideNavItems: NavItem[] = [
  { id: "hero", icon: Home, label: "Home" },
  { id: "value", icon: Sparkles, label: "Value" },
  { id: "methodology", icon: Rocket, label: "Methodology" },
  { id: "services", icon: Zap, label: "Services" },
  { id: "process", icon: Settings, label: "Process" },
  { id: "audience", icon: Users, label: "Audience" },
  { id: "success", icon: BarChart3, label: "Outcomes" },
  { id: "contact", icon: Mail, label: "Contact" },
];

const Index = () => {
  const [isPastHero, setIsPastHero] = useState(false);

  return (
    <div className="min-h-screen bg-background relative">
      <Navigation isPastHero={isPastHero} />
      
      <ScrollNavigation 
        items={sideNavItems} 
        onScroll={setIsPastHero}
      />

      <section id="hero" className="lg:h-screen lg:flex lg:items-center">
        <Hero />
      </section>

      <div className="relative">
        <div className="lg:sticky lg:top-0 lg:z-0" id="value">
          <ValueFraming />
        </div>
        <section id="methodology" className="relative lg:z-10">
          <FastMethodology />
        </section>
      </div>

      <section id="services">
        <Services />
      </section>
      <section id="process">
        <Process />
      </section>
      <section id="audience">
        <Audience />
      </section>
      <section id="success">
        <GlobalOutcomes />
      </section>
      <section id="contact">
        <Footer />
      </section>
    </div>
  );
};

export default Index;
