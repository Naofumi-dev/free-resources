import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";

const methodologySteps = [
  {
    letter: "F",
    title: "Find",
    subtitle: "Discovery",
    description: "Identify bottlenecks, manual work, and operational friction that slow teams down.",
    accent: "from-primary to-primary/60",
  },
  {
    letter: "A",
    title: "Automate",
    subtitle: "Implementation",
    description: "Replace repetitive and error-prone processes with reliable AI and workflow systems.",
    accent: "from-secondary to-secondary/60",
  },
  {
    letter: "S",
    title: "Scale",
    subtitle: "Growth",
    description: "Increase capacity and output without increasing headcount or complexity.",
    accent: "from-primary to-secondary",
  },
  {
    letter: "T",
    title: "Thrive",
    subtitle: "Sustainability",
    description: "Operate sustainably with stable systems that support long-term growth and resilience.",
    accent: "from-secondary to-primary",
  },
];

const FastMethodology = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.5, 1, 1, 0.5]);

  return (
    <section
      ref={containerRef}
      className="relative bg-muted text-foreground w-full py-24 md:py-32 overflow-hidden"
    >
      {/* Subtle Background */}
      <motion.div className="absolute inset-0" style={{ y: backgroundY, opacity }}>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div
            className="mb-16 md:mb-24"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <motion.span
              className="inline-block text-xs font-medium tracking-[0.4em] uppercase text-muted-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              The Framework
            </motion.span>
            
            {/* FAST title - smaller and more refined */}
            <div className="flex items-baseline gap-2 md:gap-4 mb-6">
              {methodologySteps.map((step, i) => (
                <motion.span
                  key={step.letter}
                  className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-none tracking-tight"
                  style={{
                    background: `linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--secondary)) 100%)`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 * i + 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  {step.letter}
                </motion.span>
              ))}
            </div>

            <motion.p
              className="text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              A battle-tested framework that transforms operational chaos into scalable, sustainable systems.
            </motion.p>
          </motion.div>

          {/* Timeline Steps */}
          <div className="relative">
            {/* Vertical timeline line - visible on all screens */}
            <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-border" />
            
            {/* Animated progress line */}
            <motion.div
              className="absolute left-4 md:left-6 top-0 w-px bg-gradient-to-b from-primary to-secondary"
              style={{ height: "100%" }}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
            />

            <div className="space-y-12 md:space-y-16">
              {methodologySteps.map((step, index) => (
                <motion.div
                  key={step.letter}
                  className="relative pl-12 md:pl-16 group"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 + 0.5 }}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  {/* Timeline dot */}
                  <motion.div
                    className="absolute left-0 md:left-2 top-2 w-8 h-8 md:w-8 md:h-8 rounded-full border-2 border-border bg-muted flex items-center justify-center"
                    animate={{
                      borderColor: hoveredIndex === index ? "hsl(var(--primary))" : "hsl(var(--border))",
                      scale: hoveredIndex === index ? 1.1 : 1,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.span
                      className="text-xs font-bold"
                      style={{
                        background: `linear-gradient(135deg, hsl(var(--primary)), hsl(var(--secondary)))`,
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      {step.letter}
                    </motion.span>
                  </motion.div>

                  {/* Content */}
                  <div className="space-y-2">
                    <div className="flex items-baseline gap-3">
                      <h3 className="text-xl md:text-2xl font-bold text-foreground">
                        {step.title}
                      </h3>
                      <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
                        {step.subtitle}
                      </span>
                    </div>
                    
                    <motion.p 
                      className="text-muted-foreground text-sm md:text-base leading-relaxed max-w-xl"
                      animate={{
                        color: hoveredIndex === index ? "hsl(var(--foreground) / 0.8)" : undefined,
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      {step.description}
                    </motion.p>
                  </div>

                  {/* Subtle hover indicator */}
                  <motion.div
                    className="absolute left-12 md:left-16 -bottom-2 h-px bg-gradient-to-r from-primary/50 to-transparent"
                    initial={{ width: 0 }}
                    animate={{ width: hoveredIndex === index ? "60%" : 0 }}
                    transition={{ duration: 0.4 }}
                  />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom tagline */}
          <motion.div
            className="mt-16 md:mt-24 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <p className="text-muted-foreground/60 text-sm tracking-wide">
              From chaos to clarity — systematically.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FastMethodology;
