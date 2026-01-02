import { Navigation, Footer } from "@/components/shared";
import {
  AboutHero,
  WhyScalgentSection,
  MissionSection,
  VisionSection,
  DifferentiatorsSection,
  TeamSection,
} from "@/components/sections/about";

const About = () => {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/10 overflow-x-hidden">
      <Navigation />

      <main>
        <AboutHero />
        <WhyScalgentSection />
        <MissionSection />
        <VisionSection />
        <DifferentiatorsSection />
        <TeamSection />
        <Footer />
      </main>
    </div>
  );
};

export default About;
