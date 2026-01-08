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
    <section className="relative bg-muted/30 w-full py-16 md:py-24 overflow-hidden">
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

          {/* Cards Container with Perspective */}
          <div 
            className="grid md:grid-cols-2 gap-8 md:gap-12" 
            style={{ perspective: "1200px" }} // Enables 3D space
          >
            {/* Left Card - Rotates "Inward" to the right */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -50, rotateY: 0 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 15 }} // Faces the center
              whileHover={{ 
                rotateY: 0, // Straightens out on hover
                scale: 1.02,
                z: 20 // Moves "closer" to the user
              }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="relative bg-card/80 backdrop-blur-sm p-8 rounded-3xl border border-border/50 shadow-xl">
                <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-muted-foreground/10 to-transparent rounded-br-full" />
                <div className="relative flex items-center gap-3 mb-8">
                  <div className="p-3 rounded-2xl bg-muted/80 border border-dashed border-muted-foreground/20">
                    <TrendingDown className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-bold text-muted-foreground">Traditional Approach</h3>
                </div>
                <ul className="space-y-5 relative">
                  {challenges.map((challenge, index) => (
                    <li key={index} className="flex items-start gap-4">
                      <span className="text-foreground/50 text-sm line-through decoration-muted-foreground/30">{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Right Card - Rotates "Inward" to the left */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50, rotateY: 0 }}
              whileInView={{ opacity: 1, x: 0, rotateY: -15 }} // Faces the center
              whileHover={{ 
                rotateY: 0, // Straightens out on hover
                scale: 1.02,
                z: 20
              }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            >
              <div className="relative bg-card p-8 rounded-3xl border-2 border-primary/20 shadow-2xl">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-primary/20 via-secondary/10 to-transparent rounded-bl-full" />
                <div className="relative flex items-center gap-3 mb-8">
                  <div className="p-3 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/20">
                    <TrendingUp className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">Modern Operations</h3>
                </div>
                <ul className="space-y-5 relative">
                  {advantages.map((advantage, index) => (
                    <li key={index} className="flex items-start gap-4">
                      <CheckCircle className="w-4 h-4 text-primary mt-1" />
                      <span className="text-foreground font-medium text-sm">{advantage}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>

          {/* Jensen Huang Quote */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-16 text-center"
          >
            <div className="inline-block relative">
              <span className="absolute -top-4 -left-6 text-4xl text-primary/20 font-serif">"</span>
              <p className="text-lg md:text-xl text-muted-foreground italic max-w-2xl font-light">
                You're going to lose your job to someone who uses AI better than you
              </p>
              <span className="absolute -bottom-8 -right-6 text-4xl text-primary/20 font-serif">"</span>
            </div>
            <div className="mt-4 flex flex-col items-center">
              <span className="h-px w-8 bg-primary/30 mb-2" />
              <span className="text-sm font-medium tracking-widest uppercase text-foreground/60">
                — Jensen Huang (Nvidia)
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ValueFraming;
