import { Button } from "@/components/ui/button";
import AnimatedCurves from "@/components/AnimatedCurves";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-background">
      <AnimatedCurves />

      {/* Content */}
      <div className="container mx-auto px-6 text-center max-w-5xl relative z-10">
        <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 leading-tight animate-fade-up">
          <span className="text-foreground block mb-2">Tired of Running Everything Manually?</span>
          <span className="gradient-hero-text block">There's a Simpler Way to Grow</span>
        </h1>

        <p
          className="text-xl md:text-2xl font-subheading text-muted-foreground mb-12 max-w-3xl mx-auto animate-fade-up"
          style={{ animationDelay: "0.2s" }}
        >
          You're juggling too many tasks, losing leads, and spending hours on work that should run itself. You don't
          need more tools or staff—you need systems that actually work together.
        </p>

        <div className="animate-fade-up" style={{ animationDelay: "0.4s" }}>
          <Button variant="hero" size="lg" className="text-lg px-12 py-6 h-auto" asChild>
            <a href="#contact">See How Your Business Can Run More Smoothly</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
