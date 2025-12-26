import { motion } from "framer-motion";
import { Search, Cog, TrendingUp, Sparkles } from "lucide-react";

const methodologySteps = [
  {
    letter: "F",
    title: "Find",
    description: "Identify bottlenecks, manual work, and operational friction that slow teams down.",
    icon: Search,
    color: "from-blue-500 to-cyan-500",
  },
  {
    letter: "A",
    title: "Automate",
    description: "Replace repetitive and error-prone processes with reliable AI and workflow systems.",
    icon: Cog,
    color: "from-purple-500 to-pink-500",
  },
  {
    letter: "S",
    title: "Scale",
    description: "Increase capacity and output without increasing headcount or complexity.",
    icon: TrendingUp,
    color: "from-orange-500 to-amber-500",
  },
  {
    letter: "T",
    title: "Thrive",
    description: "Operate sustainably with stable systems that support long-term growth and resilience.",
    icon: Sparkles,
    color: "from-emerald-500 to-teal-500",
  },
];

const FastMethodology = () => {
  return (
    <section className="relative bg-background w-full py-20 md:py-32 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Flowing grid lines */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]">
          <defs>
            <pattern id="methodGrid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#methodGrid)" />
        </svg>

        {/* Animated horizontal flow lines */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"
            style={{
              top: `${20 + i * 15}%`,
              left: 0,
              right: 0,
            }}
            animate={{
              opacity: [0, 0.5, 0],
              x: ["-100%", "100%"],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              delay: i * 1.5,
              ease: "linear",
            }}
          />
        ))}

        {/* Glowing orbs */}
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 blur-3xl"
          style={{ top: "10%", left: "-10%" }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full bg-gradient-to-r from-secondary/10 to-primary/10 blur-3xl"
          style={{ bottom: "10%", right: "-5%" }}
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div
            className="text-center mb-16 md:mb-24"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-medium text-primary uppercase tracking-wider">Our Core Methodology</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              The <span className="gradient-text">F-A-S-T</span> Framework
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              We don't just automate. We identify real operational problems, design practical solutions, and help businesses scale with systems built for long-term stability and growth.
            </p>
          </motion.div>

          {/* Linear Flow Steps */}
          <div className="relative">
            {/* Connecting Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 -translate-y-1/2">
              <div className="absolute inset-0 bg-border/50 rounded-full" />
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary via-secondary to-primary rounded-full"
                initial={{ width: "0%" }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
              />
            </div>

            {/* Steps Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
              {methodologySteps.map((step, index) => (
                <motion.div
                  key={step.letter}
                  className="relative"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                >
                  {/* Step Card */}
                  <motion.div
                    className="relative bg-card/80 backdrop-blur-sm rounded-2xl p-6 border border-border/50 h-full group"
                    whileHover={{ y: -8, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    {/* Glow effect on hover */}
                    <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

                    {/* Step Number/Letter */}
                    <div className="relative mb-6 flex items-center justify-center">
                      <motion.div
                        className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}
                        whileHover={{ rotate: [0, -5, 5, 0] }}
                        transition={{ duration: 0.5 }}
                      >
                        <span className="text-2xl font-bold text-white">{step.letter}</span>
                      </motion.div>

                      {/* Arrow connector for desktop */}
                      {index < methodologySteps.length - 1 && (
                        <motion.div
                          className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 translate-x-full items-center"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: index * 0.15 + 0.5 }}
                        >
                          <div className="w-8 h-0.5 bg-gradient-to-r from-primary to-secondary" />
                          <div className="w-0 h-0 border-t-4 border-b-4 border-l-6 border-t-transparent border-b-transparent border-l-primary" />
                        </motion.div>
                      )}
                    </div>

                    {/* Icon */}
                    <div className="relative flex justify-center mb-4">
                      <div className="p-3 rounded-xl bg-muted/50 border border-border/50">
                        <step.icon className="w-6 h-6 text-primary" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="relative text-center">
                      <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                    </div>

                    {/* Step indicator for mobile */}
                    {index < methodologySteps.length - 1 && (
                      <div className="lg:hidden flex justify-center mt-6">
                        <motion.div
                          className="w-0.5 h-8 bg-gradient-to-b from-primary to-secondary"
                          initial={{ scaleY: 0 }}
                          whileInView={{ scaleY: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: index * 0.15 + 0.3 }}
                        />
                      </div>
                    )}
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CSS for gradient text */}
      <style>{`
        .gradient-text {
          background: linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--secondary)) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      `}</style>
    </section>
  );
};

export default FastMethodology;
