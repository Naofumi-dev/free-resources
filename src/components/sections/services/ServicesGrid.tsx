import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useRef } from "react";

export interface Service {
  title: string;
  description: string;
  features: string[];
  projects: {
    title: string;
    description: string;
    image: string;
  }[];
  partnershipNote?: string;
}

interface ServicesGridProps {
  services: Service[];
  onSelectService: (service: Service) => void;
}

const ServicesGrid = ({ services, onSelectService }: ServicesGridProps) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const getCardGlowStyle = (index: number) => {
    if (hoveredIndex !== index) {
      return {
        "--glow-opacity": 0,
      } as React.CSSProperties;
    }

    const card = cardRefs.current[index];
    if (!card || !containerRef.current) return { "--glow-opacity": 0 } as React.CSSProperties;

    const rect = card.getBoundingClientRect();
    const containerRect = containerRef.current.getBoundingClientRect();

    const cardCenterX = rect.left - containerRect.left + rect.width / 2;
    const cardCenterY = rect.top - containerRect.top + rect.height / 2;

    const distance = Math.sqrt(Math.pow(mousePos.x - cardCenterX, 2) + Math.pow(mousePos.y - cardCenterY, 2));
    const maxDistance = 450;
    const intensity = Math.max(0, 1 - distance / maxDistance);

    const relativeX = ((mousePos.x - (rect.left - containerRect.left)) / rect.width) * 100;
    const relativeY = ((mousePos.y - (rect.top - containerRect.top)) / rect.height) * 100;

    return {
      "--glow-x": `${relativeX}%`,
      "--glow-y": `${relativeY}%`,
      "--glow-opacity": intensity * 0.15,
    } as React.CSSProperties;
  };

  return (
    <section className="py-24 md:py-32 bg-background relative z-10">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mb-24">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-primary font-mono text-xs font-semibold tracking-[0.4em] uppercase mb-6 block"
          >
            Capabilities
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl lg:text-6xl font-bold mb-8 tracking-tight"
          >
            Designed to <span className="gradient-text">scale</span> with you.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground max-w-2xl font-light"
          >
            A modular system of interconnected services designed to solve deep operational friction 
            and support long-term sustainability.
          </motion.p>
        </div>

        <div ref={containerRef} onMouseMove={handleMouseMove} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const isAI = service.title === "AI Powered Automations";
            
            return (
              <motion.div
                key={service.title}
                ref={(el) => (cardRefs.current[index] = el)}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -8 }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={getCardGlowStyle(index)}
                className={`flex flex-col h-full bg-card/40 backdrop-blur-md border rounded-[2.5rem] p-10 transition-all duration-300 relative group overflow-hidden ${
                  isAI ? "border-primary/30 shadow-[0_0_40px_rgba(var(--primary),0.1)]" : "border-border/50 shadow-sm hover:shadow-2xl"
                }`}
              >
                {/* Magnetic glow effect */}
                <div
                  className="absolute inset-0 rounded-[2.5rem] pointer-events-none transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(800px circle at var(--glow-x, 50%) var(--glow-y, 50%), hsl(var(--primary) / var(--glow-opacity, 0)), transparent 40%)`,
                  }}
                />

                {/* Card border glow mask */}
                <div
                  className="absolute inset-0 rounded-[2.5rem] pointer-events-none transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(600px circle at var(--glow-x, 50%) var(--glow-y, 50%), hsl(var(--primary) / calc(var(--glow-opacity, 0) * 0.8)), transparent 40%)`,
                    padding: "1.5px",
                    mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                    maskComposite: "xor",
                    WebkitMaskComposite: "xor",
                  }}
                />

                {/* Decorative gradients for AI core */}
                {isAI && (
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full -mr-10 -mt-10 blur-2xl" />
                )}

                <div className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono text-primary/40">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {isAI && (
                      <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] uppercase tracking-widest font-bold rounded-full">
                        Core Foundation
                      </span>
                    )}
                  </div>
                  <h3 className="text-2xl  font-bold mb-4 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed font-light line-clamp-3">
                    {service.description}
                  </p>
                </div>

                <div className="mt-auto">
                  <Button 
                    variant={isAI ? "hero" : "outline"} 
                    className="w-full h-10 rounded-2xl mb-10 text-base font-semibold group/btn"
                    onClick={() => onSelectService(service)}
                  >
                    Read More
                    <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>

                  <div className="space-y-4">
                    <p className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground/60">
                      Key Capabilities
                    </p>
                    <ul className="space-y-3">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <div className="mt-1 w-4 h-4 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <Check className="w-2.5 h-2.5 text-primary" />
                          </div>
                          <span className="text-sm text-foreground/80 font-light">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
