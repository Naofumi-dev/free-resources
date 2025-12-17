import { Search, FileText, Wrench, TrendingUp, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRef, useState, useEffect } from "react";

const steps = [
  {
    icon: Search,
    title: "Business Analysis",
    description: "Current processes are reviewed to identify automation opportunities and priorities."
  },
  {
    icon: FileText,
    title: "System Design",
    description: "A strategic roadmap is developed to outline the optimal system architecture."
  },
  {
    icon: Wrench,
    title: "Development",
    description: "Custom automation systems are built with precision and tested thoroughly."
  },
  {
    icon: TrendingUp,
    title: "Optimization & Training",
    description: "Systems are fine-tuned for performance and teams are trained on new workflows."
  },
  {
    icon: Rocket,
    title: "Deployment",
    description: "Systems are launched with ongoing monitoring to ensure reliable operation."
  }
];

const Process = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activeHighlight, setActiveHighlight] = useState(0);

  // Auto-cycling highlight effect
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveHighlight((prev) => (prev + 1) % steps.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const getGlowStyle = (cardRef: HTMLDivElement | null, index: number) => {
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
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How <span className="gradient-text">AI-Powered Operations</span> Are Built
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A structured 5-step process for reliable implementation
          </p>
        </div>

        {/* Process Cards Container */}
        <div 
          ref={containerRef}
          onMouseMove={handleMouseMove}
          className="relative mb-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {steps.map((step, index) => {
              const cardRef = useRef<HTMLDivElement>(null);
              const isHighlighted = index === activeHighlight;
              const Icon = step.icon;
              
              return (
                <div 
                  key={step.title}
                  ref={cardRef}
                  className={`relative p-6 rounded-xl transition-all duration-500 card-magnetic-glow cursor-pointer ${
                    isHighlighted 
                      ? 'bg-card ring-2 ring-primary/50 shadow-lg shadow-primary/20' 
                      : 'bg-card/80'
                  }`}
                  style={getGlowStyle(cardRef.current, index)}
                >
                  {/* Highlight gradient bar */}
                  <div 
                    className={`absolute top-0 left-0 right-0 h-1 rounded-t-xl bg-gradient-to-r from-primary to-secondary transition-opacity duration-500 ${
                      isHighlighted ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                  
                  {/* Content */}
                  <div className="flex flex-col h-full">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`p-2 rounded-lg transition-all duration-500 ${
                        isHighlighted 
                          ? 'bg-gradient-to-br from-primary/20 to-secondary/20' 
                          : 'bg-muted'
                      }`}>
                        <Icon className={`w-5 h-5 transition-colors duration-500 ${
                          isHighlighted ? 'text-primary' : 'text-muted-foreground'
                        }`} />
                      </div>
                      <span className={`text-sm font-bold transition-colors duration-500 ${
                        isHighlighted ? 'text-primary' : 'text-muted-foreground'
                      }`}>
                        Step {index + 1}
                      </span>
                    </div>
                    
                    <h3 className={`text-lg font-bold mb-2 transition-colors duration-500 ${
                      isHighlighted ? 'text-foreground' : 'text-foreground/80'
                    }`}>
                      {step.title}
                    </h3>
                    
                    <p className={`text-sm leading-relaxed transition-colors duration-500 ${
                      isHighlighted ? 'text-foreground/80' : 'text-muted-foreground'
                    }`}>
                      {step.description}
                    </p>
                  </div>
                  
                  {/* Active indicator glow */}
                  {isHighlighted && (
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/5 to-secondary/5 pointer-events-none" />
                  )}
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
