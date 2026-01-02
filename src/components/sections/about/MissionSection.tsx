import { motion } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: "easeOut" as const },
};

// Animated growth illustration
const GrowthIllustration = () => {
  const bars = [
    { height: 40, delay: 0 },
    { height: 60, delay: 0.1 },
    { height: 45, delay: 0.2 },
    { height: 80, delay: 0.3 },
    { height: 70, delay: 0.4 },
    { height: 95, delay: 0.5 },
  ];

  return (
    <div className="relative w-full max-w-sm aspect-square mx-auto flex items-end justify-center gap-3 p-8">
      {/* Background grid */}
      <div className="absolute inset-8 border border-dashed border-border/50 rounded-2xl">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="absolute w-full border-t border-dashed border-border/30"
            style={{ top: `${(i + 1) * 25}%` }}
          />
        ))}
      </div>

      {/* Animated bars */}
      {bars.map((bar, i) => (
        <motion.div
          key={i}
          className="relative z-10 w-8 rounded-t-lg bg-gradient-to-t from-primary/80 to-primary"
          initial={{ height: 0 }}
          whileInView={{ height: `${bar.height}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: bar.delay, ease: "easeOut" }}
        >
          <motion.div
            className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-primary"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: bar.delay }}
          />
        </motion.div>
      ))}

      {/* Trend line */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 200 200"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M 20 160 Q 60 140 80 120 T 120 80 T 180 30"
          fill="none"
          stroke="hsl(var(--secondary))"
          strokeWidth="2"
          strokeDasharray="4 4"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.5 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.5 }}
        />
      </svg>
    </div>
  );
};

const MissionSection = () => {
  return (
    <section className="py-24 border-t border-border/50">
      <div className="container px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeInUp}>
            <span className="text-primary font-mono text-xs font-semibold tracking-[0.2em] uppercase mb-6 block">
              Our Mission
            </span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-8">
              Purpose-built
              <br />
              <span className="text-muted-foreground">for growth.</span>
            </h2>
            <p className="text-xl text-muted-foreground font-light leading-relaxed max-w-lg">
              Scalgent partners with businesses to strengthen their operations by solving 
              real problems, building practical systems, and enabling teams to work smarter, 
              scale confidently, and succeed sustainably.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-center lg:justify-end"
          >
            <GrowthIllustration />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
