import { Search, FileText, Wrench, TrendingUp, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRef, useState } from "react";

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
    return { "--glow-x": `${relativeX}%`, "--glow-y": `${relativeY}%`, "--glow-intensity": intensity } as React.CSSProperties;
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

        {/* Timeline Container */}
        <div 
          ref={containerRef}
          onMouseMove={handleMouseMove}
          className="relative mb-12"
        >
          {/* Horizontal connecting line - desktop (centered on circles) */}
          <div className="hidden lg:block absolute top-8 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-primary via-secondary to-primary" />
          
          {/* Vertical connecting line - mobile/tablet */}
          <div className="lg:hidden absolute top-0 bottom-0 left-8 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary" />

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
            {steps.map((step, index) => {
              const cardRef = useRef<HTMLDivElement>(null);
              return (
                <div 
                  key={step.title}
                  className="relative pl-20 lg:pl-0"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Step number circle - positioned on the timeline */}
                  <div className="absolute left-0 lg:left-1/2 lg:-translate-x-1/2 top-0 lg:top-0">
                    <div className="relative">
                      {/* Outer glow ring */}
                      <div className="absolute inset-0 w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 animate-pulse" />
                      {/* Main circle */}
                      <div className="relative w-16 h-16 rounded-full bg-card border-2 border-primary flex items-center justify-center shadow-lg">
                        <step.icon className="w-7 h-7 text-primary" />
                      </div>
                      {/* Step number badge */}
                      <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center text-xs font-bold text-primary-foreground">
                        {index + 1}
                      </div>
                    </div>
                  </div>

                  {/* Card content */}
                  <div 
                    ref={cardRef}
                    className="lg:mt-24 bg-card p-6 rounded-2xl card-magnetic-glow"
                    style={getGlowStyle(cardRef.current)}
                  >
                    <h3 className="text-lg font-bold mb-2 text-center lg:text-center">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed text-center lg:text-center">{step.description}</p>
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
