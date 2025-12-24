import { useState, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, Activity, Cpu, Layers, ShieldCheck, Minus, Plus, ChevronRight } from "lucide-react";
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
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 1, ease: [0.16, 1, 0.3, 1] },
};

const LottieLikeAnimation = ({ type }: { type: "mission" | "vision" | "philosophy" }) => {
  if (type === "mission") {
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
  }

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

const About = () => {
  const [selectedMember, setSelectedMember] = useState<any>(null);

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

      <main>
        {/* --- HERO --- */}
        <section className="relative h-[70vh] flex items-center justify-center overflow-hidden px-6">
          <BackgroundBeams className="opacity-20" />
          <motion.div {...fadeInUp} className="text-center z-10">
            <h1 className="text-6xl md:text-[120px] font-bold tracking-tighter leading-[0.8] mb-8">
              SCAL<span className="text-primary italic">GENT</span>
            </h1>
            <p className="text-sm md:text-base font-mono uppercase tracking-[0.4em] text-slate-400">
              Architecting Autonomy for Modern Enterprise
            </p>
          </motion.div>
        </section>

        {/* --- MISSION (Text | Illustration) --- */}
        <section className="py-24 border-t border-slate-100">
          <div className="container px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <motion.div {...fadeInUp}>
                <span className="text-primary font-mono text-xs font-bold tracking-widest uppercase mb-6 block">
                  01 // The Mission
                </span>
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
                <LottieLikeAnimation type="mission" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* --- VISION (Illustration | Text) --- */}
        <section className="py-24 bg-slate-50/50">
          <div className="container px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <motion.div {...fadeInUp} className="order-2 lg:order-1 flex justify-center lg:justify-start">
                <LottieLikeAnimation type="vision" />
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

        {/* --- PHILOSOPHY REDESIGN --- */}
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

              <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="space-y-8">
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

        {/* --- TEAM --- */}
        <section className="py-32 bg-slate-50">
          <div className="container px-6">
            <motion.div {...fadeInUp} className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <h2 className="text-5xl font-bold tracking-tight">The Operators.</h2>
              <p className="font-mono text-[10px] text-slate-400 uppercase tracking-widest">Active_Members: 07</p>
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
                  <div className="relative aspect-[3/4] overflow-hidden rounded-2xl grayscale transition-all duration-700 group-hover:grayscale-0">
                    <img
                      src={member.image}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <p className="mt-4 text-[10px] font-bold uppercase tracking-widest text-slate-400 group-hover:text-primary transition-colors">
                    {member.name.split(" ")[0]}
                  </p>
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
            <DialogContent className="sm:max-w-[450px] p-0 border-none bg-white rounded-3xl overflow-hidden">
              <div className="p-10">
                <img src={selectedMember.image} className="w-20 h-20 rounded-2xl grayscale mb-6" />
                <h3 className="text-2xl font-bold">{selectedMember.name}</h3>
                <p className="text-primary font-mono text-[10px] uppercase tracking-widest mb-6">
                  {selectedMember.role}
                </p>
                <p className="text-slate-500 font-light leading-relaxed">{selectedMember.description}</p>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </AnimatePresence>
    </div>
  );
};

export default About;
