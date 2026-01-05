import { motion } from "framer-motion";
import { Handshake, Lightbulb, TrendingUp, Puzzle, Building } from "lucide-react";

const differentiators = [
  {
    icon: Handshake,
    title: "Partner-first mindset",
    description: "We work with you, not just for you. Your challenges become our challenges.",
  },
  {
    icon: Lightbulb,
    title: "Solution-driven approach",
    description: "We solve problems first, then choose the right tools — not the other way around.",
  },
  {
    icon: TrendingUp,
    title: "Sustainability focus",
    description: "We build for long-term success, not short-term wins that create future problems.",
  },
  {
    icon: Puzzle,
    title: "Multi-service capability",
    description: "Operations support across automation, development, marketing, and beyond.",
  },
  {
    icon: Building,
    title: "Real-world understanding",
    description: "We understand how businesses actually operate, not just the technology layer.",
  },
];

// Abstract differentiation illustration
const DifferentiatorIllustration = () => {
  return (
    <div className="relative w-full max-w-xs aspect-square mx-auto">
      {/* Central element */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-2xl bg-primary flex items-center justify-center"
        animate={{ rotate: [0, 5, -5, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      >
        <motion.div
          className="w-6 h-6 rounded-lg bg-primary-foreground"
          animate={{ scale: [1, 0.8, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>

      {/* Orbiting differentiator icons */}
      {differentiators.slice(0, 4).map((item, i) => {
        const angle = (i * 90 - 45) * (Math.PI / 180);
        const radius = 80;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        return (
          <motion.div
            key={item.title}
            className="absolute w-10 h-10 rounded-xl bg-card border border-border shadow-sm flex items-center justify-center"
            style={{
              top: `calc(50% + ${y}px)`,
              left: `calc(50% + ${x}px)`,
              transform: "translate(-50%, -50%)",
            }}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
            whileHover={{ scale: 1.1 }}
          >
            <item.icon className="w-4 h-4 text-primary" />
          </motion.div>
        );
      })}

      {/* Connecting dashed lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 200 200">
        <motion.circle
          cx="100"
          cy="100"
          r="60"
          fill="none"
          stroke="hsl(var(--border))"
          strokeWidth="1"
          strokeDasharray="4 4"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        />
      </svg>
    </div>
  );
};

const DifferentiatorsSection = () => {
  return (
    <section className="py-24 border-t border-border/50">
      <div className="container px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-mono text-xs font-semibold tracking-[0.2em] uppercase mb-6 block">
              What Makes Us Different
            </span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
              Built for
              <br />
              <span className="text-muted-foreground">partnership.</span>
            </h2>
            <p className="text-lg text-muted-foreground font-light leading-relaxed mb-10 max-w-lg">
              We are not a typical automation agency. We are operational partners who 
              understand that every business is unique and deserves solutions tailored 
              to their specific needs.
            </p>

            {/* Differentiators list */}
            <div className="space-y-6">
              {differentiators.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex items-start gap-4 group"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <item.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="hidden lg:flex items-center justify-center sticky top-32"
          >
            <DifferentiatorIllustration />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DifferentiatorsSection;
