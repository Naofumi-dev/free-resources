import { Button } from "@/components/ui/button";
import { useRef, useState, useEffect, useCallback } from "react";

const steps = [
  {
    step: "01",
    title: "Business Analysis",
    description: "Review processes to identify automation opportunities."
  },
  {
    step: "02",
    title: "System Design",
    description: "Develop strategic roadmap for optimal architecture."
  },
  {
    step: "03",
    title: "Development",
    description: "Build custom automation systems with precision."
  },
  {
    step: "04",
    title: "Optimization",
    description: "Fine-tune performance and train teams on workflows."
  },
  {
    step: "05",
    title: "Deployment",
    description: "Launch with ongoing monitoring for reliable operation."
  }
];

// Visual art components for each step
const DataGatheringArt = () => (
  <svg viewBox="0 0 200 120" className="w-full h-full">
    {/* Data streams flowing into central node */}
    <defs>
      <linearGradient id="dataGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
        <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0.6" />
      </linearGradient>
    </defs>
    {/* Central analysis node */}
    <circle cx="100" cy="60" r="20" fill="url(#dataGradient)" className="animate-pulse" />
    <circle cx="100" cy="60" r="28" fill="none" stroke="hsl(var(--primary))" strokeWidth="1" strokeDasharray="4 4" className="animate-spin" style={{ animationDuration: '8s' }} />
    {/* Data points flowing in */}
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const angle = (i * 60 - 90) * (Math.PI / 180);
      const x = 100 + Math.cos(angle) * 50;
      const y = 60 + Math.sin(angle) * 40;
      return (
        <g key={i}>
          <line x1={x} y1={y} x2="100" y2="60" stroke="hsl(var(--primary))" strokeWidth="1" strokeOpacity="0.3" />
          <circle cx={x} cy={y} r="4" fill="hsl(var(--primary))" fillOpacity="0.6" />
        </g>
      );
    })}
    {/* Data bars */}
    <rect x="30" y="90" width="8" height="20" fill="hsl(var(--primary))" fillOpacity="0.4" rx="2" />
    <rect x="42" y="85" width="8" height="25" fill="hsl(var(--primary))" fillOpacity="0.5" rx="2" />
    <rect x="54" y="80" width="8" height="30" fill="hsl(var(--primary))" fillOpacity="0.6" rx="2" />
    <rect x="140" y="88" width="8" height="22" fill="hsl(var(--secondary))" fillOpacity="0.4" rx="2" />
    <rect x="152" y="82" width="8" height="28" fill="hsl(var(--secondary))" fillOpacity="0.5" rx="2" />
    <rect x="164" y="78" width="8" height="32" fill="hsl(var(--secondary))" fillOpacity="0.6" rx="2" />
  </svg>
);

const SystemDesignArt = () => (
  <svg viewBox="0 0 200 120" className="w-full h-full">
    <defs>
      <linearGradient id="designGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.7" />
        <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0.5" />
      </linearGradient>
    </defs>
    {/* Blueprint grid */}
    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
      <line key={`v${i}`} x1={20 + i * 20} y1="10" x2={20 + i * 20} y2="110" stroke="hsl(var(--primary))" strokeWidth="0.5" strokeOpacity="0.15" />
    ))}
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <line key={`h${i}`} x1="20" y1={10 + i * 20} x2="180" y2={10 + i * 20} stroke="hsl(var(--primary))" strokeWidth="0.5" strokeOpacity="0.15" />
    ))}
    {/* Architecture boxes */}
    <rect x="40" y="25" width="50" height="30" fill="none" stroke="url(#designGradient)" strokeWidth="2" rx="4" />
    <rect x="110" y="25" width="50" height="30" fill="none" stroke="url(#designGradient)" strokeWidth="2" rx="4" />
    <rect x="75" y="70" width="50" height="30" fill="url(#designGradient)" fillOpacity="0.3" stroke="url(#designGradient)" strokeWidth="2" rx="4" />
    {/* Connection lines */}
    <path d="M65 55 L65 65 L100 65 L100 70" fill="none" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeOpacity="0.6" />
    <path d="M135 55 L135 65 L100 65" fill="none" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeOpacity="0.6" />
    {/* Node dots */}
    <circle cx="65" cy="40" r="3" fill="hsl(var(--primary))" />
    <circle cx="135" cy="40" r="3" fill="hsl(var(--secondary))" />
    <circle cx="100" cy="85" r="3" fill="hsl(var(--primary))" />
  </svg>
);

const DevelopmentArt = () => (
  <svg viewBox="0 0 200 120" className="w-full h-full">
    <defs>
      <linearGradient id="devGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="hsl(var(--primary))" />
        <stop offset="100%" stopColor="hsl(var(--secondary))" />
      </linearGradient>
    </defs>
    {/* Code editor window */}
    <rect x="30" y="15" width="140" height="90" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="1" rx="6" />
    {/* Window controls */}
    <circle cx="45" cy="28" r="4" fill="hsl(var(--secondary))" fillOpacity="0.8" />
    <circle cx="58" cy="28" r="4" fill="hsl(var(--primary))" fillOpacity="0.6" />
    <circle cx="71" cy="28" r="4" fill="hsl(var(--primary))" fillOpacity="0.4" />
    {/* Code lines */}
    <rect x="45" y="45" width="60" height="3" fill="hsl(var(--primary))" fillOpacity="0.7" rx="1" />
    <rect x="55" y="55" width="80" height="3" fill="hsl(var(--primary))" fillOpacity="0.5" rx="1" />
    <rect x="55" y="65" width="45" height="3" fill="hsl(var(--secondary))" fillOpacity="0.6" rx="1" />
    <rect x="55" y="75" width="70" height="3" fill="hsl(var(--primary))" fillOpacity="0.4" rx="1" />
    <rect x="45" y="85" width="40" height="3" fill="url(#devGradient)" fillOpacity="0.8" rx="1" />
    {/* Cursor blink */}
    <rect x="90" y="84" width="2" height="6" fill="hsl(var(--primary))" className="animate-pulse" />
  </svg>
);

const OptimizationArt = () => (
  <svg viewBox="0 0 200 120" className="w-full h-full">
    <defs>
      <linearGradient id="optGradient" x1="0%" y1="100%" x2="0%" y2="0%">
        <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.2" />
        <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
      </linearGradient>
    </defs>
    {/* Performance graph */}
    <path d="M30 90 Q50 85 70 70 T110 40 T150 25 L170 20" fill="none" stroke="url(#devGradient)" strokeWidth="2" strokeLinecap="round" />
    <path d="M30 90 Q50 85 70 70 T110 40 T150 25 L170 20 L170 90 L30 90 Z" fill="url(#optGradient)" />
    {/* Data points */}
    <circle cx="70" cy="70" r="4" fill="hsl(var(--primary))" />
    <circle cx="110" cy="40" r="4" fill="hsl(var(--primary))" />
    <circle cx="150" cy="25" r="4" fill="hsl(var(--secondary))" />
    {/* Gear icon */}
    <g transform="translate(165, 60)">
      <circle cx="0" cy="0" r="12" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" strokeOpacity="0.6" />
      <circle cx="0" cy="0" r="5" fill="hsl(var(--primary))" fillOpacity="0.4" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
        const rad = angle * (Math.PI / 180);
        return (
          <rect
            key={i}
            x={Math.cos(rad) * 10 - 2}
            y={Math.sin(rad) * 10 - 2}
            width="4"
            height="4"
            fill="hsl(var(--primary))"
            fillOpacity="0.6"
            transform={`rotate(${angle}, ${Math.cos(rad) * 10}, ${Math.sin(rad) * 10})`}
          />
        );
      })}
    </g>
    {/* Axis lines */}
    <line x1="30" y1="90" x2="30" y2="15" stroke="hsl(var(--border))" strokeWidth="1" />
    <line x1="30" y1="90" x2="175" y2="90" stroke="hsl(var(--border))" strokeWidth="1" />
  </svg>
);

const DeploymentArt = () => (
  <svg viewBox="0 0 200 120" className="w-full h-full">
    <defs>
      <linearGradient id="launchGradient" x1="0%" y1="100%" x2="0%" y2="0%">
        <stop offset="0%" stopColor="hsl(var(--secondary))" />
        <stop offset="100%" stopColor="hsl(var(--primary))" />
      </linearGradient>
    </defs>
    {/* Launch pad */}
    <rect x="70" y="95" width="60" height="8" fill="hsl(var(--muted))" rx="2" />
    {/* Rocket body */}
    <path d="M100 30 L110 70 L105 70 L105 90 L95 90 L95 70 L90 70 Z" fill="url(#launchGradient)" />
    {/* Rocket window */}
    <circle cx="100" cy="50" r="6" fill="hsl(var(--background))" stroke="hsl(var(--primary))" strokeWidth="1" />
    {/* Flames */}
    <ellipse cx="100" cy="100" rx="8" ry="12" fill="hsl(var(--secondary))" fillOpacity="0.8" className="animate-pulse" />
    <ellipse cx="100" cy="105" rx="5" ry="8" fill="hsl(var(--primary))" fillOpacity="0.6" className="animate-pulse" />
    {/* Cloud platforms */}
    <ellipse cx="45" cy="50" rx="20" ry="8" fill="hsl(var(--muted))" fillOpacity="0.5" />
    <ellipse cx="155" cy="40" rx="25" ry="10" fill="hsl(var(--muted))" fillOpacity="0.5" />
    <ellipse cx="160" cy="70" rx="15" ry="6" fill="hsl(var(--muted))" fillOpacity="0.3" />
    {/* Connection nodes */}
    <circle cx="45" cy="50" r="3" fill="hsl(var(--primary))" fillOpacity="0.7" />
    <circle cx="155" cy="40" r="3" fill="hsl(var(--secondary))" fillOpacity="0.7" />
    {/* Trail particles */}
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={100 + (i - 1) * 8} cy={115 + i * 3} r={2 - i * 0.5} fill="hsl(var(--secondary))" fillOpacity={0.5 - i * 0.15} />
    ))}
  </svg>
);

const artComponents = [DataGatheringArt, SystemDesignArt, DevelopmentArt, OptimizationArt, DeploymentArt];

const Process = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activeHighlight, setActiveHighlight] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const pauseTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveHighlight((prev) => (prev + 1) % steps.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isPaused]);

  useEffect(() => {
    if (isPaused) {
      pauseTimeoutRef.current = setTimeout(() => {
        setIsPaused(false);
      }, 10000);
    }
    return () => {
      if (pauseTimeoutRef.current) {
        clearTimeout(pauseTimeoutRef.current);
      }
    };
  }, [isPaused]);

  const handleCardClick = useCallback((index: number) => {
    setActiveHighlight(index);
    setIsPaused(true);
    if (pauseTimeoutRef.current) {
      clearTimeout(pauseTimeoutRef.current);
    }
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const getGlowStyle = (cardRef: HTMLDivElement | null) => {
    if (!cardRef || !containerRef.current) return {};
    const rect = cardRef.getBoundingClientRect();
    const containerRect = containerRef.current.getBoundingClientRect();
    const cardCenterX = rect.left - containerRect.left + rect.width / 2;
    const cardCenterY = rect.top - containerRect.top + rect.height / 2;
    const distance = Math.sqrt(Math.pow(mousePos.x - cardCenterX, 2) + Math.pow(mousePos.y - cardCenterY, 2));
    const intensity = Math.max(0, 1 - distance / 400);
    const relativeX = ((mousePos.x - (rect.left - containerRect.left)) / rect.width) * 100;
    const relativeY = ((mousePos.y - (rect.top - containerRect.top)) / rect.height) * 100;
    return { 
      "--glow-x": `${relativeX}%`, 
      "--glow-y": `${relativeY}%`, 
      "--glow-intensity": intensity 
    } as React.CSSProperties;
  };

  return (
    <section className="relative py-24 lg:py-12 bg-muted/30 overflow-hidden w-full">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <p className="text-sm font-medium tracking-widest text-primary/70 uppercase mb-4">Our Process</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How <span className="gradient-text">AI-Powered Operations</span> Are Built
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A structured 5-step process for reliable implementation
          </p>
        </div>

        <div 
          ref={containerRef}
          onMouseMove={handleMouseMove}
          className="relative mb-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {steps.map((step, index) => {
              const cardRef = useRef<HTMLDivElement>(null);
              const isHighlighted = index === activeHighlight;
              const ArtComponent = artComponents[index];
              
              return (
                <div 
                  key={step.title}
                  ref={cardRef}
                  onClick={() => handleCardClick(index)}
                  className={`relative rounded-2xl cursor-pointer overflow-hidden transition-all duration-500 ease-out card-magnetic-glow group ${
                    isHighlighted 
                      ? 'ring-1 ring-primary/30 shadow-lg shadow-primary/10' 
                      : 'hover:ring-1 hover:ring-border'
                  }`}
                  style={getGlowStyle(cardRef.current)}
                >
                  {/* Background */}
                  <div className={`absolute inset-0 transition-all duration-500 ${
                    isHighlighted 
                      ? 'bg-gradient-to-b from-primary/5 via-background to-background' 
                      : 'bg-card'
                  }`} />
                  
                  {/* Top accent line */}
                  <div className={`absolute top-0 left-0 right-0 h-[2px] transition-all duration-500 ${
                    isHighlighted 
                      ? 'bg-gradient-to-r from-primary via-secondary to-primary opacity-100' 
                      : 'bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-50'
                  }`} />
                  
                  {/* Content */}
                  <div className="relative z-10 flex flex-col h-full p-6 min-h-[320px]">
                    {/* Text section */}
                    <div className="flex-shrink-0">
                      <span className={`text-xs font-mono tracking-wider transition-colors duration-500 ${
                        isHighlighted ? 'text-primary' : 'text-muted-foreground/60'
                      }`}>
                        {step.step}
                      </span>
                      
                      <h3 className={`text-lg font-semibold mt-2 mb-2 transition-colors duration-500 ${
                        isHighlighted ? 'text-foreground' : 'text-foreground/80'
                      }`}>
                        {step.title}
                      </h3>
                      
                      <p className={`text-sm leading-relaxed transition-colors duration-500 ${
                        isHighlighted ? 'text-muted-foreground' : 'text-muted-foreground/70'
                      }`}>
                        {step.description}
                      </p>
                    </div>
                    
                    {/* Art section */}
                    <div className={`flex-1 mt-4 flex items-end transition-all duration-500 ${
                      isHighlighted ? 'opacity-100' : 'opacity-60 group-hover:opacity-80'
                    }`}>
                      <div className="w-full h-[120px]">
                        <ArtComponent />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-center">
          <Button variant="outline" size="lg" className="text-lg px-12 py-6 h-auto bg-background border-2 border-transparent bg-clip-padding relative before:absolute before:inset-0 before:-z-10 before:m-[-2px] before:rounded-lg before:bg-gradient-to-r before:from-primary before:to-secondary hover:bg-muted/50" asChild>
            <a href="#contact">Discuss Your Operations</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Process;
