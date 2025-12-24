import { useState, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, Activity, Lightbulb, Zap, Target, Globe, ShieldCheck, Cpu, Layers } from "lucide-react";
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

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
};

const AnimatedIllustration = ({ type }: { type: "mission" | "vision" | "problem" | "solution" }) => {
  const variants = {
    animate: { scale: [1, 1.05, 1], opacity: [0.5, 0.8, 0.5] },
  };

  return (
    <div className="relative w-full h-48 flex items-center justify-center overflow-hidden rounded-2xl bg-slate-50 border border-slate-100 mb-6">
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(#3b82f6 1px, transparent 1px)",
            size: "20px 20px",
            backgroundSize: "20px 20px",
          }}
        />
      </div>
      {type === "mission" && (
        <motion.div
          className="relative"
          animate="animate"
          variants={variants}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <Target className="w-16 h-16 text-primary relative z-10" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-4 border border-dashed border-primary/30 rounded-full"
          />
        </motion.div>
      )}
      {type === "vision" && (
        <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity }}>
          <Globe className="w-16 h-16 text-primary" />
          <motion.div
            animate={{ scale: [1, 1.5], opacity: [0.3, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 bg-primary/20 rounded-full"
          />
        </motion.div>
      )}
      {type === "problem" && (
        <div className="flex gap-2">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              animate={{ height: [20, 40, 20] }}
              transition={{ duration: 1, delay: i * 0.2, repeat: Infinity }}
              className="w-2 bg-slate-300 rounded-full"
            />
          ))}
          <Lightbulb className="w-10 h-10 text-slate-400 mx-2" />
        </div>
      )}
      {type === "solution" && (
        <motion.div
          className="relative"
          animate={{
            filter: ["drop-shadow(0 0 0px #3b82f6)", "drop-shadow(0 0 10px #3b82f6)", "drop-shadow(0 0 0px #3b82f6)"],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Zap className="w-16 h-16 text-primary fill-primary/10" />
        </motion.div>
      )}
    </div>
  );
};

const About = () => {
  const [selectedMember, setSelectedMember] = useState<any>(null);

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-primary/10">
      <Navigation />

      <main className="relative">
        {/* --- HERO --- */}
        <section className="relative h-[80vh] flex items-center justify-center overflow-hidden px-6">
          <BackgroundBeams className="opacity-20" />
          <motion.div {...fadeInUp} className="text-center z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-slate-200 bg-slate-50 text-slate-500 text-[10px] font-mono mb-8 tracking-[0.2em] uppercase">
              <Activity className="w-3 h-3 text-primary animate-pulse" /> Scalgent OS v2
            </div>
            <h1 className="text-6xl md:text-9xl font-bold tracking-tighter mb-8 leading-[0.85]">
              CRAFTING <br /> <span className="text-primary">AUTONOMY.</span>
            </h1>
            <p className="text-lg text-slate-500 max-w-xl mx-auto font-light">
              We engineer high-fidelity systems that transform manual friction into scalable operational velocity.
            </p>
          </motion.div>
        </section>

        {/* --- MISSION & VISION: EMPHASIS SECTION --- */}
        <section className="py-32 bg-slate-50 border-y border-slate-100">
          <div className="container px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <motion.div {...fadeInUp} className="group">
                <AnimatedIllustration type="mission" />
                <span className="text-primary font-mono text-xs font-bold tracking-widest uppercase mb-4 block">
                  Our Purpose
                </span>
                <h2 className="text-4xl font-bold mb-6 tracking-tight">The Mission.</h2>
                <p className="text-xl text-slate-500 font-light leading-relaxed">
                  To partner with businesses to strengthen their operations by solving real problems, building practical
                  systems, and enabling teams to scale confidently and succeed sustainably.
                </p>
              </motion.div>

              <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="group">
                <AnimatedIllustration type="vision" />
                <span className="text-primary font-mono text-xs font-bold tracking-widest uppercase mb-4 block">
                  The North Star
                </span>
                <h2 className="text-4xl font-bold mb-6 tracking-tight">The Vision.</h2>
                <p className="text-xl text-slate-500 font-light leading-relaxed">
                  A world where businesses thrive through strong, well-supported operations — empowered by clear systems
                  that enable growth, resilience, and long-term success.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* --- CORE PHILOSOPHY: PROBLEM/SOLUTION --- */}
        <section className="py-32">
          <div className="container px-6">
            <motion.div {...fadeInUp} className="max-w-3xl mb-20">
              <span className="text-slate-400 font-mono text-xs font-bold tracking-widest uppercase mb-4 block">
                01 / Methodology
              </span>
              <h2 className="text-5xl font-bold tracking-tight">
                Architecture over <br />
                Tools.
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <motion.div
                {...fadeInUp}
                className="p-12 rounded-[2.5rem] bg-white border border-slate-100 shadow-sm relative overflow-hidden group"
              >
                <div className="relative z-10">
                  <AnimatedIllustration type="problem" />
                  <h3 className="text-2xl font-bold mb-4 text-slate-400">The Friction</h3>
                  <p className="text-slate-500 leading-relaxed">
                    Most businesses run digital marketing and SOPs manually. This wastes time, adds stress, and creates
                    a ceiling for revenue while competitors move faster.
                  </p>
                </div>
              </motion.div>

              <motion.div
                {...fadeInUp}
                transition={{ delay: 0.2 }}
                className="p-12 rounded-[2.5rem] bg-slate-900 text-white shadow-2xl relative overflow-hidden group"
              >
                <div className="relative z-10">
                  <AnimatedIllustration type="solution" />
                  <h3 className="text-2xl font-bold mb-4 text-primary">The Scalgent Gap</h3>
                  <p className="text-slate-400 leading-relaxed">
                    We design AI-powered marketing systems and automated SOPs that remove repetitive tasks. No more
                    bottlenecks, just seamless growth pipelines.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* --- TEAM: OPERATOR GRID --- */}
        <section className="py-32 bg-white">
          <div className="container px-6">
            <motion.div {...fadeInUp} className="flex justify-between items-end mb-16">
              <h2 className="text-5xl font-bold tracking-tight">Operators.</h2>
              <span className="font-mono text-[10px] text-slate-400 uppercase tracking-widest">Active_Members: 07</span>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {[
                {
                  name: "Kier Siquete",
                  role: "Founder & CEO",
                  img: kierImage,
                  bio: "Kier is a visionary entrepreneur who recognized that manual work slows growth, launching Scalgent to bring smarter systems.",
                },
                {
                  name: "Robert Cabras",
                  role: "AI Specialist",
                  img: robertImage,
                  bio: "Transforms complex tasks into smooth automated workflows with experience in real estate operations.",
                },
                {
                  name: "Armageddon Vivas",
                  role: "SEO & AI",
                  img: armageddonImage,
                  bio: "Builds systems that eliminate data entry and follow-ups, enabling teams to focus on performance.",
                },
                {
                  name: "Dawn Solomon",
                  role: "SEO & AI",
                  img: dawnImage,
                  bio: "Specializes in AI-driven systems and WordPress/Shopify SEO strategies.",
                },
                {
                  name: "Arthur Kim Pisano",
                  role: "AI & GHL",
                  img: arthurImage,
                  bio: "Creates smart automations and API connections that help businesses operate cleaner.",
                },
                {
                  name: "Cholo Mercado",
                  role: "IT & AI",
                  img: choloImage,
                  bio: "Replaces repetitive tasks with smart automations using n8n and GoHighLevel.",
                },
                {
                  name: "Jayson Ramos",
                  role: "Workflow Critic",
                  img: jaysonImage,
                  bio: "Creates automated workflows that improve how businesses operate daily.",
                },
              ].map((member, i) => (
                <motion.div
                  key={member.name}
                  {...fadeInUp}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setSelectedMember(member)}
                  className="group cursor-pointer"
                >
                  <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-slate-100 grayscale hover:grayscale-0 transition-all duration-700">
                    <img
                      src={member.img}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute bottom-3 left-3 right-3 text-white opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all">
                      <p className="text-[10px] font-mono text-primary font-bold uppercase">{member.role}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs font-bold">
                    {member.name.split(" ")[0]} <span className="text-slate-300">/ {member.name.split(" ")[1]}</span>
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* --- DIFFERENTIATORS --- */}
        <section className="py-32 border-t border-slate-100">
          <div className="container px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              {[
                {
                  icon: Cpu,
                  title: "Architecture First",
                  desc: "We don't just plan—we build scale-ready systems designed to grow with you.",
                },
                {
                  icon: Layers,
                  title: "Complete Ownership",
                  desc: "You own every system, every line of logic, and every process we build.",
                },
                {
                  icon: ShieldCheck,
                  title: "Continuous Optimization",
                  desc: "Optimization never ends. We refine until the system is bulletproof.",
                },
              ].map((item, i) => (
                <motion.div key={i} {...fadeInUp} transition={{ delay: i * 0.2 }}>
                  <item.icon className="w-8 h-8 text-primary mb-6" />
                  <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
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
            <DialogContent className="sm:max-w-[450px] p-0 border-none bg-white rounded-[2rem] overflow-hidden">
              <div className="p-10">
                <img src={selectedMember.img} className="w-20 h-20 rounded-2xl grayscale mb-6" />
                <h3 className="text-2xl font-bold">{selectedMember.name}</h3>
                <p className="text-primary font-mono text-[10px] uppercase tracking-widest mb-6">
                  {selectedMember.role}
                </p>
                <p className="text-slate-500 font-light leading-relaxed">{selectedMember.bio}</p>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </AnimatePresence>
    </div>
  );
};

export default About;
