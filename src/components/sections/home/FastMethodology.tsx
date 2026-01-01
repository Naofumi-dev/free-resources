import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";

const methodologySteps = [
  {
    letter: "F",
    title: "Find",
    subtitle: "Discovery",
    description: "Identify bottlenecks, manual work, and operational friction that slow teams down.",
  },
  {
    letter: "A",
    title: "Automate",
    subtitle: "Implementation",
    description: "Replace repetitive and error-prone processes with reliable AI and workflow systems.",
  },
  {
    letter: "S",
    title: "Scale",
    subtitle: "Growth",
    description: "Increase capacity and output without increasing headcount or complexity.",
  },
  {
    letter: "T",
    title: "Thrive",
    subtitle: "Sustainability",
    description: "Operate sustainably with stable systems that support long-term growth and resilience.",
  },
];

// Compact animated circuit illustration
const CircuitIllustration = ({ activeStep }: { activeStep: number | null }) => {
  return (
    <div className="relative w-full max-w-xs mx-auto">
      <svg viewBox="0 0 200 200" className="w-full h-auto">
        <defs>
          <linearGradient id="circuitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--primary))" />
            <stop offset="100%" stopColor="hsl(var(--secondary))" />
          </linearGradient>
          <filter id="circuitGlow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Central rotating ring */}
        <motion.circle
          cx="100"
          cy="100"
          r="70"
          fill="none"
          stroke="hsl(var(--border))"
          strokeWidth="1"
          strokeDasharray="4 6"
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "100px 100px" }}
        />

        {/* Animated pulse ring */}
        <motion.circle
          cx="100"
          cy="100"
          r="50"
          fill="none"
          stroke="url(#circuitGradient)"
          strokeWidth="1"
          animate={{
            r: [50, 60, 50],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Four step nodes positioned in a square */}
        {[0, 1, 2, 3].map((i) => {
          const angle = (i * 90 - 45) * (Math.PI / 180);
          const cx = 100 + Math.cos(angle) * 55;
          const cy = 100 + Math.sin(angle) * 55;
          const isActive = activeStep === i;
          const letters = ["F", "A", "S", "T"];

          return (
            <g key={i}>
              {/* Connection line to center */}
              <motion.line
                x1="100"
                y1="100"
                x2={cx}
                y2={cy}
                stroke="url(#circuitGradient)"
                strokeWidth={isActive ? 2 : 1}
                strokeDasharray="3 3"
                animate={{
                  strokeDashoffset: [0, -12],
                  opacity: isActive ? 0.8 : 0.3,
                }}
                transition={{
                  strokeDashoffset: { duration: 1, repeat: Infinity, ease: "linear" },
                  opacity: { duration: 0.3 },
                }}
              />

              {/* Node outer ring */}
              <motion.circle
                cx={cx}
                cy={cy}
                r="18"
                fill="none"
                stroke="url(#circuitGradient)"
                strokeWidth="1"
                animate={{
                  r: isActive ? [18, 22, 18] : 18,
                  opacity: isActive ? [0.8, 0.3, 0.8] : 0.2,
                }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Node circle */}
              <motion.circle
                cx={cx}
                cy={cy}
                r="14"
                fill="hsl(var(--muted))"
                stroke="url(#circuitGradient)"
                strokeWidth={isActive ? 2 : 1}
                filter={isActive ? "url(#circuitGlow)" : undefined}
                animate={{ scale: isActive ? 1.1 : 1 }}
                transition={{ duration: 0.3 }}
                style={{ transformOrigin: `${cx}px ${cy}px` }}
              />

              {/* Node letter */}
              <text
                x={cx}
                y={cy}
                textAnchor="middle"
                dominantBaseline="central"
                className="text-xs font-bold fill-foreground"
              >
                {letters[i]}
              </text>
            </g>
          );
        })}

        {/* Center dot */}
        <motion.circle
          cx="100"
          cy="100"
          r="6"
          fill="url(#circuitGradient)"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.8, 1, 0.8],
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Orbiting data particle */}
        <motion.circle
          r="3"
          fill="hsl(var(--primary))"
          filter="url(#circuitGlow)"
          animate={{
            cx: [100 + 55, 100, 100 - 55, 100, 100 + 55],
            cy: [100, 100 - 55, 100, 100 + 55, 100],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </svg>
    </div>
  );
};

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
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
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
                className="text-sm md:text-base text-muted-foreground max-w-md leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                A battle-tested framework that transforms operational chaos into scalable, sustainable systems.
              </motion.p>
            </motion.div>

            {/* Compact Illustration */}
            <motion.div
              className="hidden lg:block"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <CircuitIllustration activeStep={hoveredIndex} />
            </motion.div>
          </div>

          {/* Horizontal Timeline */}
          <div className="relative">
            {/* Horizontal line */}
            <div className="absolute top-6 left-0 right-0 h-px bg-border hidden md:block" />

            {/* Animated progress line */}
            <motion.div
              className="absolute top-6 left-0 h-px bg-gradient-to-r from-primary to-secondary hidden md:block"
              style={{ width: "100%" }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
            />

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6">
              {methodologySteps.map((step, index) => (
                <motion.div
                  key={step.letter}
                  className="relative group cursor-pointer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.5 }}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  {/* Timeline dot */}
                  <motion.div
                    className="w-12 h-12 rounded-full border-2 border-border bg-muted flex items-center justify-center mb-5"
                    animate={{
                      borderColor: hoveredIndex === index ? "hsl(var(--primary))" : "hsl(var(--border))",
                      scale: hoveredIndex === index ? 1.1 : 1,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.span
                      className="text-lg font-bold"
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
                    <div className="flex flex-col gap-1">
                      <h3 className="text-lg md:text-xl font-bold text-foreground">
                        {step.title}
                      </h3>
                      <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
                        {step.subtitle}
                      </span>
                    </div>

                    <motion.p
                      className="text-muted-foreground text-sm leading-relaxed"
                      animate={{
                        color: hoveredIndex === index ? "hsl(var(--foreground) / 0.8)" : undefined,
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      {step.description}
                    </motion.p>
                  </div>

                  {/* Hover underline */}
                  <motion.div
                    className="absolute bottom-0 left-0 h-px bg-gradient-to-r from-primary/50 to-transparent"
                    initial={{ width: 0 }}
                    animate={{ width: hoveredIndex === index ? "80%" : 0 }}
                    transition={{ duration: 0.4 }}
                  />
                </motion.div>
              ))}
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
