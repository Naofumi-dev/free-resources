import { motion } from "framer-motion";
import { Cpu, Layers, ShieldCheck } from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 1, ease: "easeOut" as const },
};

const edgeItems = [
  {
    icon: Cpu,
    label: "01",
    title: "Goal-Focused Architecture",
    desc: "Systems built for your specific KPIs, not generic automation templates.",
  },
  {
    icon: Layers,
    label: "02",
    title: "Strategy + Execution",
    desc: "We are both the architects and the builders. Zero hand-off friction.",
  },
  {
    icon: ShieldCheck,
    label: "03",
    title: "Scale-Ready IP",
    desc: "You own every line of logic and every workflow we deploy. No lock-in.",
  },
];

const EdgeSection = () => {
  return (
    <section className="py-32 bg-slate-900 text-white">
      <div className="container px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {edgeItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut", delay: i * 0.2 }}
              className="relative group"
            >
              <span className="text-[60px] font-bold text-white/5 absolute -top-10 -left-4 pointer-events-none group-hover:text-primary/10 transition-colors">
                {item.label}
              </span>
              <item.icon className="w-8 h-8 text-primary mb-8" />
              <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
              <p className="text-slate-400 font-light leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EdgeSection;
