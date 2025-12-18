import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import WorkflowAnimation from "@/components/WorkflowAnimation";
import CalendlyModal from "@/components/CalendlyModal";

// 3D Tilted Grid Background with traveling light rays
const GridBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ perspective: '1000px' }}>
      <div 
        className="absolute inset-0"
        style={{ 
          transform: 'rotateX(60deg) rotateZ(-15deg) translateY(-20%)',
          transformOrigin: 'center center'
        }}
      >
        <svg className="w-[200%] h-[200%] -translate-x-1/4 -translate-y-1/4" viewBox="0 0 1000 1000" preserveAspectRatio="none">
          <defs>
            {/* Gradient for grid lines */}
            <linearGradient id="gridLineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
              <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
              <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
            </linearGradient>
            
            {/* Glowing light ray gradient */}
            <linearGradient id="lightRayH" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0" />
              <stop offset="40%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
              <stop offset="50%" stopColor="hsl(var(--background))" stopOpacity="1" />
              <stop offset="60%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
              <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
            </linearGradient>
            
            <linearGradient id="lightRayV" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--secondary))" stopOpacity="0" />
              <stop offset="40%" stopColor="hsl(var(--secondary))" stopOpacity="0.8" />
              <stop offset="50%" stopColor="hsl(var(--background))" stopOpacity="1" />
              <stop offset="60%" stopColor="hsl(var(--secondary))" stopOpacity="0.8" />
              <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0" />
            </linearGradient>
            
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {/* Vertical grid lines */}
          {Array.from({ length: 21 }, (_, i) => (
            <line
              key={`v-${i}`}
              x1={i * 50}
              y1="0"
              x2={i * 50}
              y2="1000"
              stroke="url(#gridLineGradient)"
              strokeWidth="1"
            />
          ))}
          
          {/* Horizontal grid lines */}
          {Array.from({ length: 21 }, (_, i) => (
            <line
              key={`h-${i}`}
              x1="0"
              y1={i * 50}
              x2="1000"
              y2={i * 50}
              stroke="url(#gridLineGradient)"
              strokeWidth="1"
            />
          ))}
          
          {/* Traveling light rays - horizontal */}
          {[0, 1, 2].map((i) => (
            <g key={`ray-h-${i}`} filter="url(#glow)">
              <rect
                x="-150"
                y={200 + i * 300}
                width="150"
                height="2"
                fill="url(#lightRayH)"
              >
                <animate
                  attributeName="x"
                  from="-150"
                  to="1000"
                  dur={`${4 + i * 0.5}s`}
                  repeatCount="indefinite"
                  begin={`${i * 1.5}s`}
                />
              </rect>
            </g>
          ))}
          
          {/* Traveling light rays - vertical */}
          {[0, 1, 2].map((i) => (
            <g key={`ray-v-${i}`} filter="url(#glow)">
              <rect
                x={150 + i * 350}
                y="-150"
                width="2"
                height="150"
                fill="url(#lightRayV)"
              >
                <animate
                  attributeName="y"
                  from="-150"
                  to="1000"
                  dur={`${5 + i * 0.7}s`}
                  repeatCount="indefinite"
                  begin={`${i * 2}s`}
                />
              </rect>
            </g>
          ))}
        </svg>
      </div>
      
      {/* Fade overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background/60" />
    </div>
  );
};

const Hero = () => {
  const [isCalendlyOpen, setIsCalendlyOpen] = useState(false);

  return (
    <section className="relative min-h-[90vh] lg:min-h-0 lg:h-full w-full flex items-center overflow-hidden bg-background">
      <GridBackground />
      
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
              <Button 
                variant="hero" 
                size="lg" 
                className="text-lg px-12 py-6 h-auto"
                onClick={() => setIsCalendlyOpen(true)}
              >
                Request Free 30-min Consultation
              </Button>
            </div>
          </div>

          {/* Right Column - Workflow Animation */}
          <div className="relative hidden lg:block animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <WorkflowAnimation />
          </div>
        </div>
      </div>

      <CalendlyModal isOpen={isCalendlyOpen} onClose={() => setIsCalendlyOpen(false)} />
    </section>
  );
};

export default Hero;
