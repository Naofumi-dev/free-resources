import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: "easeOut" as const },
};

// Minimal, flat-style human figure
const HumanFigure = ({ className, action = "stand" }: { className?: string, action?: "stand" | "panel" | "walk" | "schematic" }) => (
  <motion.g className={className}>
    {/* Head */}
    <circle cx="0" cy="-15" r="4" fill="currentColor" />
    {/* Body */}
    <path d="M-4 -8 L4 -8 L3 5 L-3 5 Z" fill="currentColor" />
    {/* Arms */}
    <motion.path 
      d={action === "panel" ? "M-4 -6 L-8 -2 M4 -6 L8 -2" : "M-4 -6 L-6 2 M4 -6 L6 2"} 
      stroke="currentColor" 
      strokeWidth="1.5" 
      strokeLinecap="round" 
      animate={action === "walk" ? { rotate: [0, 10, -10, 0] } : {}}
      transition={{ duration: 1, repeat: Infinity }}
    />
    {/* Legs */}
    <motion.path 
      d="M-1.5 5 L-2.5 12 M1.5 5 L2.5 12" 
      stroke="currentColor" 
      strokeWidth="1.5" 
      strokeLinecap="round"
      animate={action === "walk" ? { d: ["M-1.5 5 L-3 12 M1.5 5 L1 12", "M-1.5 5 L 0 12 M1.5 5 L4 12", "M-1.5 5 L-3 12 M1.5 5 L1 12"] } : {}}
      transition={{ duration: 0.8, repeat: Infinity }}
    />
  </motion.g>
);

// Abstract, flat-style assembly illustration
const AbstractConstructionIllustration = () => {
  const mainPath = "M195.159 135.135 C 188.295 136.213,181.622 139.723,176.819 144.782 C 171.240 150.659,118.993 209.577,118.188 210.899 C 112.671 219.959,117.589 232.057,127.856 234.683 C 129.655 235.143,130.711 235.189,139.629 235.189 L 149.426 235.189 162.403 224.058 C 175.483 212.839,176.045 212.417,177.935 212.413 C 179.422 212.410,181.672 213.843,182.555 215.355 C 182.753 215.695,182.899 218.232,182.988 222.905 C 183.201 234.093,182.076 233.397,199.963 233.397 L 212.865 233.397 214.219 232.690 C 216.596 231.448,216.763 230.874,216.763 223.923 C 216.763 215.722,217.126 214.428,219.830 212.998 C 222.771 211.442,222.951 211.556,237.748 224.291 L 250.416 235.194 260.909 235.111 C 270.696 235.034,271.507 234.993,272.970 234.502 C 282.741 231.220,287.113 219.606,281.838 210.942 C 281.030 209.615,229.320 151.278,223.302 144.903 C 216.254 137.439,205.114 133.572,195.159 135.135";
  
  return (
    <div className="relative w-full max-w-6xl aspect-[2/1] mx-auto bg-white overflow-hidden flex items-center justify-center pt-8">
      <svg viewBox="0 0 1000 400" className="w-full h-full text-slate-400 overflow-visible">
        {/* Abstract Background Elements */}
        <circle cx="500" cy="200" r="180" fill="#f8fafc" />
        <path d="M400 100 L600 100 L600 300 L400 300 Z" fill="none" stroke="#f1f5f9" strokeWidth="1" />

        {/* Modular Spaceship (The Logo) */}
        <g transform="translate(500, 180) scale(1.8) translate(-200, -200)">
          {/* Base Wireframe (The Vision) */}
          <path d={mainPath} fill="none" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4 2" />
          
          {/* Structural Segments (Assembled Modularly) */}
          {/* Top Nose Section */}
          <motion.path 
            d="M176.819 144.782 C 181.622 139.723,188.295 136.213,195.159 135.135 C 205.114 133.572,216.254 137.439,223.302 144.903" 
            fill="none" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          />

          {/* Wing Sections */}
          <motion.path 
            d="M118.188 210.899 C 112.671 219.959,117.589 232.057,127.856 234.683 L 149.426 235.189 162.403 224.058" 
            fill="#e2e8f0"
            initial={{ y: 100, x:-50, opacity: 0 }}
            animate={{ y: 0, x:0, opacity: 1 }}
            transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 3.5, delay: 0.5 }}
          />
          <motion.path 
            d="M281.838 210.942 C 287.113 219.606,282.741 231.220,272.970 234.502 L 250.416 235.194 237.748 224.291" 
            fill="#e2e8f0"
            initial={{ y: 100, x:50, opacity: 0 }}
            animate={{ y: 0, x:0, opacity: 1 }}
            transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 3.5, delay: 0.5 }}
          />

          {/* Main Core Body */}
          <motion.path 
            d={mainPath} 
            fill="#94a3b8" 
            fillOpacity="0.4"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3, delay: 1 }}
          />

          {/* The Eyes (System/Awareness) */}
          <motion.circle cx="178" cy="183" r="10" fill="white" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2, duration: 0.5, repeat: Infinity, repeatDelay: 4.5 }} />
          <motion.circle cx="222" cy="183" r="10" fill="white" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2.2, duration: 0.5, repeat: Infinity, repeatDelay: 4.3 }} />
        </g>

        {/* Crane & Machinery */}
        <g transform="translate(750, 50)">
          <motion.g 
            animate={{ rotate: [-2, 2, -2] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <rect x="-2" y="0" width="4" height="280" fill="#f1f5f9" />
            <rect x="-120" y="0" width="140" height="4" fill="#cbd5e1" />
            {/* Trolley */}
            <motion.rect 
              x="-80" y="-2" width="20" height="8" fill="#94a3b8"
              animate={{ x: [-80, -20, -80] }}
              transition={{ duration: 10, repeat: Infinity }}
            />
            {/* Winch & Hook */}
            <motion.line 
              x1="-50" y1="4" x2="-50" y2="150" 
              stroke="#cbd5e1" strokeWidth="1"
              animate={{ y2: [150, 80, 150] }}
              transition={{ duration: 5, repeat: Infinity }}
            />
            <motion.rect 
              x="-65" y="0" width="30" height="10" rx="2" fill="#3b82f6" fillOpacity="0.3"
              animate={{ y: [150, 80, 150] }}
              transition={{ duration: 5, repeat: Infinity }}
            />
          </motion.g>
        </g>

        {/* Crew Teams - Abstract & Stylized */}
        {/* Team A - Top left assembly */}
        <g transform="translate(350, 150)">
          <HumanFigure action="panel" className="text-blue-500/40" />
          <motion.rect x="-15" y="-12" width="10" height="10" fill="#e2e8f0" animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity }} />
        </g>

        {/* Team B - Schematic Review */}
        <g transform="translate(200, 280)">
          <HumanFigure action="schematic" className="text-slate-400" />
          <g transform="translate(30, 0)">
            <HumanFigure action="schematic" className="text-slate-500" />
          </g>
          {/* Schematic Table */}
          <rect x="-20" y="12" width="80" height="2" fill="#f1f5f9" />
          <path d="M10 -5 L40 -5 L40 10 L10 10 Z" fill="white" stroke="#e2e8f0" strokeWidth="0.5" />
        </g>

        {/* Team C - Panel Placement */}
        <g transform="translate(680, 280)">
          <motion.g animate={{ x: [-20, 20, -20] }} transition={{ duration: 5, repeat: Infinity }}>
             <HumanFigure action="walk" className="text-slate-300" />
          </motion.g>
        </g>

        {/* Ground Architecture */}
        <line x1="100" y1="310" x2="900" y2="310" stroke="#f1f5f9" strokeWidth="1" />
        <rect x="150" y="310" width="700" height="40" fill="#f8fafc" fillOpacity="0.5" />
      </svg>
    </div>
  );
};

const MissionVisionSection = () => {
  return (
    <section className="py-24 bg-white relative z-10 overflow-hidden border-t border-border/10 lg:min-h-screen lg:flex lg:items-center" >
      <div className="container px-6 relative z-10">
        {/* Global Illustration at the top */}
        <motion.div
           initial={{ y: 100, opacity: 0 }}
           whileInView={{ y: 0, opacity: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 1, delay: 0.4 }}
           className="w-full"
        >
          <AbstractConstructionIllustration />
        </motion.div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-32 items-start">
          {/* Mission - Left Column, Text Right */}
          <motion.div 
            {...fadeInUp}
            className="lg:text-right flex flex-col lg:items-end"
          >
            <div className="inline-flex items-center gap-3 mb-6 lg:flex-row-reverse">
              <span className="text-primary font-mono text-xs font-semibold tracking-[0.2em] uppercase">
                Our Mission
              </span>
              <div className="h-px w-8 bg-primary" />
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-8">
              Purpose-built
              <br />
              <span className="text-muted-foreground">for growth.</span>
            </h2>
            <p className="text-lg text-muted-foreground font-light leading-relaxed max-w-md">
              Scalgent partners with businesses to strengthen their operations by solving 
              real problems, building practical systems, and enabling teams to work smarter, 
              scale confidently, and succeed sustainably.
            </p>
          </motion.div>

          {/* Vision - Right Column, Text Left */}
          <motion.div 
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: 0.2 }}
            className="text-left flex flex-col items-start"
          >
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="text-primary font-mono text-xs font-semibold tracking-[0.2em] uppercase">
                Our Vision
              </span>
              <div className="h-px w-8 bg-primary" />
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-8">
              Systemic
              <br />
              <span className="text-muted-foreground">resilience.</span>
            </h2>
            <p className="text-lg text-muted-foreground font-light leading-relaxed max-w-md">
              A world where businesses thrive through strong, well-supported operations — 
              empowered by clear systems that enable growth, resilience, and long-term success.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MissionVisionSection;
