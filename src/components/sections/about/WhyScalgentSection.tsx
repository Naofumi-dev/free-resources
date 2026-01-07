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


const WhyScalgentSection = () => {
  return (
    <section className="py-24 bg-[#f0f0f5] lg:min-h-screen lg:flex lg:items-center">
      <div className="container px-6">
        <div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          style={{ perspective: "1200px" }}
        >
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
            <p className="text-lg text-muted-foreground font-light leading-relaxed">
              Unlike typical automation agencies that implement tools and move on, 
              we become an extension of your team — understanding your operations, 
              solving real problems, and building systems that support sustainable growth.
            </p>
          </motion.div>

          {/* Reasons Card on the right */}
          <motion.div
            initial={{ opacity: 0, x: 50, rotateY: 0 }}
            whileInView={{ opacity: 1, x: 0, rotateY: -15 }}
            whileHover={{ 
              rotateY: 0,
              scale: 1.02,
              z: 20
            }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="bg-card p-8 md:p-10 rounded-[2.5rem] border-2 border-primary/20 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-primary/20 via-secondary/10 to-transparent rounded-bl-full" />
              <div className="space-y-8 relative">
                {reasons.map((reason, i) => (
                  <motion.div
                    key={reason.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 + 0.3 }}
                    className="flex items-start gap-4"
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <reason.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-lg mb-1">{reason.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{reason.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyScalgentSection;
