import { useState, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, Activity, Lightbulb, Zap, Target, Globe, ShieldCheck, Cpu, Layers } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import BackgroundBeams from "@/components/BackgroundBeams";

// Assets
import kierImage from "@/assets/team/kier-siquete.jpg";
import robertImage from "@/assets/team/robert-cabras.jpg";
import armageddonImage from "@/assets/team/armageddon-vivas.jpg";
import dawnImage from "@/assets/team/dawn-solomon.jpg";
import arthurImage from "@/assets/team/arthur-kim-pisano.jpg";
import choloImage from "@/assets/team/cholo-mercado.jpg";
import jaysonImage from "@/assets/team/jayson-ramos.jpg";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
};

const AnimatedIllustration = ({ type }: { type: "mission" | "vision" | "problem" | "solution" }) => {
  return (
    <div className="relative w-20 h-20 mb-6 flex items-center justify-center">
      <motion.div
        animate={{ scale: [1, 1.1, 1], rotate: type === "vision" ? [0, 5, -5, 0] : 0 }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 bg-primary/5 rounded-2xl"
      />
      {type === "mission" && (
        <motion.div initial={{ scale: 0.5 }} whileInView={{ scale: 1 }} className="relative">
          <Target className="w-10 h-10 text-primary" />
          <motion.div
            animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 border-2 border-primary rounded-full"
          />
        </motion.div>
      )}
      {type === "vision" && (
        <div className="relative">
          <Globe className="w-10 h-10 text-primary" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-2 border border-dashed border-primary/30 rounded-full"
          />
        </div>
      )}
      {type === "problem" && (
        <motion.div animate={{ x: [-2, 2, -2] }} transition={{ duration: 0.5, repeat: Infinity }}>
          <Lightbulb className="w-10 h-10 text-orange-500" />
        </motion.div>
      )}
      {type === "solution" && (
        <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <Zap className="w-10 h-10 text-primary fill-primary/20" />
        </motion.div>
      )}
    </div>
  );
};

const About = () => {
  const [selectedMember, setSelectedMember] = useState<any>(null);
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: targetRef });
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const team = [
    {
      name: "Kier Siquete",
      role: "Founder & CEO",
      image: kierImage,
      description: "Visionary entrepreneur focusing on smarter, autonomous systems.",
    },
    {
      name: "Robert Cabras",
      role: "AI Specialist",
      image: robertImage,
      description: "Transforms complex tasks into smooth automated workflows.",
    },
    {
      name: "Armageddon Vivas",
      role: "SEO & AI",
      image: armageddonImage,
      description: "Builds systems that eliminate tedious work for high performance.",
    },
    {
      name: "Dawn Solomon",
      role: "SEO & AI",
      image: dawnImage,
      description: "Specializes in AI-driven strategies for WordPress and Shopify.",
    },
    {
      name: "Arthur Kim",
      role: "AI & GHL",
      image: arthurImage,
      description: "Creates smart automations and API connections for clean scaling.",
    },
    {
      name: "Cholo Mercado",
      role: "IT & AI",
      image: choloImage,
      description: "Expert in n8n, Make, and GoHighLevel automated architectures.",
    },
    {
      name: "Jayson Ramos",
      role: "Workflow Critic",
      image: jaysonImage,
      description: "Eliminates repetitive tasks to improve daily operations.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-primary/10 overflow-x-hidden">
      <Navigation />

      <main className="relative">
        {/* --- HERO --- */}
        <section ref={targetRef} className="relative h-[85vh] flex items-center justify-center overflow-hidden px-6">
          <BackgroundBeams className="opacity-30" />
          <motion.div style={{ opacity }} className="container relative z-10 text-center">
            <motion.div {...fadeInUp}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-slate-200 bg-slate-50 text-slate-500 text-[10px] font-mono mb-8 tracking-[0.2em] uppercase">
                <Activity className="w-3 h-3 text-primary animate-pulse" /> Scalgent Systems v2.0
              </div>
              <h1 className="text-5xl md:text-8xl font-bold tracking-tight mb-8">
                The Future of <br />
                <span className="text-primary italic">Scalability.</span>
              </h1>
              <p className="text-lg text-slate-500 max-w-2xl mx-auto font-light leading-relaxed">
                We engineer autonomous workflows that allow businesses to outpace competition through high-fidelity AI
                systems.
              </p>
            </motion.div>
          </motion.div>
        </section>

        {/* --- SECTION 1: IDENTITY (MISSION & VISION) --- */}
        <section className="py-32 bg-slate-50/50 border-y border-slate-100">
          <div className="container px-6">
            <motion.div {...fadeInUp} className="text-center mb-20">
              <span className="text-primary font-mono text-xs font-bold tracking-widest uppercase mb-4 block">
                01 / Our Identity
              </span>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Who We Are.</h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
              <motion.div {...fadeInUp} className="p-10 rounded-3xl bg-white border border-slate-200 shadow-sm">
                <AnimatedIllustration type="mission" />
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-slate-500 font-light leading-relaxed">
                  To partner with businesses to strengthen their operations by solving real problems, building practical
                  systems, and enabling teams to scale confidently and succeed sustainably.
                </p>
              </motion.div>

              <motion.div
                {...fadeInUp}
                transition={{ delay: 0.2 }}
                className="p-10 rounded-3xl bg-white border border-slate-200 shadow-sm"
              >
                <AnimatedIllustration type="vision" />
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-slate-500 font-light leading-relaxed">
                  A world where businesses thrive through strong, well-supported operations—empowered by clear systems
                  that enable growth, resilience, and long-term success.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* --- SECTION 2: PHILOSOPHY (PROBLEM/SOLUTION) --- */}
        <section className="py-32">
          <div className="container px-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-center">
              <motion.div {...fadeInUp} className="lg:col-span-1">
                <span className="text-primary font-mono text-xs font-bold tracking-widest uppercase mb-4 block">
                  02 / Philosophy
                </span>
                <h2 className="text-4xl font-bold tracking-tight mb-6">
                  Architecture <br />
                  over Tools.
                </h2>
                <p className="text-slate-500 leading-relaxed font-light">
                  Most agencies focus on shiny tools. We focus on **Architecture**. We bridge the gap between manual
                  chaos and systematic growth.
                </p>
              </motion.div>

              <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-200 border border-slate-200 rounded-3xl overflow-hidden shadow-2xl shadow-slate-200/50">
                <motion.div {...fadeInUp} className="bg-white p-12">
                  <AnimatedIllustration type="problem" />
                  <h3 className="text-xl font-bold mb-3">The Friction</h3>
                  <p className="text-sm text-slate-500 leading-relaxed font-light">
                    Manual tasks drain 40% of executive time, creating invisible growth ceilings and operational
                    burnout.
                  </p>
                </motion.div>
                <motion.div {...fadeInUp} transition={{ delay: 0.1 }} className="bg-slate-900 p-12 text-white">
                  <AnimatedIllustration type="solution" />
                  <h3 className="text-xl font-bold mb-3 text-primary">The Solution</h3>
                  <p className="text-sm text-slate-300 leading-relaxed font-light">
                    Automated neural pathways that handle marketing, ops, and data sync 24/7 without human intervention.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* --- TEAM: B&W MINIMALISM --- */}
        <section className="py-32 bg-white">
          <div className="container px-6">
            <motion.div {...fadeInUp} className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
              <div className="max-w-xl">
                <span className="text-primary font-mono text-xs font-bold tracking-widest uppercase mb-4 block">
                  03 / Human Capital
                </span>
                <h2 className="text-5xl font-bold tracking-tight">The Operators.</h2>
              </div>
              <p className="text-slate-400 font-mono text-xs uppercase tracking-widest border-b border-slate-200 pb-2">
                Active_Nodes: [ 07 ]
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {team.map((member, i) => (
                <motion.div
                  key={member.name}
                  {...fadeInUp}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setSelectedMember(member)}
                  className="group cursor-pointer"
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-100 border border-slate-100">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="absolute inset-0 w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute inset-x-0 bottom-0 p-3 opacity-0 group-hover:opacity-100 transition-all">
                      <p className="text-[9px] font-bold text-primary uppercase tracking-tighter truncate">
                        {member.role}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-[11px] font-bold tracking-tight group-hover:text-primary transition-colors">
                      {member.name}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* --- EDGE SECTION --- */}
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
                <motion.div key={i} {...fadeInUp} transition={{ delay: i * 0.2 }} className="relative group">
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

      <AnimatePresence>
        {selectedMember && (
          <Dialog open={!!selectedMember} onOpenChange={() => setSelectedMember(null)}>
            <DialogContent className="sm:max-w-[500px] p-0 border-none bg-white rounded-[2rem] overflow-hidden shadow-2xl">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-10">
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
