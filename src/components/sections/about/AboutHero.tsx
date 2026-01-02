import { motion } from "framer-motion";
import { BackgroundBeams } from "@/components/common";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 1, ease: "easeOut" as const },
};

const AboutHero = () => {
  return (
    <section className="relative h-[100vh] flex items-center justify-center overflow-hidden px-6">
      <BackgroundBeams className="opacity-20" />
      <motion.div {...fadeInUp} className="text-center z-10">
        <h1 className="text-6xl md:text-[120px] font-bold tracking-tighter leading-[0.8] mb-8">
          SCAL<span className="gradient-hero-text">GENT</span>
        </h1>
        <p className="text-sm md:text-base font-mono uppercase tracking-[0.4em] text-slate-400">
          Scaling made simple.
        </p>
      </motion.div>
    </section>
  );
};

export default AboutHero;
