import { motion } from "framer-motion";
import { Handshake, Lightbulb, TrendingUp, Puzzle, Building } from "lucide-react";

const differentiators = [
  {
    icon: Handshake,
    title: "Partner-first mindset",
    description: "We work with you, not just for you. Your challenges become our challenges.",
  },
  {
    icon: Lightbulb,
    title: "Solution-driven approach",
    description: "We solve problems first, then choose the right tools — not the other way around.",
  },
  {
    icon: TrendingUp,
    title: "Sustainability focus",
    description: "We build for long-term success, not short-term wins that create future problems.",
  },
  {
    icon: Puzzle,
    title: "Multi-service capability",
    description: "Operations support across automation, development, marketing, and beyond.",
  },
  {
    icon: Building,
    title: "Real-world understanding",
    description: "We understand how businesses actually operate, not just the technology layer.",
  },
];


// "Partnership Nexus" - Visualizing two entities coming together to form a common, glowing core
const DifferentiatorIllustration = () => {
  return (
    <div className="relative w-full max-w-md aspect-square mx-auto flex items-center justify-center pt-10">
      {/* Background illumination */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-primary/20 rounded-full blur-[120px] opacity-20" />
      
      <svg viewBox="0 0 400 400" className="w-full h-full text-slate-400 overflow-visible">
        <defs>
          <linearGradient id="bridgeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.2" />
            <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.2" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* The Connection Grid */}
        <g transform="translate(200, 200) rotate(45)">
          <rect x="-140" y="-140" width="280" height="280" fill="none" stroke="currentColor" strokeWidth="0.5" className="opacity-10" />
          <line x1="-140" y1="0" x2="140" y2="0" stroke="currentColor" strokeWidth="0.5" className="opacity-10" />
          <line x1="0" y1="-140" x2="0" y2="140" stroke="currentColor" strokeWidth="0.5" className="opacity-10" />
        </g>

        {/* Left Entity - The Business */}
        <motion.g
          initial={{ x: -20, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Base Platform */}
          <path d="M 60,200 L 100,180 L 140,200 L 100,220 Z" fill="white" stroke="currentColor" strokeWidth="1" className="opacity-30" />
          {/* Abstract Nodes */}
          <motion.rect 
            x="95" y="150" width="10" height="40" 
            fill="currentColor" className="opacity-20"
            animate={{ height: [40, 60, 40] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <circle cx="100" cy="150" r="4" fill="currentColor" className="opacity-40" />
        </motion.g>

        {/* Right Entity - Scalgent AI */}
        <motion.g
          initial={{ x: 20, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Base Platform */}
          <path d="M 260,200 L 300,180 L 340,200 L 300,220 Z" fill="hsl(var(--primary))" stroke="hsl(var(--primary))" strokeWidth="1" className="opacity-20" />
          {/* Abstract Nodes */}
          <motion.rect 
            x="295" y="150" width="10" height="60" 
            fill="hsl(var(--primary))" className="opacity-40"
            animate={{ height: [60, 40, 60] }}
            transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
          />
          <circle cx="300" cy="150" r="6" fill="hsl(var(--primary))" className="shadow-lg" />
        </motion.g>

        {/* The Partnership Bridge */}
        <g>
          {/* Central Connecting Beams */}
          <motion.path
            d="M 120,200 Q 200,140 280,200"
            fill="none"
            stroke="url(#bridgeGradient)"
            strokeWidth="2"
            strokeDasharray="10 10"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.5 }}
          />
          <motion.path
            d="M 120,200 Q 200,260 280,200"
            fill="none"
            stroke="url(#bridgeGradient)"
            strokeWidth="2"
            strokeDasharray="10 10"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.5 }}
          />

          {/* Flowing Data Particles */}
          {[0, 1, 2].map((i) => (
            <motion.circle
              key={i}
              r="3"
              fill="hsl(var(--primary))"
              animate={{
                cx: [120, 300],
                cy: [200, 200],
                opacity: [0, 1, 0],
                scale: [0.5, 1, 0.5]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 1,
                ease: "easeInOut"
              }}
              style={{ filter: "drop-shadow(0 0 8px hsl(var(--primary)))" }}
            />
          ))}
        </g>

        {/* Central Handshake Nexus */}
        <motion.g
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", damping: 10, delay: 1 }}
        >
          {/* Glowing Nexus Ring */}
          <motion.circle
            cx="200"
            cy="200"
            r="45"
            fill="hsl(var(--primary) / 0.05)"
            stroke="hsl(var(--primary))"
            strokeWidth="1"
            strokeDasharray="5 5"
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          />
          <motion.circle
            cx="200"
            cy="200"
            r="55"
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="0.5"
            className="opacity-20"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 4, repeat: Infinity }}
          />

          {/* Icon Container */}
          <foreignObject x="175" y="175" width="50" height="50">
            <div className="w-full h-full flex items-center justify-center text-primary">
              <Handshake className="w-10 h-10" style={{ filter: "drop-shadow(0 0 10px hsl(var(--primary)))" }} />
            </div>
          </foreignObject>
        </motion.g>

        {/* Floating Sync Particles */}
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.circle
            key={`p-${i}`}
            r={Math.random() * 2}
            fill="currentColor"
            className="opacity-20"
            initial={{ 
              x: 150 + Math.random() * 100, 
              y: 150 + Math.random() * 100 
            }}
            animate={{ 
              y: [null, Math.random() * -40 + 20],
              opacity: [0.1, 0.3, 0.1]
            }}
            transition={{ 
              duration: 3 + Math.random() * 2, 
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </svg>
    </div>
  );
};




const DifferentiatorsSection = () => {
  return (
    <section className="py-24 border-t border-border/50 bg-background relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      
      <div className="container px-6 relative z-10">
        {/* Row 1: Header + Illustration */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-mono text-xs font-semibold tracking-[0.2em] uppercase mb-6 block">
              What Makes Us Different
            </span>
            <h2 className="text-3xl md:text-6xl font-bold tracking-tight mb-8">
              Built for
              <br />
              <span className="text-muted-foreground">partnership.</span>
            </h2>
            <p className="text-xl text-muted-foreground font-light leading-relaxed max-w-xl">
              We are not a typical automation agency. We are operational partners who 
              understand that every business is unique and deserves solutions tailored 
              to their specific needs.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: 20 }}
            whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="flex items-center justify-center"
          >
            <DifferentiatorIllustration />
          </motion.div>
        </div>

        {/* Row 2: Differentiator Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {differentiators.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="flex flex-col h-full bg-card/40 backdrop-blur-sm border border-border/50 p-8 rounded-[2rem] hover:bg-primary/5 hover:border-primary/20 transition-all duration-300 group cursor-default shadow-sm hover:shadow-xl"
            >
              <h3 className="font-bold text-xl text-foreground mb-4 group-hover:text-primary transition-colors">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-10 flex-grow font-light">
                {item.description}
              </p>
              <div className="mt-auto flex justify-center">
                <div className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center group-hover:bg-primary group-hover:shadow-[0_0_20px_rgba(var(--primary),0.4)] transition-all duration-500">
                  <item.icon className="w-6 h-6 text-muted-foreground group-hover:text-white transition-colors" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DifferentiatorsSection;
