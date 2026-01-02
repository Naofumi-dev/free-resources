import { ShieldCheck, Users, TrendingUp, MessageSquare, Award } from "lucide-react";
import { motion } from "framer-motion";

const trustFactors = [
  {
    icon: Users,
    title: "Partner-First Mindset",
    description: "We don't just execute tasks; we invest in your success as a long-term operational partner.",
  },
  {
    icon: Award,
    title: "Operational Experience",
    description: "Our team brings decades of combined experience in scaling high-growth businesses and systems.",
  },
  {
    icon: TrendingUp,
    title: "Focus on Sustainability",
    description: "We build for the long-term, ensuring every system we implement is stable, scalable, and resilient.",
  },
  {
    icon: MessageSquare,
    title: "Clear Communication",
    description: "No technical jargon or hype. Just clear, professional communication and full transparency on progress.",
  },
  {
    icon: ShieldCheck,
    title: "Accountability & Ownership",
    description: "We take full ownership of the systems we build, standing by our work and your operational stability.",
  },
];

const TrustReliabilitySection = () => {
  return (
    <section className="py-20 md:py-28 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                Why businesses <span className="gradient-text">rely on</span> Scalgent.
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Choosing an operational partner is a high-stakes decision. We've built Scalgent on a foundation of trust, reliability, and technical excellence.
              </p>
              
              <div className="bg-muted/30 border border-border/50 rounded-2xl p-8">
                <h4 className="font-bold text-xl mb-4">The Scalgent Difference</h4>
                <p className="text-muted-foreground italic leading-relaxed">
                  "Most agencies focus on the next implementation. We focus on your next three years of growth. We're not just selling automation; we're providing the operational maturity needed to thrive in a digital-first world."
                </p>
              </div>
            </motion.div>

            <div className="grid gap-6">
              {trustFactors.map((factor, index) => (
                <motion.div
                  key={factor.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-6 p-6 rounded-2xl border border-border/50 bg-card hover:border-primary/30 transition-all group"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center group-hover:bg-primary transition-colors">
                    <factor.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">{factor.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{factor.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustReliabilitySection;
