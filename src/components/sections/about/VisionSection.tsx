import { motion } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 1, ease: "easeOut" as const },
};

const VisionAnimation = () => {
  return (
    <div className="relative w-full aspect-video max-w-[500px] flex items-center justify-center bg-slate-50 rounded-3xl overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-around px-10">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ height: ["20%", "60%", "20%"] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
            className="w-2 bg-primary/20 rounded-full"
          />
        ))}
      </div>
    </div>
  );
};

const VisionSection = () => {
  return (
    <section className="py-24 bg-slate-50/50">
      <div className="container px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div {...fadeInUp} className="order-2 lg:order-1 flex justify-center lg:justify-start">
            <VisionAnimation />
          </motion.div>
          <motion.div {...fadeInUp} className="order-1 lg:order-2">
            <span className="text-primary font-mono text-xs font-bold tracking-widest uppercase mb-6 block">
              02 // The Vision
            </span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8">
              Systemic <br />
              Resilience.
            </h2>
            <p className="text-xl text-slate-500 font-light leading-relaxed max-w-lg">
              A world where businesses thrive through well-supported operations—empowered by clear systems that
              enable growth, resilience, and long-term success.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;
