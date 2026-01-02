import { Navigation, Footer } from "@/components/shared";
import {
  AboutHero,
  MissionSection,
  VisionSection,
  PhilosophySection,
  TeamSection,
  EdgeSection,
} from "@/components/sections/about";

const About = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-primary/10 overflow-x-hidden">
      <Navigation />

      <main>
        <AboutHero />
        <MissionSection />
        <VisionSection />
        <PhilosophySection />
        <TeamSection />
        <EdgeSection />
        <Footer />
      </main>
    </div>
  );
};

export default About;
