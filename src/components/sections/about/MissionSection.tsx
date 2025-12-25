import { motion } from "framer-motion";
import { Activity } from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 1, ease: "easeOut" as const },
};

const MissionAnimation = () => {
  return (
    <div className="relative w-full aspect-square max-w-[400px] flex items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute w-full h-full border border-slate-100 rounded-full"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute w-[70%] h-[70%] border border-primary/20 rounded-full"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white"
      >
        <Activity className="w-8 h-8" />
      </motion.div>
    </div>
  );
};

const MissionSection = () => {
  return (
    <section className="py-24 border-t border-slate-100">
      <div className="container px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div {...fadeInUp}>
            <span className="text-sm font-medium tracking-widest text-primary uppercase">01 // The Mission</span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8">
              Purpose-Built <br />
              Growth.
            </h2>
            <p className="text-xl text-slate-500 font-light leading-relaxed max-w-lg">
              We partner with businesses to strengthen operations by solving real problems through practical
              systems, enabling teams to scale confidently and succeed sustainably.
            </p>
          </motion.div>
          <motion.div {...fadeInUp} className="flex justify-center lg:justify-end">
            <MissionAnimation />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
