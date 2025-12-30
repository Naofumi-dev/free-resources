import { motion, useScroll, useTransform } from "framer-motion";
import { Search, Cog, TrendingUp, Sparkles, ArrowRight } from "lucide-react";
import { useRef } from "react";

const methodologySteps = [
  {
    letter: "F",
    title: "Find",
    description: "Identify bottlenecks, manual work, and operational friction that slow teams down.",
    icon: Search,
  },
  {
    letter: "A",
    title: "Automate",
    description: "Replace repetitive and error-prone processes with reliable AI and workflow systems.",
    icon: Cog,
  },
  {
    letter: "S",
    title: "Scale",
    description: "Increase capacity and output without increasing headcount or complexity.",
    icon: TrendingUp,
  },
  {
    letter: "T",
    title: "Thrive",
    description: "Operate sustainably with stable systems that support long-term growth and resilience.",
    icon: Sparkles,
  },
];

const FastMethodology = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section
      ref={containerRef}
      className="relative bg-foreground text-background w-full py-24 md:py-40 overflow-hidden"
    >
      {/* Dynamic Background */}
      <motion.div className="absolute inset-0" style={{ y: backgroundY }}>
        {/* Large gradient orbs */}
        <div className="absolute top-0 left-1/4 w-[800px] h-[800px] rounded-full bg-primary/20 blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] rounded-full bg-secondary/15 blur-[120px]" />
        
        {/* Animated particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-background/20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </motion.div>

      {/* Subtle grid overlay */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            className="mb-20 md:mb-32"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.span
              className="inline-block text-sm font-medium tracking-[0.3em] uppercase text-background/50 mb-6"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Our Methodology
            </motion.span>
            
            {/* Giant FAST letters */}
            <div className="flex items-baseline gap-2 md:gap-4 mb-8">
              {["F", "A", "S", "T"].map((letter, i) => (
                <motion.span
                  key={letter}
                  className="text-6xl sm:text-8xl md:text-9xl lg:text-[12rem] font-bold leading-none tracking-tight"
                  style={{
                    background: "linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--secondary)) 50%, hsl(var(--primary)) 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    backgroundSize: "200% 200%",
                  }}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 * i + 0.3 }}
                  animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                  }}
                  whileHover={{ scale: 1.05 }}
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            <motion.p
              className="text-xl md:text-2xl text-background/60 max-w-2xl leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              A battle-tested framework that transforms operational chaos into scalable, sustainable systems.
            </motion.p>
          </motion.div>

          {/* Steps - Horizontal Timeline on Desktop, Vertical on Mobile */}
          <div className="relative">
            {/* Desktop: Horizontal flowing line */}
            <div className="hidden lg:block absolute top-12 left-0 right-0 h-px bg-background/10">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary via-secondary to-primary"
                initial={{ width: "0%" }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
              />
            </div>

            {/* Steps */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8">
              {methodologySteps.map((step, index) => (
                <motion.div
                  key={step.letter}
                  className="relative group"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 + 0.5 }}
                >
                  {/* Step indicator dot */}
                  <motion.div
                    className="hidden lg:flex w-6 h-6 rounded-full bg-foreground border-2 border-primary items-center justify-center mb-8 relative z-10"
                    whileHover={{ scale: 1.3 }}
                  >
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </motion.div>

                  {/* Mobile: Number badge */}
                  <div className="lg:hidden flex items-center gap-4 mb-4">
                    <span className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                      {index + 1}
                    </span>
                    <ArrowRight className="w-4 h-4 text-background/30 rotate-90 lg:rotate-0" />
                  </div>

                  {/* Content */}
                  <div className="space-y-4">
                    {/* Letter + Title */}
                    <div className="flex items-baseline gap-3">
                      <span
                        className="text-4xl md:text-5xl font-bold"
                        style={{
                          background: "linear-gradient(135deg, hsl(var(--primary)), hsl(var(--secondary)))",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text",
                        }}
                      >
                        {step.letter}
                      </span>
                      <h3 className="text-2xl md:text-3xl font-semibold text-background">
                        {step.title}
                      </h3>
                    </div>

                    {/* Description */}
                    <p className="text-background/50 text-base md:text-lg leading-relaxed">
                      {step.description}
                    </p>

                    {/* Icon - subtle accent */}
                    <motion.div
                      className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-background/5 border border-background/10 mt-2"
                      whileHover={{ 
                        scale: 1.1, 
                        backgroundColor: "rgba(255,255,255,0.1)",
                        borderColor: "hsl(var(--primary))" 
                      }}
                    >
                      <step.icon className="w-5 h-5 text-primary" />
                    </motion.div>
                  </div>

                  {/* Connector line for mobile */}
                  {index < methodologySteps.length - 1 && (
                    <motion.div
                      className="lg:hidden absolute left-5 top-14 w-px h-[calc(100%+2rem)] bg-gradient-to-b from-primary/50 to-transparent"
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.15 + 0.7 }}
                      style={{ transformOrigin: "top" }}
                    />
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom accent line */}
          <motion.div
            className="mt-20 md:mt-32 h-px bg-gradient-to-r from-transparent via-background/20 to-transparent"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 1 }}
          />
        </div>
      </div>
    </section>
  );
};

export default FastMethodology;
