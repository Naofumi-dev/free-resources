import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";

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

// Animated floating particles component
const FloatingParticles = () => {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 20 + 15,
    delay: Math.random() * 5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-primary/20"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 20 - 10, 0],
            opacity: [0.2, 0.6, 0.2],
            scale: [1, 1.2, 1],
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

// Animated workflow illustration
const WorkflowIllustration = ({ hoveredIndex }: { hoveredIndex: number | null }) => {
  const nodes = [
    { x: 60, y: 80, label: "F", active: hoveredIndex === 0 },
    { x: 140, y: 140, label: "A", active: hoveredIndex === 1 },
    { x: 100, y: 220, label: "S", active: hoveredIndex === 2 },
    { x: 160, y: 300, label: "T", active: hoveredIndex === 3 },
  ];

  const connections = [
    { from: 0, to: 1 },
    { from: 1, to: 2 },
    { from: 2, to: 3 },
  ];

  return (
    <div className="relative w-full h-full min-h-[400px]">
      <svg className="w-full h-full" viewBox="0 0 220 380">
        {/* Animated grid lines */}
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
            <stop offset="50%" stopColor="hsl(var(--secondary))" stopOpacity="0.5" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="nodeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--primary))" />
            <stop offset="100%" stopColor="hsl(var(--secondary))" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Background decorative circles */}
        <motion.circle
          cx="110"
          cy="190"
          r="120"
          fill="none"
          stroke="url(#lineGradient)"
          strokeWidth="0.5"
          strokeDasharray="8 4"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "110px 190px" }}
        />
        <motion.circle
          cx="110"
          cy="190"
          r="80"
          fill="none"
          stroke="url(#lineGradient)"
          strokeWidth="0.5"
          strokeDasharray="4 8"
          animate={{ rotate: -360 }}
          transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "110px 190px" }}
        />

        {/* Connection lines */}
        {connections.map((conn, i) => {
          const from = nodes[conn.from];
          const to = nodes[conn.to];
          const isActive = from.active || to.active;
          
          return (
            <motion.line
              key={i}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke="url(#lineGradient)"
              strokeWidth={isActive ? 2 : 1}
              strokeDasharray="6 3"
              animate={{
                strokeDashoffset: [0, -18],
                opacity: isActive ? 1 : 0.4,
              }}
              transition={{
                strokeDashoffset: { duration: 1.5, repeat: Infinity, ease: "linear" },
                opacity: { duration: 0.3 },
              }}
            />
          );
        })}

        {/* Data flow particles along lines */}
        {connections.map((conn, i) => {
          const from = nodes[conn.from];
          const to = nodes[conn.to];
          return (
            <motion.circle
              key={`particle-${i}`}
              r="3"
              fill="hsl(var(--primary))"
              filter="url(#glow)"
              animate={{
                cx: [from.x, to.x],
                cy: [from.y, to.y],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2,
                delay: i * 0.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          );
        })}

        {/* Main nodes */}
        {nodes.map((node, i) => (
          <g key={i}>
            {/* Outer pulse ring */}
            <motion.circle
              cx={node.x}
              cy={node.y}
              r="24"
              fill="none"
              stroke="url(#nodeGradient)"
              strokeWidth="1"
              animate={{
                r: node.active ? [24, 32, 24] : 24,
                opacity: node.active ? [0.8, 0.2, 0.8] : 0.3,
              }}
              transition={{
                duration: 1.5,
                repeat: node.active ? Infinity : 0,
                ease: "easeInOut",
              }}
            />
            
            {/* Node circle */}
            <motion.circle
              cx={node.x}
              cy={node.y}
              r="18"
              fill="hsl(var(--muted))"
              stroke="url(#nodeGradient)"
              strokeWidth="2"
              filter={node.active ? "url(#glow)" : undefined}
              animate={{
                scale: node.active ? 1.15 : 1,
              }}
              transition={{ duration: 0.3 }}
              style={{ transformOrigin: `${node.x}px ${node.y}px` }}
            />
            
            {/* Node letter */}
            <text
              x={node.x}
              y={node.y}
              textAnchor="middle"
              dominantBaseline="central"
              className="text-sm font-bold fill-foreground"
            >
              {node.label}
            </text>
          </g>
        ))}

        {/* Orbiting elements */}
        {[0, 1, 2].map((i) => (
          <motion.circle
            key={`orbit-${i}`}
            cx="0"
            cy="0"
            r="4"
            fill="hsl(var(--secondary))"
            opacity={0.6}
            animate={{
              cx: [110 + Math.cos(i * 2.1) * 100, 110 + Math.cos(i * 2.1 + Math.PI) * 100],
              cy: [190 + Math.sin(i * 2.1) * 100, 190 + Math.sin(i * 2.1 + Math.PI) * 100],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "linear",
              repeatType: "reverse",
            }}
          />
        ))}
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
      className="relative bg-muted text-foreground w-full py-24 md:py-32 overflow-hidden"
    >
      {/* Animated Background */}
      <motion.div className="absolute inset-0" style={{ y: backgroundY, opacity }}>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
        
        {/* Animated mesh gradient */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-secondary/10 blur-3xl"
          animate={{
            x: [0, -40, 0],
            y: [0, 40, 0],
            scale: [1.1, 1, 1.1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Floating particles */}
      <FloatingParticles />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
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
            
            {/* FAST title */}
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

          {/* Main content with illustration */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Timeline Steps */}
            <div className="relative order-2 lg:order-1">
              {/* Vertical timeline line */}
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

            {/* Animated Illustration */}
            <motion.div
              className="relative order-1 lg:order-2 hidden lg:block"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <WorkflowIllustration hoveredIndex={hoveredIndex} />
            </motion.div>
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
