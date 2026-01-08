import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import SpaceshipAnimation from "./SpaceshipAnimation";

const methodologySteps = [
  {
    letter: "F",
    title: "Find",
    subtitle: "Discovery",
    description: "Identify bottlenecks, manual work, and operational friction that slow teams down.",
    color: "#ef4444", // Red
  },
  {
    letter: "A",
    title: "Automate",
    subtitle: "Implementation",
    description: "Replace repetitive and error-prone processes with reliable AI and workflow systems.",
    color: "#a855f7", // Purple
  },
  {
    letter: "S",
    title: "Scale",
    subtitle: "Growth",
    description: "Increase capacity and output without increasing headcount or complexity.",
    color: "#22c55e", // Green
  },
  {
    letter: "T",
    title: "Thrive",
    subtitle: "Sustainability",
    description: "Operate sustainably with stable systems that support long-term growth and resilience.",
    color: "#06b6d4", // Turquoise/Cyan
  },
];

// Floating particles background
const FloatingParticles = () => {
  const particles = Array.from({ length: 25 }, (_, i) => ({
    id: i,
    size: Math.random() * 3 + 1,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 15 + 10,
    delay: Math.random() * 5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-primary/15"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
          }}
          animate={{
            y: [0, -20, 0],
            x: [0, Math.random() * 10 - 5, 0],
            opacity: [0.15, 0.4, 0.15],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

const FastMethodology = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % methodologySteps.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.5, 1, 1, 0.5]);

  return (
    <section
      ref={containerRef}
      className="relative bg-muted text-foreground w-full py-20 md:py-28 overflow-hidden"
    >
      {/* Animated Background */}
      <motion.div className="absolute inset-0" style={{ y: backgroundY, opacity }}>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />

        {/* Animated mesh gradient */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-primary/8 blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-secondary/8 blur-3xl"
          animate={{
            x: [0, -40, 0],
            y: [0, 40, 0],
            scale: [1.1, 1, 1.1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Floating Particles */}
      <FloatingParticles />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Section Header with Illustration */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 mb-16">
            <motion.div
              className="flex-1"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <motion.span
                className="inline-block text-xs font-medium tracking-[0.4em] uppercase text-muted-foreground mb-4"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                The Framework
              </motion.span>

              {/* FAST title */}
              <div className="flex items-baseline gap-2 md:gap-3 mb-4">
                {methodologySteps.map((step, i) => (
                  <motion.span
                    key={step.letter}
                    className="text-4xl sm:text-5xl md:text-6xl font-black leading-none tracking-tight"
                    style={{
                      background: `linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--secondary)) 100%)`,
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 * i + 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {step.letter}
                  </motion.span>
                ))}
              </div>

              <motion.p
                className="text-sm md:text-base text-muted-foreground max-w-md leading-relaxed"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                A battle-tested framework that transforms operational chaos into scalable, sustainable systems.
              </motion.p>
            </motion.div>

            {/* Spaceship Illustration */}
            <motion.div
              className="hidden lg:block"
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <SpaceshipAnimation activeStep={activeIndex} />
            </motion.div>
          </div>

          {/* Horizontal Timeline */}
          <div className="relative">

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6">
              {methodologySteps.map((step, index) => {
                const isActive = activeIndex === index;
                
                return (
                  <motion.div
                    key={step.letter}
                    className="relative group cursor-pointer"
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.15 + 0.5, ease: "easeOut" }}
                  >
                    {/* Connecting Line (to next step) */}
                    {index < methodologySteps.length - 1 && (
                      <div 
                        className="absolute top-6 h-px hidden md:block z-0 pointer-events-none"
                        style={{ 
                          left: 'calc(50px)', 
                          width: 'calc(100% + 1.5rem - 48px)', // 1.5rem matches md:gap-6
                          background: 'rgba(255,255,255,0.05)',
                          transform: 'translateY(-0.5px)' // Center perfectly on the 1px line
                        }}
                      >
                        <svg className="w-full h-2 overflow-visible">
                          {isActive && (
                            <>
                              {/* Glowing Pulse Line */}
                              <motion.line
                                x1="0"
                                y1="1"
                                x2="100%"
                                y2="1"
                                stroke={step.color}
                                strokeWidth="2"
                                initial={{ pathLength: 0, opacity: 0 }}
                                animate={{ 
                                  pathLength: [0, 1], 
                                  opacity: [0, 1, 1, 0] 
                                }}
                                transition={{ 
                                  duration: 0.5, 
                                  delay: 1.5,
                                  ease: "easeInOut"
                                }}
                                style={{ 
                                  filter: `drop-shadow(0 0 8px ${step.color})`,
                                  strokeLinecap: "round"
                                }}
                              />
                              {/* Traveling Energy Ball */}
                              <motion.circle
                                r="3"
                                fill={step.color}
                                initial={{ cx: "0%", cy: 1, opacity: 0 }}
                                animate={{ 
                                  cx: ["0%", "100%"],
                                  opacity: [0, 1, 1, 0]
                                }}
                                transition={{ 
                                  duration: 0.5, 
                                  delay: 1.5,
                                  ease: "easeInOut"
                                }}
                                style={{ filter: `drop-shadow(0 0 6px ${step.color})` }}
                              />
                            </>
                          )}
                        </svg>
                      </div>
                    )}

                    {/* Timeline dot */}
                    <div className="relative mb-5 flex items-center justify-center w-12 h-12">
                      {/* Outer Glowing Ring */}
                      <motion.div
                        className="absolute inset-x-0 inset-y-0 rounded-full border border-current opacity-0"
                        animate={
                          isActive 
                            ? (index === methodologySteps.length - 1 
                                ? { scale: [1, 1.4, 1.8, 1], opacity: [0, 0.3, 0.6, 0] } // Special glow up for last circle
                                : { scale: [1, 1.4, 1], opacity: [0, 0.3, 0] }
                              )
                            : { scale: 1, opacity: 0 }
                        }
                        transition={{ 
                          duration: index === methodologySteps.length - 1 && isActive ? 0.5 : 1.5, 
                          repeat: index === methodologySteps.length - 1 ? 0 : Infinity,
                          delay: index === methodologySteps.length - 1 && isActive ? 1.5 : 0
                        }}
                        style={{ color: step.color }}
                      />

                      {/* Regular Pulse for active state (except during last step's glow up) */}
                      {isActive && index !== methodologySteps.length - 1 && (
                        <motion.div
                          className="absolute inset-x-0 inset-y-0 rounded-full border border-current opacity-0"
                          animate={{ scale: [1, 1.4, 1], opacity: [0, 0.2, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                          style={{ color: step.color }}
                        />
                      )}

                      <motion.div
                        className="w-12 h-12 rounded-full border-2 border-border bg-muted flex items-center justify-center relative z-10"
                        animate={{
                          borderColor: isActive ? step.color : "hsl(var(--border))",
                          backgroundColor: isActive ? `${step.color}20` : "hsl(var(--muted))",
                          scale: isActive ? 1.1 : 1,
                          boxShadow: isActive ? (
                            index === methodologySteps.length - 1 
                              ? [`0 0 20px ${step.color}30`, `0 0 40px ${step.color}60`, `0 0 20px ${step.color}30`] // Glow up boxShadow
                              : `0 0 20px ${step.color}30`
                          ) : "none",
                        }}
                        transition={
                          (index === methodologySteps.length - 1 && isActive) 
                            ? { duration: 0.5, delay: 1.5 } 
                            : { duration: 0.3 }
                        }
                      >
                        <motion.span
                          className="text-lg font-bold"
                          animate={{
                            color: isActive ? step.color : "hsl(var(--muted-foreground))",
                          }}
                          style={{
                            background: isActive 
                              ? "none" 
                              : `linear-gradient(135deg, hsl(var(--primary)), hsl(var(--secondary)))`,
                            WebkitBackgroundClip: isActive ? "none" : "text",
                            WebkitTextFillColor: isActive ? "currentColor" : "transparent",
                            backgroundClip: isActive ? "none" : "text",
                          }}
                        >
                          {step.letter}
                        </motion.span>
                      </motion.div>
                    </div>

                    {/* Content */}
                    <div className="space-y-2">
                      <div className="flex flex-col gap-1">
                        <h3 
                          className="text-lg md:text-xl font-bold transition-colors duration-300"
                          style={{ color: isActive ? step.color : "hsl(var(--foreground))" }}
                        >
                          {step.title}
                        </h3>
                        <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
                          {step.subtitle}
                        </span>
                      </div>

                      <motion.p
                        className="text-muted-foreground text-sm leading-relaxed"
                        animate={{
                          color: isActive ? "hsl(var(--foreground))" : "hsl(var(--muted-foreground))",
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        {step.description}
                      </motion.p>
                    </div>

                    {/* Hover/Active underline */}
                    <motion.div
                      className="absolute bottom-0 left-0 h-px"
                      style={{ background: `linear-gradient(to right, ${step.color}80, transparent)` }}
                      initial={{ width: 0 }}
                      animate={{ width: isActive ? "80%" : 0 }}
                      transition={{ duration: 0.4 }}
                    />
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Bottom tagline */}
          <motion.div
            className="mt-14 md:mt-20 text-center"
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
