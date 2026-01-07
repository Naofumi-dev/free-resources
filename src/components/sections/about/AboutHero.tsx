import { motion } from "framer-motion";
import { GridPattern } from "@/components/common";
import { cn } from "@/lib/utils";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: "easeOut" as const },
};

const AboutHero = () => {
  return (
    <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden px-6 py-32">
      <GridPattern
        squares={[
          [4, 4],
          [5, 1],
          [8, 2],
          [5, 3],
          [5, 5],
          [10, 10],
          [12, 13],
          [15, 10],
          [15, 15],
          [25, 20],
          [25, 20],
          [25, 20],
          [10, 15],
          [18, 18],
          [30, 22],
          [28, 23],
        ]}
        className={cn(
          "[mask-image:radial-gradient(circle_at_center,white,transparent)]",
          "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12",
        )}
      />

      {/* Subtle gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/5 rounded-full blur-3xl" />

      <div className="container max-w-4xl mx-auto text-center z-10">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block text-primary font-mono text-xs font-semibold tracking-[0.3em] uppercase mb-8"
        >
          Why Scalgent
        </motion.span>

        <motion.h1
          {...fadeInUp}
          className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-8"
        >
          Not just automation.
          <br />
          <span className="gradient-hero-text">True partnership.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed max-w-2xl mx-auto"
        >
          We solve real operational problems, build practical systems, and help teams scale with confidence. Your
          success is our success.
        </motion.p>
      </div>
    </section>
  );
};

export default AboutHero;
