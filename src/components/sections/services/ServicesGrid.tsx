import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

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

  return (
    <section className="py-24 md:py-32 bg-background relative z-10">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-6 tracking-tight"
          >
            Capabilities that <span className="gradient-text">scale</span> with you.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground max-w-2xl"
          >
            A modular system of interconnected services designed to solve deep operational friction 
            and support long-term sustainability.
          </motion.p>
        </div>

        <div className="border-t border-border/50">
          {services.map((service, index) => {
            const isAI = service.title === "AI Powered Automations";
            const isHovered = hoveredIndex === index;
            
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => onSelectService(service)}
                className="group relative border-b border-border/50 py-8 md:py-12 cursor-pointer overflow-hidden"
              >
                {/* Background high-tech hover effect */}
                <motion.div 
                  className="absolute inset-x-0 top-0 h-full bg-primary/[0.02] -z-10"
                  initial={{ scaleY: 0, originY: 0 }}
                  animate={{ scaleY: isHovered ? 1 : 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                />

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-mono text-primary/40">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {isAI && (
                        <span className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] uppercase tracking-widest font-bold rounded">
                          Core
                        </span>
                      )}
                    </div>
                    <h3 className={`text-2xl md:text-4xl font-bold transition-all duration-300 ${
                      isHovered ? "text-primary translate-x-2" : "text-foreground"
                    }`}>
                      {service.title}
                    </h3>
                  </div>

                  <div className="flex-1 max-w-xl">
                    <p className={`text-muted-foreground transition-all duration-500 line-clamp-2 md:line-clamp-none ${
                      isHovered ? "opacity-100" : "opacity-60"
                    }`}>
                      {service.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                     <div className={`w-10 h-10 rounded-full border border-border/50 flex items-center justify-center transition-all duration-300 ${
                       isHovered ? "bg-primary border-primary text-primary-foreground rotate-90" : "bg-transparent"
                     }`}>
                       {isHovered ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                     </div>
                  </div>
                </div>

                {/* Expanded content logic could go here if we didn't use modals, but keeping modals as requested */}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
