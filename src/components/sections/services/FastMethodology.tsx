import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, Zap, TrendingUp, Sparkles } from "lucide-react";

const steps = [
  {
    letter: "F",
    title: "Find",
    icon: Search,
    description: "We start by auditing your current operations to identify bottlenecks, redundant manual work, and hidden friction points that slow your team down.",
    color: "#ef4444", // Red
  },
  {
    letter: "A",
    title: "Automate",
    icon: Zap,
    description: "We design and implement custom AI-powered workflows that handle repetitive tasks reliably, freeing your human talent for higher-value work.",
    color: "#a855f7", // Purple
  },
  {
    letter: "S",
    title: "Scale",
    icon: TrendingUp,
    description: "With stable foundations, we help you increase output and capacity without linearly increasing headcount or operational complexity.",
    color: "#22c55e", // Green
  },
  {
    letter: "T",
    title: "Thrive",
    icon: Sparkles,
    description: "The result is a resilient, autonomous ecosystem that supports sustainable growth and allows your business to thrive in any market condition.",
    color: "#06b6d4", // Turquoise/Cyan
  }
];

const WorkflowIllustration = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % steps.length);
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  const activeStep = activeIndex;

  return (
    <div className="relative w-full flex items-center justify-center">
      {/* Background Glows */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 blur-[100px] pointer-events-none transition-colors duration-1000"
        style={{ backgroundColor: `${steps[activeStep].color}15` }}
      />
      
      <svg viewBox="0 100 800 200" className="text-slate-400 overflow-visible w-full max-w-4xl">
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Connecting Lines */}
        <g>
          {steps.map((_, i) => {
            if (i === steps.length - 1) return null;
            const x1 = 150 + i * 166;
            const x2 = 150 + (i + 1) * 166;
            const isActive = i === activeStep;

            return (
              <g key={`line-${i}`}>
                {/* Base Line */}
                <line
                  x1={x1 + 35}
                  y1="200"
                  x2={x2 - 35}
                  y2="200"
                  stroke="currentColor"
                  strokeWidth="1"
                  className="opacity-10"
                />
                
                {/* Glowing Connection Pulse */}
                {isActive && (
                  <motion.line
                    x1={x1 + 38}
                    y1="200"
                    x2={x2 - 38}
                    y2="200"
                    stroke={steps[i].color}
                    strokeWidth="3"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: [0, 1, 1, 1] }}
                    transition={{ 
                      duration: 0.6, 
                      delay: 0.8, // Start pulse after the step has been active for a bit (within 1.5s cycle)
                      ease: "linear"
                    }}
                    style={{ 
                      filter: "drop-shadow(0 0 8px currentColor)",
                      strokeLinecap: "round"
                    }}
                  />
                )}
                
                {/* Traveling Energy Ball */}
                {isActive && (
                  <motion.circle
                    r="3"
                    fill={steps[i].color}
                    initial={{ cx: x1 + 38, cy: 200, opacity: 0 }}
                    animate={{ 
                      cx: [x1 + 38, x2 - 38],
                      opacity: [0, 1, 1, 0]
                    }}
                    transition={{ 
                      duration: 0.6, 
                      delay: 0.8,
                      ease: "linear"
                    }}
                    style={{ filter: "drop-shadow(0 0 6px currentColor)" }}
                  />
                )}
              </g>
            );
          })}
        </g>

        {/* Nodes (Steps) */}
        {steps.map((step, i) => {
          const x = 150 + i * 166;
          const y = 200;
          const isActive = i === activeStep;

          return (
            <g key={step.letter} transform={`translate(${x}, ${y})`}>
              {/* Outer Ring */}
              <motion.circle
                r="38"
                fill="transparent"
                stroke={isActive ? step.color : "currentColor"}
                strokeWidth="1"
                className={isActive ? "opacity-30" : "opacity-5"}
                animate={isActive ? { scale: [1, 1.1, 1] } : {}}
                transition={{ duration: 2, repeat: Infinity }}
              />

              {/* Core Circle */}
              <motion.circle
                r="30"
                fill={isActive ? step.color : "hsl(var(--muted)/0.1)"}
                initial={false}
                animate={{ 
                  fill: isActive ? step.color : "hsl(var(--muted)/0.1)",
                  scale: isActive ? 1.05 : 1
                }}
                className="transition-colors duration-500"
              />

              {/* Step Initial (Visible when inactive) */}
              <motion.text
                y="6"
                textAnchor="middle"
                className="text-2xl font-bold fill-muted-foreground/30 pointer-events-none select-none"
                initial={false}
                animate={{ 
                  opacity: isActive ? 0 : 1,
                  scale: isActive ? 0.5 : 1
                }}
              >
                {step.letter}
              </motion.text>

              {/* Icon (Visible when active) */}
              <motion.g
                initial={false}
                animate={{ 
                  opacity: isActive ? 1 : 0,
                  scale: isActive ? 1 : 0.5
                }}
              >
                <step.icon 
                  x="-12" 
                  y="-12" 
                  width="24" 
                  height="24" 
                  className="text-white"
                  style={{ filter: "drop-shadow(0 0 8px rgba(255,255,255,0.4))" }}
                />
                
                {/* Floating Micro-Particles for active state */}
                {isActive && [0, 1, 2].map((p) => (
                  <motion.circle
                    key={p}
                    r="1.5"
                    fill="white"
                    animate={{ 
                      x: [0, (p - 1) * 20, 0],
                      y: [0, -40 - p * 10, 0],
                      opacity: [0, 0.8, 0]
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity, 
                      delay: p * 0.4 
                    }}
                  />
                ))}
              </motion.g>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

const FastMethodology = () => {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden bg-background">
      <div className="container mx-auto px-6 relative z-10">
        {/* Centered Header */}
        <div className="text-center max-w-4xl mx-auto">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="px-4 py-1.5 border border-primary/20 bg-primary/5 rounded-full text-primary font-mono text-[10px] font-semibold tracking-[0.4em] uppercase mb-8 inline-block"
          >
            The Framework
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-7xl font-bold mb-8 tracking-tight"
          >
            The <span className="gradient-text">FAST</span> approach.
          </motion.h2>
        </div>

        {/* Large Full-Width Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="w-full"
        >
          <WorkflowIllustration />
        </motion.div>

        {/* 4 Columns for FAST */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {steps.map((step, i) => (
            <motion.div 
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 
                  className="text-xl font-bold transition-colors"
                  style={{ color: 'inherit' }}
                >
                  {step.title}
                </h3>
                <div 
                  className="p-2 rounded-lg"
                  style={{ backgroundColor: `${step.color}10` }}
                >
                  <step.icon 
                    className="w-5 h-5" 
                    style={{ color: step.color }}
                  />
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed font-light">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Centered Subtext */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto p-12 rounded-3xl border border-primary/10 bg-primary/[0.02] backdrop-blur-sm relative overflow-hidden group"
        >
          {/* Subtle Background Accent */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-50 transition-opacity duration-1000" />
          
          <div className="space-y-6 text-lg md:text-xl text-muted-foreground font-light leading-relaxed relative z-10">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              Automation is not a one-time setup; it's a phase-driven evolution. 
              Our framework ensures that technology serves your operations, not the other way around.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              By systematically finding friction before applying code, we ensure that every automation 
              step is intentional, measurable, and built to scale with your business's unique trajectory.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FastMethodology;
