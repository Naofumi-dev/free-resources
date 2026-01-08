import { useState } from "react";
import { Navigation, Footer, ScrollNavigation, type NavItem } from "@/components/shared";
import {
  AboutHero,
  WhyScalgentSection,
  MissionVisionSection,
  DifferentiatorsSection,
  TeamSection,
} from "@/components/sections/about";
import { Home, Sparkles, Target, Zap, Users, Mail } from "lucide-react";

const sideNavItems: NavItem[] = [
  { id: "hero", icon: Home, label: "About" },
  { id: "why-scalgent", icon: Sparkles, label: "Why Scalgent" },
  { id: "mission", icon: Target, label: "Mission & Vision" },
  { id: "difference", icon: Zap, label: "Differentiators" },
  { id: "team", icon: Users, label: "Our Team" },
  { id: "contact", icon: Mail, label: "Contact" },
];

const About = () => {
  const [isPastHero, setIsPastHero] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/10">
      <Navigation isPastHero={isPastHero} />
      
      <ScrollNavigation 
        items={sideNavItems} 
        onScroll={setIsPastHero}
      />

      <main>
        <section id="hero">
          <AboutHero />
        </section>
        
        <div className="relative">
          {/* Why Scalgent slides behind */}
          <div className="lg:sticky lg:top-0 lg:z-0" id="why-scalgent">
            <WhyScalgentSection />
          </div>
          
          {/* Mission & Vision slides over */}
          <section className="relative lg:z-10" id="mission">
            <MissionVisionSection />
          </section>
        </div>

        <section id="difference">
          <DifferentiatorsSection />
        </section>
        
        <section id="team">
          <TeamSection />
        </section>
        
        <section id="contact">
          <Footer />
        </section>
      </main>
    </div>
  );
};

export default About;
