import { Button } from "@/components/ui/button";
import AnimatedCurves from "@/components/AnimatedCurves";
const Hero = () => {
  return (
    <section className="relative min-h-[90vh] lg:min-h-0 lg:h-full w-full flex items-center justify-center overflow-hidden bg-background">
      <AnimatedCurves />

      {/* Content */}
      <div className="container mx-auto px-6 text-center max-w-5xl relative z-10">
        <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 leading-tight animate-fade-up">
          <span className="text-foreground block mb-2">Grow Faster and Work Less</span>
          <span className="gradient-hero-text block">With Modern AI-Powered Technologies</span>
        </h1>

        <p
          className="text-xl md:text-2xl font-subheading text-muted-foreground mb-12 max-w-3xl mx-auto animate-fade-up"
          style={{
            animationDelay: "0.2s",
          }}
        >
          Join the top 5% of businesses gaining up to 3× more revenue through AI-powered systems and automations.
        </p>

        <div
          className="animate-fade-up"
          style={{
            animationDelay: "0.4s",
          }}
        >
          <Button variant="gradient" size="lg" className="text-lg px-12 py-6 h-auto" asChild>
            <a href="#contact">Request Free 30-min Consultation</a>
          </Button>
        </div>
      </div>
    </section>
  );
};
export default Hero;
