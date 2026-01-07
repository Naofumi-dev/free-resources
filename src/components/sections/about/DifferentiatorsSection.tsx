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


// "Synergetic Architecture" - A constructive, layered assembly of a modular structure
const DifferentiatorIllustration = () => {
  return (
    <div className="relative w-full max-w-md aspect-square mx-auto flex items-center justify-center pt-10">
      {/* Background illumination */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/10 rounded-full blur-[100px] opacity-20" />
      
      <svg viewBox="0 0 400 400" className="w-full h-full text-slate-400 overflow-visible">
        <defs>
          <linearGradient id="beamGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
          </linearGradient>
          <filter id="layerShadow">
            <feDropShadow dx="0" dy="8" stdDeviation="12" floodOpacity="0.05" />
          </filter>
        </defs>

        {/* Blueprint Grid (Perspective) */}
        <g transform="translate(200, 240) scale(1, 0.5)">
           <circle r="180" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" className="opacity-20" />
           {Array.from({ length: 8 }).map((_, i) => (
             <line 
                key={i} 
                x1="-180" y1={-180 + i * 51} x2="180" y2={-180 + i * 51} 
                stroke="currentColor" strokeWidth="0.5" className="opacity-10" 
             />
           ))}
           {Array.from({ length: 8 }).map((_, i) => (
             <line 
                key={`v-${i}`} 
                x1={-180 + i * 51} y1="-180" x2={-180 + i * 51} y2="180" 
                stroke="currentColor" strokeWidth="0.5" className="opacity-10" 
             />
           ))}
        </g>

        {/* The Structure - Multi-layered construction */}
        <g transform="translate(200, 220)">
          {/* Bottom Plate */}
          <motion.path
            d="M -80,0 L 0,40 L 80,0 L 0,-40 Z"
            fill="white"
            stroke="currentColor"
            strokeWidth="0.5"
            className="opacity-40"
            filter="url(#layerShadow)"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 0.4, y: 0 }}
            transition={{ duration: 1 }}
          />

          {/* Middle Plate (Floating) */}
          <motion.path
            d="M -60,-40 L 0,-10 L 60,-40 L 0,-70 Z"
            fill="white"
            stroke="hsl(var(--primary))"
            strokeWidth="1"
            className="opacity-60"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 0.6, y: -20 }}
            transition={{ duration: 1.5, delay: 0.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
            filter="url(#layerShadow)"
          />

          {/* Top Plate (Core) */}
          <motion.path
            d="M -40,-80 L 0,-60 L 40,-80 L 0,-100 Z"
            fill="hsl(var(--primary))"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1, y: -40 }}
            transition={{ duration: 2, delay: 1, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
            className="shadow-xl"
          />

          {/* Vertical Connecting Light Beams */}
          {[
            { x: 0, y: 40, toY: -100, delay: 0 },
            { x: -80, y: 0, toY: -40, delay: 0.2 },
            { x: 80, y: 0, toY: -40, delay: 0.2 },
          ].map((beam, i) => (
            <motion.line
              key={i}
              x1={beam.x} y1={beam.y} x2={beam.x} y2={beam.toY}
              stroke="url(#beamGradient)"
              strokeWidth="1"
              strokeDasharray="4 4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 1.5 }}
            />
          ))}
        </g>

        {/* Sync Drawing Beams - The "Partnership" Action */}
        <g transform="translate(200, 220)">
          {/* Beam Left (Client Intent) */}
          <motion.g
            animate={{ 
              x: [-120, -100, -120],
              y: [0, -40, 0]
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <rect x="-2" y="0" width="4" height="60" fill="currentColor" className="opacity-20" />
            <circle r="4" fill="currentColor" className="opacity-40" />
            <motion.line 
               x1="0" y1="0" x2="40" y2="-40" 
               stroke="currentColor" strokeWidth="1" strokeDasharray="2 2"
               className="opacity-30"
            />
          </motion.g>

          {/* Beam Right (Scalgent Action) */}
          <motion.g
            animate={{ 
              x: [120, 100, 120],
              y: [0, -40, 0]
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          >
            <rect x="-2" y="0" width="4" height="60" fill="hsl(var(--primary))" className="opacity-20" />
            <circle r="4" fill="hsl(var(--primary))" />
            <motion.line 
               x1="0" y1="0" x2="-40" y2="-40" 
               stroke="hsl(var(--primary))" strokeWidth="1" strokeDasharray="2 2"
               className="opacity-30"
            />
          </motion.g>
        </g>

        {/* Connection Points (Nodes) */}
        {[
          { cx: 120, cy: 220 },
          { cx: 280, cy: 220 },
          { cx: 200, cy: 180 },
          { cx: 200, cy: 120 },
        ].map((node, i) => (
          <motion.circle
            key={i}
            cx={node.cx}
            cy={node.cy}
            r="3"
            fill="white"
            stroke="hsl(var(--primary))"
            strokeWidth="1.5"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1 + i * 0.2 }}
            animate={{ opacity: [0.5, 1, 0.5] }}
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
