import { CheckCircle, TrendingDown, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

const challenges = [
  "Manual processes that limit capacity",
  "Disconnected tools and fragmented data",
  "Slow response times and missed opportunities",
];

const advantages = [
  "Automated workflows that scale with demand",
  "Intelligent systems that work around the clock",
  "Data-driven operations that optimize continuously",
];

const ValueFraming = () => {
  return (
    <section className="relative bg-muted/30 w-full py-16 md:py-24">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-medium text-primary uppercase tracking-wider">The Evolution</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold">
              The <span className="gradient-text">Scaling</span> Challenge
            </h2>
          </div>

          {/* Cards Container */}
          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            {/* Left Card */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -40, rotate: 0 }}
              whileInView={{ opacity: 1, x: 0, rotate: -2 }}
              whileHover={{ rotate: 0, scale: 1.02 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="relative bg-card/80 backdrop-blur-sm p-8 rounded-3xl border border-border/50 overflow-hidden">
                {/* Muted corner accent */}
                <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-muted-foreground/10 to-transparent rounded-br-full" />

                {/* Header */}
                <div className="relative flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-muted/80 border border-dashed border-muted-foreground/20">
                      <TrendingDown className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-muted-foreground/60 uppercase tracking-wider">
                        Legacy
                      </span>
                      <h3 className="text-lg font-bold text-muted-foreground">Traditional Approach</h3>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <ul className="space-y-5 relative">
                  {challenges.map((challenge, index) => (
                    <li key={index} className="flex items-start gap-4 group/item">
                      <div className="flex-shrink-0 w-8 h-8 rounded-xl bg-muted/60 flex items-center justify-center border border-dashed border-muted-foreground/20">
                        <span className="text-xs font-mono text-muted-foreground/60">0{index + 1}</span>
                      </div>
                      <span className="text-foreground/50 text-sm leading-relaxed pt-1 line-through decoration-muted-foreground/30">
                        {challenge}
                      </span>
                    </li>
                  ))}
                </ul>

              </div>
            </motion.div>

            {/* Right Card */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 40, rotate: 0 }}
              whileInView={{ opacity: 1, x: 0, rotate: 2 }}
              whileHover={{ rotate: 0, scale: 1.02 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
            >
              <div className="relative bg-card p-8 rounded-3xl border-2 border-primary/20 overflow-hidden">
                {/* Gradient corner accent */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-primary/20 via-secondary/10 to-transparent rounded-bl-full" />

                {/* Header */}
                <div className="relative flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/20">
                      <TrendingUp className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-primary uppercase tracking-wider">AI-Powered</span>
                      <h3 className="text-lg font-bold text-foreground">Modern Operations</h3>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <ul className="space-y-5 relative">
                  {advantages.map((advantage, index) => (
                    <li key={index} className="flex items-start gap-4 group/item">
                      <div className="flex-shrink-0 w-8 h-8 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center border border-primary/20">
                        <CheckCircle className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-foreground font-medium text-sm leading-relaxed pt-1">{advantage}</span>
                    </li>
                  ))}
                </ul>

              </div>
            </motion.div>
          </div>

          {/* Reid Hoffman Quote - Subtle */}
          <div className="mt-16 text-center">
            <p className="text-sm text-muted-foreground italic">
              "AI is going to reshape every industry and every job."
              <span className="not-italic ml-2">— Reid Hoffman, Co-founder of LinkedIn</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueFraming;
