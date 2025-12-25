import { motion } from "framer-motion";
import { Minus, Plus, ChevronRight } from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 1, ease: "easeOut" as const },
};

const PhilosophySection = () => {
  return (
    <section className="py-32 bg-white">
      <div className="container px-6">
        <motion.div {...fadeInUp} className="mb-20">
          <span className="text-slate-400 font-mono text-xs font-bold tracking-widest uppercase mb-4 block">
            03 // Philosophy
          </span>
          <h2 className="text-5xl font-bold tracking-tight">The Paradigm Shift.</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
          <motion.div {...fadeInUp} className="space-y-8">
            <div className="flex items-center gap-4 text-slate-300">
              <Minus className="w-6 h-6" />
              <span className="font-mono text-xs uppercase tracking-widest">The Legacy Method</span>
            </div>
            <h3 className="text-3xl font-bold">Manual Chaos</h3>
            <p className="text-slate-500 font-light leading-relaxed">
              Most businesses run digital marketing and SOPs through manual friction. This wastes up to 40% of
              executive time, creating a ceiling for revenue while competitors outpace you.
            </p>
            <div className="pt-8 border-t border-slate-100">
              <ul className="space-y-4 text-sm text-slate-400 font-mono uppercase">
                <li className="flex items-center gap-3">
                  <ChevronRight className="w-3 h-3 text-red-400" /> Human Error Bottlenecks
                </li>
                <li className="flex items-center gap-3">
                  <ChevronRight className="w-3 h-3 text-red-400" /> Disconnected Toolstacks
                </li>
                <li className="flex items-center gap-3">
                  <ChevronRight className="w-3 h-3 text-red-400" /> Non-Scalable Labor
                </li>
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="space-y-8"
          >
            <div className="flex items-center gap-4 text-primary">
              <Plus className="w-6 h-6" />
              <span className="font-mono text-xs uppercase tracking-widest">The Scalgent Protocol</span>
            </div>
            <h3 className="text-3xl font-bold">Autonomous Architecture</h3>
            <p className="text-slate-500 font-light leading-relaxed">
              We design AI-powered marketing systems and automated SOPs that eliminate repetitive tasks. We don't
              just add tools; we engineer the neural pathways of your business.
            </p>
            <div className="pt-8 border-t border-slate-100">
              <ul className="space-y-4 text-sm text-slate-600 font-mono uppercase">
                <li className="flex items-center gap-3">
                  <ChevronRight className="w-3 h-3 text-primary" /> Self-Optimizing Ops
                </li>
                <li className="flex items-center gap-3">
                  <ChevronRight className="w-3 h-3 text-primary" /> Unified Data Logic
                </li>
                <li className="flex items-center gap-3">
                  <ChevronRight className="w-3 h-3 text-primary" /> Infinite Growth Elasticity
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;
