import { Button } from "@/components/ui/button";
import WorkflowAnimation from "@/components/WorkflowAnimation";

const LightningBolt = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
      <svg
        className="absolute top-1/2 -translate-y-1/2 w-full h-32 animate-lightning"
        viewBox="0 0 1200 100"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id="lightning-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0" />
            <stop offset="40%" stopColor="hsl(var(--primary))" stopOpacity="1" />
            <stop offset="60%" stopColor="hsl(var(--secondary))" stopOpacity="1" />
            <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0" />
          </linearGradient>
          <filter id="lightning-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d="M0 50 L80 50 L100 30 L120 70 L140 25 L160 75 L180 35 L200 65 L220 40 L240 50 L1200 50"
          stroke="url(#lightning-gradient)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#lightning-glow)"
          className="lightning-path"
        />
      </svg>
    </div>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] lg:min-h-0 lg:h-full w-full flex items-center overflow-hidden bg-background">
      <LightningBolt />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Column - Text Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight animate-fade-up">
              <span className="text-foreground block">
                Improve Scalability by <span className="gradient-hero-text">30–50% through AI Infrastructure</span>
              </span>
            </h1>

            <p
              className="text-lg md:text-xl font-subheading text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0 animate-fade-up"
              style={{ animationDelay: "0.2s" }}
            >
              Join the top 5% of businesses gaining up to 3× more revenue through AI-powered systems and automations.
            </p>

            <div className="animate-fade-up" style={{ animationDelay: "0.4s" }}>
              <Button variant="hero" size="lg" className="text-lg px-12 py-6 h-auto" asChild>
                <a href="#contact">Request Free 30-min Consultation</a>
              </Button>
            </div>
          </div>

          {/* Right Column - Workflow Animation */}
          <div className="relative hidden lg:block animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <WorkflowAnimation />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
