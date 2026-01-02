import { motion } from "framer-motion";
import { Target, Users, Layers, Heart } from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: "easeOut" as const },
};

const reasons = [
  {
    icon: Target,
    title: "Problem-first thinking",
    description: "We focus on solving operational problems, not just implementing tools. Every solution addresses a real challenge your business faces.",
  },
  {
    icon: Users,
    title: "Partner, not vendor",
    description: "We work alongside you, understanding how your business operates, and providing guidance that supports your long-term growth.",
  },
  {
    icon: Layers,
    title: "Systems for clarity",
    description: "We build systems designed for clarity, scalability, and sustainability — not quick fixes that create technical debt.",
  },
  {
    icon: Heart,
    title: "Invested in your success",
    description: "We measure our success by your ability to grow, operate clearly, and thrive sustainably over time.",
  },
];

// Animated illustration showing partnership concept
const PartnershipIllustration = () => {
  return (
    <div className="relative w-full max-w-md aspect-square mx-auto">
      {/* Central connection hub */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <motion.div
          className="w-8 h-8 rounded-full bg-primary"
          animate={{ scale: [0.8, 1, 0.8] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>

      {/* Orbiting elements representing partnership */}
      {[0, 1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="absolute top-1/2 left-1/2"
          style={{ transformOrigin: "center center" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 20 + i * 5, repeat: Infinity, ease: "linear" }}
        >
          <motion.div
            className="w-10 h-10 rounded-xl bg-card border border-border shadow-sm flex items-center justify-center"
            style={{
              transform: `translateX(${80 + i * 30}px) translateY(-50%)`,
            }}
            animate={{ rotate: -360 }}
            transition={{ duration: 20 + i * 5, repeat: Infinity, ease: "linear" }}
          >
            {i === 0 && <Target className="w-4 h-4 text-primary" />}
            {i === 1 && <Users className="w-4 h-4 text-primary" />}
            {i === 2 && <Layers className="w-4 h-4 text-primary" />}
            {i === 3 && <Heart className="w-4 h-4 text-primary" />}
          </motion.div>
        </motion.div>
      ))}

      {/* Connecting lines */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400">
        {[0, 1, 2, 3].map((i) => (
          <motion.circle
            key={i}
            cx="200"
            cy="200"
            r={80 + i * 30}
            fill="none"
            stroke="hsl(var(--primary) / 0.1)"
            strokeWidth="1"
            strokeDasharray="4 4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: i * 0.2 }}
          />
        ))}
      </svg>
    </div>
  );
};

const WhyScalgentSection = () => {
  return (
    <section className="py-24 bg-card/50">
      <div className="container px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div {...fadeInUp}>
            <span className="text-primary font-mono text-xs font-semibold tracking-[0.2em] uppercase mb-6 block">
              Why Choose Us
            </span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
              More than automation.
              <br />
              <span className="text-muted-foreground">A partner in growth.</span>
            </h2>
            <p className="text-lg text-muted-foreground font-light leading-relaxed mb-10">
              Unlike typical automation agencies that implement tools and move on, 
              we become an extension of your team — understanding your operations, 
              solving real problems, and building systems that support sustainable growth.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {reasons.map((reason, i) => (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <reason.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{reason.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{reason.description}</p>
                    </div>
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
            className="hidden lg:block"
          >
            <PartnershipIllustration />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyScalgentSection;
