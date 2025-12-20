import { CheckCircle, TrendingDown, TrendingUp } from "lucide-react";
import AnimatedCurves from "./AnimatedCurves";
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
    <section className="relative snap-y bg-muted/30 overflow-hidden w-full py-5 flex items-center">
      <AnimatedCurves />
      <div className="container mx-auto px-6 relative z-10">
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

          {/* 3D Tilted Cards Container */}
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 perspective-1000">
            {/* Left Card - Slides from left */}
            <motion.div
              className="relative group [perspective:1000px]"
              initial={{ rotateY: 20, x: -120, opacity: 0.6 }}
              whileInView={{ rotateY: 8, x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3, margin: "-100px" }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            >
              <div className="relative bg-card/80 backdrop-blur-sm p-8 rounded-3xl border border-border/50 overflow-hidden transition-[border-color] duration-300 hover:border-muted-foreground/30 [transform:rotateY(8deg)_rotateX(2deg)] [transform-style:preserve-3d]">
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

                {/* Bottom fade effect */}
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-muted/30 to-transparent pointer-events-none rounded-b-3xl" />
              </div>

              {/* Shadow for 3D effect */}
              <div className="absolute -bottom-4 left-4 right-4 h-8 bg-black/5 blur-xl rounded-full" />
            </motion.div>

            {/* Right Card - Slides from right */}
            <motion.div
              className="relative group [perspective:1000px]"
              initial={{ rotateY: -20, x: 120, opacity: 0.6 }}
              whileInView={{ rotateY: -8, x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3, margin: "-100px" }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
            >
              <div className="relative bg-card p-8 rounded-3xl border-2 border-primary/20 overflow-hidden transition-[border-color,box-shadow] duration-300 hover:border-primary/40 hover:shadow-[0_10px_40px_-10px_hsl(var(--primary)/0.2)] [transform:rotateY(-8deg)_rotateX(2deg)] [transform-style:preserve-3d]">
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

                {/* Glow effects */}
                <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-secondary/10 rounded-full blur-2xl pointer-events-none" />
              </div>

              {/* Shadow for 3D effect */}
              <div className="absolute -bottom-4 left-4 right-4 h-8 bg-primary/10 blur-xl rounded-full" />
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