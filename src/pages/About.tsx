import { useState, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  Users,
  Target,
  Zap,
  Award,
  Rocket,
  CheckCircle,
  TrendingUp,
  ArrowRight,
  Lightbulb,
  Cpu,
  Globe,
  ShieldCheck,
  Sparkles,
  Layers,
  Activity,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import BackgroundBeams from "@/components/BackgroundBeams";

import kierImage from "@/assets/team/kier-siquete.jpg";
import robertImage from "@/assets/team/robert-cabras.jpg";
import armageddonImage from "@/assets/team/armageddon-vivas.jpg";
import dawnImage from "@/assets/team/dawn-solomon.jpg";
import arthurImage from "@/assets/team/arthur-kim-pisano.jpg";
import choloImage from "@/assets/team/cholo-mercado.jpg";
import jaysonImage from "@/assets/team/jayson-ramos.jpg";

interface TeamMember {
  name: string;
  role: string;
  description: string;
  image: string;
}

const team: TeamMember[] = [
  {
    name: "Kier Siquete",
    role: "Founder & CEO",
    description:
      "Kier is a visionary entrepreneur who recognized that manual work slows growth, launching Scalgent to bring smarter systems.",
    image: kierImage,
  },
  {
    name: "Robert Cabras",
    role: "AI Automation Specialist",
    description:
      "Transforms complex, time-draining tasks into smooth automated workflows with experience in real estate operations.",
    image: robertImage,
  },
  {
    name: "Armageddon Vivas",
    role: "SEO & AI Specialist",
    description:
      "Builds automation and SEO systems that eliminate tedious work, enabling teams to focus on profit and performance.",
    image: armageddonImage,
  },
  {
    name: "Dawn Solomon",
    role: "SEO & AI Specialist",
    description:
      "Specializes in AI-driven systems and WordPress/Shopify SEO strategies that help businesses grow faster.",
    image: dawnImage,
  },
  {
    name: "Arthur Kim Pisano",
    role: "AI & GHL Specialist",
    description: "Creates smart automations and API connections that help businesses operate cleaner and scale faster.",
    image: arthurImage,
  },
  {
    name: "Cholo Mercado",
    role: "IT & AI Specialist",
    description: "Replaces repetitive tasks with smart automations using tools like n8n, Make, and GoHighLevel.",
    image: choloImage,
  },
  {
    name: "Jayson Ramos",
    role: "Workflow Critic",
    description: "Creates automated workflows that eliminate repetitive tasks and improve how businesses operate.",
    image: jaysonImage,
  },
];

const About = () => {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: targetRef });

  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.2], [0, -50]);

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-primary/10 overflow-x-hidden">
      <Navigation />

      <main className="relative">
        {/* --- HERO: MINIMALIST HI-TECH --- */}
        <section ref={targetRef} className="relative h-[85vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <BackgroundBeams className="opacity-30" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white" />
          </div>

          <motion.div style={{ opacity, y }} className="container relative z-10 px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-slate-200 bg-slate-50 text-slate-500 text-[10px] font-mono mb-8 tracking-[0.2em] uppercase">
                <Activity className="w-3 h-3 text-primary" /> Operational Intelligence
              </div>
              <h1 className="text-5xl md:text-8xl font-bold tracking-tight mb-8">
                The Future of <br />
                <span className="text-primary italic">Scalability.</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto font-light leading-relaxed">
                We engineer autonomous workflows that allow businesses to outpace their competition through
                high-fidelity AI systems.
              </p>
            </motion.div>
          </motion.div>
        </section>

        {/* --- STRATEGY: BORDERS & DATA --- */}
        <section className="py-24 border-y border-slate-100 bg-slate-50/50">
          <div className="container px-6 grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <span className="text-primary font-mono text-xs font-bold tracking-widest uppercase mb-4 block">
                01 / Objective
              </span>
              <h2 className="text-4xl font-bold tracking-tight mb-6">
                Our Core <br />
                Philosophy.
              </h2>
              <p className="text-slate-500 leading-relaxed">
                Most agencies focus on tools. We focus on <strong>Architecture</strong>. We bridge the gap between
                manual chaos and systematic growth.
              </p>
            </div>

            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-200 border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
              {[
                {
                  title: "The Friction",
                  desc: "Manual tasks drain 40% of executive time, creating invisible growth ceilings.",
                  icon: Lightbulb,
                  color: "text-orange-500",
                },
                {
                  title: "The Solution",
                  desc: "Automated neural pathways that handle marketing, ops, and data sync 24/7.",
                  icon: Zap,
                  color: "text-primary",
                },
                {
                  title: "The Mission",
                  desc: "Empowering operators with high-leverage systems for sustainable success.",
                  icon: Target,
                  color: "text-blue-500",
                },
                {
                  title: "The Vision",
                  desc: "A world where human talent is reserved for creative strategy, not data entry.",
                  icon: Globe,
                  color: "text-emerald-500",
                },
              ].map((item, i) => (
                <div key={i} className="bg-white p-10 hover:bg-slate-50 transition-colors group">
                  <item.icon className={`w-6 h-6 ${item.color} mb-6 transition-transform group-hover:scale-110`} />
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- TEAM: B&W MINIMALISM --- */}
        <section className="py-32">
          <div className="container px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
              <div className="max-w-xl">
                <span className="text-primary font-mono text-xs font-bold tracking-widest uppercase mb-4 block">
                  02 / Human Capital
                </span>
                <h2 className="text-5xl font-bold tracking-tight">The Operators.</h2>
              </div>
              <p className="text-slate-400 font-mono text-xs uppercase tracking-widest border-b border-slate-200 pb-2">
                Total Personnel: [ 07 ]
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {team.map((member, i) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setSelectedMember(member)}
                  className="group cursor-pointer"
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-100 border border-slate-100">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="absolute inset-0 w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute inset-x-0 bottom-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <p className="text-[10px] font-bold text-primary uppercase tracking-tighter truncate">
                        {member.role}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-xs font-bold tracking-tight group-hover:text-primary transition-colors">
                      {member.name.split(" ")[0]}{" "}
                      <span className="text-slate-300 font-light">/ {member.name.split(" ")[1]}</span>
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* --- DIFFERENTIATORS: BORDERLESS MINIMALISM --- */}
        <section className="py-32 bg-slate-900 text-white">
          <div className="container px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              {[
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
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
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

        <Footer />
      </main>

      {/* --- DIALOG: MINIMALIST LIGHT --- */}
      <AnimatePresence>
        {selectedMember && (
          <Dialog open={!!selectedMember} onOpenChange={() => setSelectedMember(null)}>
            <DialogContent className="sm:max-w-[500px] p-0 border-none bg-white rounded-[2rem] overflow-hidden shadow-2xl">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-10">
                <div className="flex items-center gap-6 mb-8">
                  <img src={selectedMember.image} className="w-24 h-24 rounded-2xl object-cover grayscale" />
                  <div>
                    <h3 className="text-2xl font-bold">{selectedMember.name}</h3>
                    <p className="text-primary font-mono text-xs uppercase tracking-widest">{selectedMember.role}</p>
                  </div>
                </div>
                <p className="text-slate-500 leading-relaxed font-light italic">"{selectedMember.description}"</p>
                <button
                  onClick={() => setSelectedMember(null)}
                  className="mt-8 text-xs font-bold tracking-widest uppercase flex items-center gap-2 text-slate-400 hover:text-primary transition-colors"
                >
                  Close Profile <ArrowRight className="w-3 h-3" />
                </button>
              </motion.div>
            </DialogContent>
          </Dialog>
        )}
      </AnimatePresence>
    </div>
  );
};

export default About;
