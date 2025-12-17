import { Button } from "@/components/ui/button";
import WorkflowAnimation from "@/components/WorkflowAnimation";
import { Mouse } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] lg:min-h-0 lg:h-full w-full flex items-center overflow-hidden bg-background">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Column - Text Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight animate-fade-up">
              <span className="text-foreground block">
                Improve scalability by <span className="gradient-hero-text">30–50% through AI infrastructure</span>
              </span>
            </h1>

            <p
              className="text-lg md:text-xl font-subheading text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0 animate-fade-up"
              style={{ animationDelay: "0.2s" }}
            >
              Join the top 5% of businesses gaining up to 3× more revenue through AI-powered systems and automations.
            </p>

            <div
              className="animate-fade-up"
              style={{ animationDelay: "0.4s" }}
            >
              <Button variant="hero" size="lg" className="text-lg px-12 py-6 h-auto" asChild>
                <a href="#contact">Request Free 30-min Consultation</a>
              </Button>
            </div>
          </div>

          {/* Right Column - Workflow Animation */}
          <div
            className="relative hidden lg:block animate-fade-up"
            style={{ animationDelay: "0.3s" }}
          >
            <WorkflowAnimation />
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce opacity-60">
          <Mouse className="w-5 h-5 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">Scroll</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
