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
  Handshake,
  Cpu,
  Globe,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import BackgroundBeams from "@/components/BackgroundBeams";
import CalendlyModal from "@/components/CalendlyModal";

// Team and Data remain same as original...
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
  const [isCalendlyOpen, setIsCalendlyOpen] = useState(false);
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: targetRef });

  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);

  return (
    <div className="min-h-screen bg-[#030712] text-slate-50 selection:bg-primary/30">
      <Navigation />

      <main className="relative">
        {/* --- HERO: BEYOND MINIMALISM --- */}
        <section ref={targetRef} className="relative h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <BackgroundBeams className="opacity-60" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#030712]/50 to-[#030712]" />
          </div>

          <motion.div style={{ opacity, scale }} className="container relative z-10 px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-mono mb-8 tracking-widest uppercase">
                <Sparkles className="w-3 h-3" /> System Architecture v2.0
              </div>
              <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 leading-[0.9]">
                ENGINEERING <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-emerald-400">
                  AUTONOMY
                </span>
              </h1>
              <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
                Scalgent builds high-fidelity AI nervous systems for modern enterprises. We don't just automate; we
                evolve your operations.
              </p>
            </motion.div>
          </motion.div>

          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-slate-500">Scroll to Explore</span>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-px h-12 bg-gradient-to-b from-primary to-transparent"
            />
          </div>
        </section>

        {/* --- THE CORE: NEUMORPHIC GRID --- */}
        <section className="py-32 container px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                The Bottleneck <br />
                <span className="text-slate-500">Ends Here.</span>
              </h2>
              <p className="text-slate-400 mb-8 leading-relaxed">
                Legacy systems are the "silent killer" of growth. We replace friction with flow using cross-platform
                neural integration and automated SOPs.
              </p>
              <div className="space-y-4">
                {[
                  { icon: Cpu, text: "AI-First Logic Engines" },
                  { icon: Globe, text: "Global Scale Architecture" },
                  { icon: ShieldCheck, text: "100% Data Sovereignty" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm font-mono text-slate-300">
                    <item.icon className="w-4 h-4 text-primary" />
                    {item.text}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">
              <motion.div
                whileHover={{ y: -5 }}
                className="p-8 rounded-3xl bg-slate-900/50 border border-slate-800 backdrop-blur-md relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Lightbulb size={80} />
                </div>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="w-8 h-[1px] bg-red-500" /> Friction
                </h3>
                <p className="text-sm text-slate-400">
                  Manual digital marketing and fragmented SOPs lead to 40% efficiency leaks in traditional models.
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -5 }}
                className="p-8 rounded-3xl bg-primary/5 border border-primary/20 backdrop-blur-md relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity text-primary">
                  <Zap size={80} />
                </div>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-primary">
                  <span className="w-8 h-[1px] bg-primary" /> Velocity
                </h3>
                <p className="text-sm text-slate-300">
                  Scalgent closes the gap. Our systems eliminate repetitive tasks, allowing your core talent to focus on
                  high-leverage growth.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* --- THE TEAM: BENTO GRID --- */}
        <section className="py-32 bg-[#050a18]">
          <div className="container px-6">
            <div className="mb-20">
              <h2 className="text-3xl font-mono text-primary mb-4 tracking-tighter">// THE_OPERATORS</h2>
              <p className="text-5xl font-bold tracking-tight">
                Built by Engineers. <br />
                Led by Visionaries.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
              {team.map((member, i) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setSelectedMember(member)}
                  className="relative aspect-[3/4] group cursor-pointer overflow-hidden rounded-2xl bg-slate-900"
                >
                  <img
                    src={member.image}
                    alt={member.name}
                    className="absolute inset-0 w-full h-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-110 opacity-60 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 p-4 translate-y-2 group-hover:translate-y-0 transition-transform">
                    <p className="text-[10px] font-mono text-primary uppercase mb-1">{member.role.split(" ")[0]}</p>
                    <p className="text-xs font-bold leading-none">{member.name}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* --- CTA: HIGH TECH TERMINAL --- */}
        <section className="py-32 relative">
          <div className="container px-6">
            <div className="max-w-5xl mx-auto rounded-[2rem] bg-gradient-to-br from-slate-900 to-black border border-slate-800 p-12 md:p-20 relative overflow-hidden text-center">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />

              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <Handshake className="w-12 h-12 text-primary mx-auto mb-8 opacity-50" />
                <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                  Ready to <span className="italic font-light">Synthesize?</span>
                </h2>
                <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
                  Deploy a custom AI workforce today. No overhead, no technical debt, just pure operational power.
                </p>

                <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                  <motion.button
                    onClick={() => setIsCalendlyOpen(true)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-primary text-black font-bold rounded-full flex items-center gap-2 group shadow-[0_0_20px_rgba(59,130,246,0.3)]"
                  >
                    INITIALIZE GROWTH
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </motion.button>
                  <div className="flex gap-6">
                    {["24/7 Support", "Custom APIs", "Zero Latency"].map((label) => (
                      <span key={label} className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                        {label}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <Footer />
      </main>

      {/* --- MODAL: GLASSMORPHISM --- */}
      <AnimatePresence>
        {selectedMember && (
          <Dialog open={!!selectedMember} onOpenChange={() => setSelectedMember(null)}>
            <DialogContent className="sm:max-w-[600px] p-0 bg-transparent border-none overflow-hidden">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="bg-slate-900/80 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 flex flex-col md:flex-row gap-8 items-center md:items-start"
              >
                <img src={selectedMember.image} className="w-32 h-32 rounded-2xl object-cover ring-4 ring-primary/20" />
                <div>
                  <h3 className="text-3xl font-bold mb-1">{selectedMember.name}</h3>
                  <p className="text-primary font-mono text-sm mb-6 uppercase tracking-tighter">
                    {selectedMember.role}
                  </p>
                  <p className="text-slate-300 leading-relaxed font-light">{selectedMember.description}</p>
                  <div className="mt-8 flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary/20 cursor-pointer transition-colors">
                      <Globe className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </DialogContent>
          </Dialog>
        )}
      </AnimatePresence>

      <CalendlyModal isOpen={isCalendlyOpen} onClose={() => setIsCalendlyOpen(false)} />
    </div>
  );
};

export default About;
