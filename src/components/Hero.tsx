import { Button } from "@/components/ui/button";
import AnimatedWorkflow from "@/components/AnimatedWorkflow";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] lg:min-h-0 lg:h-full w-full flex items-center justify-center overflow-hidden bg-background">
      {/* Content */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold mb-6 leading-tight animate-fade-up">
              <span className="text-foreground block mb-2">Grow Faster and Work Less</span>
              <span className="gradient-hero-text block">With Modern AI-Powered Technologies</span>
            </h1>

            <p
              className="text-lg md:text-xl lg:text-2xl font-subheading text-muted-foreground mb-10 max-w-2xl lg:max-w-none animate-fade-up"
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
              <Button variant="hero" size="lg" className="text-lg px-10 py-6 h-auto" asChild>
                <a href="#contact">Request Free 30-min Consultation</a>
              </Button>
            </div>
          </div>

          {/* Right Column - Animated Workflow */}
          <div
            className="animate-fade-up hidden md:block"
            style={{
              animationDelay: "0.3s",
            }}
          >
            <AnimatedWorkflow />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
