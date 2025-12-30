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
      className="relative bg-foreground text-background w-full py-32 md:py-48 overflow-hidden"
    >
      {/* Dynamic Background */}
      <motion.div className="absolute inset-0" style={{ y: backgroundY, opacity }}>
        {/* Gradient mesh */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
        
        {/* Flowing gradient orbs */}
        <motion.div 
          className="absolute -top-1/4 -left-1/4 w-[80vw] h-[80vw] rounded-full"
          style={{
            background: "radial-gradient(circle, hsl(var(--primary) / 0.15) 0%, transparent 70%)",
          }}
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute -bottom-1/4 -right-1/4 w-[60vw] h-[60vw] rounded-full"
          style={{
            background: "radial-gradient(circle, hsl(var(--secondary) / 0.12) 0%, transparent 70%)",
          }}
          animate={{
            x: [0, -80, 0],
            y: [0, -40, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>

      {/* Noise texture overlay */}
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            className="mb-24 md:mb-40"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <motion.span
              className="inline-block text-xs font-medium tracking-[0.4em] uppercase text-background/40 mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              The Framework
            </motion.span>
            
            {/* Giant FAST letters with enhanced styling */}
            <div className="relative">
              <div className="flex items-baseline gap-1 md:gap-3 lg:gap-6">
                {methodologySteps.map((step, i) => (
                  <motion.div
                    key={step.letter}
                    className="relative cursor-pointer"
                    onMouseEnter={() => setHoveredIndex(i)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    initial={{ opacity: 0, y: 80 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.15 * i + 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <motion.span
                      className="text-7xl sm:text-[8rem] md:text-[10rem] lg:text-[14rem] xl:text-[18rem] font-black leading-[0.8] tracking-tighter block"
                      style={{
                        background: `linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--secondary)) 50%, hsl(var(--primary)) 100%)`,
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                        backgroundSize: "200% 200%",
                      }}
                      animate={{
                        backgroundPosition: hoveredIndex === i 
                          ? ["0% 50%", "100% 50%"] 
                          : "0% 50%",
                        scale: hoveredIndex === i ? 1.05 : 1,
                      }}
                      transition={{ 
                        backgroundPosition: { duration: 0.8 },
                        scale: { duration: 0.3 }
                      }}
                    >
                      {step.letter}
                    </motion.span>
                    
                    {/* Glow effect on hover */}
                    <motion.div
                      className="absolute inset-0 blur-3xl -z-10"
                      style={{
                        background: `linear-gradient(135deg, hsl(var(--primary) / 0.3), hsl(var(--secondary) / 0.3))`,
                      }}
                      animate={{
                        opacity: hoveredIndex === i ? 0.6 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.p
              className="text-lg md:text-xl lg:text-2xl text-background/50 max-w-3xl leading-relaxed mt-8 md:mt-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              A battle-tested framework that transforms operational chaos into scalable, sustainable systems.
            </motion.p>
          </motion.div>

          {/* Steps - Modern minimal layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-background/10 rounded-2xl overflow-hidden">
            {methodologySteps.map((step, index) => (
              <motion.div
                key={step.letter}
                className="relative bg-foreground p-8 md:p-10 group cursor-pointer"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 + 0.5 }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Hover background */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Step number */}
                <motion.span 
                  className="text-background/20 text-sm font-mono tracking-wider mb-6 block relative z-10"
                  animate={{
                    color: hoveredIndex === index ? "hsl(var(--primary))" : undefined,
                  }}
                >
                  0{index + 1}
                </motion.span>

                {/* Letter + Title */}
                <div className="relative z-10 mb-4">
                  <div className="flex items-baseline gap-2">
                    <motion.span
                      className="text-5xl md:text-6xl font-black"
                      style={{
                        background: `linear-gradient(135deg, hsl(var(--primary)), hsl(var(--secondary)))`,
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                      animate={{
                        scale: hoveredIndex === index ? 1.1 : 1,
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      {step.letter}
                    </motion.span>
                    <span className="text-2xl md:text-3xl font-bold text-background">
                      {step.title}
                    </span>
                  </div>
                  <span className="text-xs uppercase tracking-[0.2em] text-background/30 mt-1 block">
                    {step.subtitle}
                  </span>
                </div>

                {/* Description */}
                <p className="text-background/50 text-sm md:text-base leading-relaxed relative z-10">
                  {step.description}
                </p>

                {/* Bottom accent line */}
                <motion.div
                  className={`absolute bottom-0 left-0 h-[2px] bg-gradient-to-r ${step.accent}`}
                  initial={{ width: "0%" }}
                  animate={{ width: hoveredIndex === index ? "100%" : "0%" }}
                  transition={{ duration: 0.4 }}
                />
              </motion.div>
            ))}
          </div>

          {/* Bottom tagline */}
          <motion.div
            className="mt-20 md:mt-28 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <p className="text-background/30 text-sm md:text-base tracking-wide">
              From chaos to clarity — systematically.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FastMethodology;
