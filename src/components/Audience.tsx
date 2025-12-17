import { useRef, useState } from "react";

const audiences = [
  {
    title: "Companies Preparing for Growth",
    position: "top-left"
  },
  {
    title: "Teams Outgrowing Manual Processes",
    position: "top-right"
  },
  {
    title: "Organizations Seeking Operational Leverage",
    position: "bottom-left"
  },
  {
    title: "Businesses Investing in Long-Term Systems",
    position: "bottom-right"
  }
];

// Modern minimalist building SVG
const BuildingIllustration = () => (
  <svg viewBox="0 0 120 160" className="w-full h-full">
    <defs>
      <linearGradient id="buildingGradient" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.9" />
        <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0.7" />
      </linearGradient>
      <linearGradient id="glassGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--background))" stopOpacity="0.9" />
        <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.2" />
      </linearGradient>
      <filter id="buildingGlow">
        <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
        <feMerge>
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    
    {/* Building base shadow */}
    <ellipse cx="60" cy="155" rx="35" ry="4" fill="hsl(var(--primary))" fillOpacity="0.15" />
    
    {/* Main building structure */}
    <g filter="url(#buildingGlow)">
      {/* Building body */}
      <rect x="25" y="40" width="70" height="115" fill="url(#buildingGradient)" rx="2" />
      
      {/* Building top section */}
      <rect x="35" y="20" width="50" height="25" fill="url(#buildingGradient)" rx="2" />
      
      {/* Antenna/spire */}
      <rect x="57" y="5" width="6" height="18" fill="hsl(var(--primary))" rx="1" />
      <circle cx="60" cy="5" r="3" fill="hsl(var(--secondary))" className="animate-pulse" />
      
      {/* Window grid */}
      {[0, 1, 2, 3, 4, 5, 6].map((row) => (
        [0, 1, 2, 3].map((col) => (
          <rect
            key={`window-${row}-${col}`}
            x={32 + col * 16}
            y={50 + row * 14}
            width="10"
            height="8"
            fill="url(#glassGradient)"
            rx="1"
            className={row % 2 === col % 2 ? "animate-pulse" : ""}
            style={{ animationDelay: `${(row + col) * 0.2}s`, animationDuration: '3s' }}
          />
        ))
      ))}
      
      {/* Entrance */}
      <rect x="48" y="135" width="24" height="20" fill="hsl(var(--background))" fillOpacity="0.8" rx="2" />
      <rect x="58" y="138" width="4" height="17" fill="hsl(var(--primary))" fillOpacity="0.3" />
    </g>
    
    {/* Connection point indicators */}
    <circle cx="25" cy="70" r="4" fill="hsl(var(--primary))" className="animate-pulse" />
    <circle cx="95" cy="70" r="4" fill="hsl(var(--secondary))" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
    <circle cx="25" cy="120" r="4" fill="hsl(var(--secondary))" className="animate-pulse" style={{ animationDelay: '1s' }} />
    <circle cx="95" cy="120" r="4" fill="hsl(var(--primary))" className="animate-pulse" style={{ animationDelay: '1.5s' }} />
  </svg>
);

const Audience = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const getGlowStyle = (cardRef: HTMLDivElement | null) => {
    if (!cardRef || !containerRef.current) return {};
    const rect = cardRef.getBoundingClientRect();
    const containerRect = containerRef.current.getBoundingClientRect();
    const cardCenterX = rect.left - containerRect.left + rect.width / 2;
    const cardCenterY = rect.top - containerRect.top + rect.height / 2;
    const distance = Math.sqrt(Math.pow(mousePos.x - cardCenterX, 2) + Math.pow(mousePos.y - cardCenterY, 2));
    const intensity = Math.max(0, 1 - distance / 400);
    const relativeX = ((mousePos.x - (rect.left - containerRect.left)) / rect.width) * 100;
    const relativeY = ((mousePos.y - (rect.top - containerRect.top)) / rect.height) * 100;
    return { "--glow-x": `${relativeX}%`, "--glow-y": `${relativeY}%`, "--glow-intensity": intensity } as React.CSSProperties;
  };

  // Card positions for the radial layout
  const cardPositions = [
    { top: '5%', left: '0%', lineStart: { x: 100, y: 100 }, lineEnd: { x: 0, y: 0 } },
    { top: '5%', right: '0%', lineStart: { x: 0, y: 100 }, lineEnd: { x: 100, y: 0 } },
    { bottom: '5%', left: '0%', lineStart: { x: 100, y: 0 }, lineEnd: { x: 0, y: 100 } },
    { bottom: '5%', right: '0%', lineStart: { x: 0, y: 0 }, lineEnd: { x: 100, y: 100 } },
  ];

  return (
    <section className="relative py-24 lg:py-12 bg-background overflow-hidden w-full">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <p className="text-sm font-medium tracking-widest text-primary/70 uppercase mb-4">Who We Serve</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Designed for <span className="gradient-text">Businesses Ready to Scale</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Strategic solutions for organizations at key growth stages
          </p>
        </div>

        <div 
          ref={containerRef}
          onMouseMove={handleMouseMove}
          className="relative max-w-5xl mx-auto h-[500px] md:h-[450px]"
        >
          {/* SVG Connection Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" preserveAspectRatio="none">
            <defs>
              <linearGradient id="lineGradient1" x1="100%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.6" />
                <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
              </linearGradient>
              <linearGradient id="lineGradient2" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="hsl(var(--secondary))" stopOpacity="0.6" />
                <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0.1" />
              </linearGradient>
              <linearGradient id="lineGradient3" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="hsl(var(--secondary))" stopOpacity="0.6" />
                <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0.1" />
              </linearGradient>
              <linearGradient id="lineGradient4" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.6" />
                <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            
            {/* Top-left line */}
            <path 
              d="M 25% 22% Q 35% 35% 42% 38%" 
              fill="none" 
              stroke="url(#lineGradient1)" 
              strokeWidth={hoveredCard === 0 ? "3" : "1.5"}
              strokeDasharray={hoveredCard === 0 ? "0" : "6 4"}
              className="transition-all duration-300"
            />
            <circle cx="42%" cy="38%" r="4" fill="hsl(var(--primary))" className={hoveredCard === 0 ? "animate-pulse" : ""} />
            
            {/* Top-right line */}
            <path 
              d="M 75% 22% Q 65% 35% 58% 38%" 
              fill="none" 
              stroke="url(#lineGradient2)" 
              strokeWidth={hoveredCard === 1 ? "3" : "1.5"}
              strokeDasharray={hoveredCard === 1 ? "0" : "6 4"}
              className="transition-all duration-300"
            />
            <circle cx="58%" cy="38%" r="4" fill="hsl(var(--secondary))" className={hoveredCard === 1 ? "animate-pulse" : ""} />
            
            {/* Bottom-left line */}
            <path 
              d="M 25% 78% Q 35% 65% 42% 62%" 
              fill="none" 
              stroke="url(#lineGradient3)" 
              strokeWidth={hoveredCard === 2 ? "3" : "1.5"}
              strokeDasharray={hoveredCard === 2 ? "0" : "6 4"}
              className="transition-all duration-300"
            />
            <circle cx="42%" cy="62%" r="4" fill="hsl(var(--secondary))" className={hoveredCard === 2 ? "animate-pulse" : ""} />
            
            {/* Bottom-right line */}
            <path 
              d="M 75% 78% Q 65% 65% 58% 62%" 
              fill="none" 
              stroke="url(#lineGradient4)" 
              strokeWidth={hoveredCard === 3 ? "3" : "1.5"}
              strokeDasharray={hoveredCard === 3 ? "0" : "6 4"}
              className="transition-all duration-300"
            />
            <circle cx="58%" cy="62%" r="4" fill="hsl(var(--primary))" className={hoveredCard === 3 ? "animate-pulse" : ""} />
            
            {/* Animated data flow dots */}
            <circle r="3" fill="hsl(var(--primary))">
              <animateMotion dur="3s" repeatCount="indefinite" path="M 25% 22% Q 35% 35% 42% 38%" />
            </circle>
            <circle r="3" fill="hsl(var(--secondary))">
              <animateMotion dur="3s" repeatCount="indefinite" path="M 75% 22% Q 65% 35% 58% 38%" begin="0.75s" />
            </circle>
            <circle r="3" fill="hsl(var(--secondary))">
              <animateMotion dur="3s" repeatCount="indefinite" path="M 25% 78% Q 35% 65% 42% 62%" begin="1.5s" />
            </circle>
            <circle r="3" fill="hsl(var(--primary))">
              <animateMotion dur="3s" repeatCount="indefinite" path="M 75% 78% Q 65% 65% 58% 62%" begin="2.25s" />
            </circle>
          </svg>

          {/* Central Building */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-28 md:w-36 h-40 md:h-48 z-10">
            <BuildingIllustration />
          </div>

          {/* Audience Cards */}
          {audiences.map((audience, index) => {
            const cardRef = useRef<HTMLDivElement>(null);
            const isTopRow = index < 2;
            const isLeftCol = index % 2 === 0;
            
            return (
              <div
                key={audience.title}
                ref={cardRef}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`absolute w-[42%] md:w-[38%] card-magnetic-glow cursor-pointer transition-all duration-300 ${
                  hoveredCard === index ? 'scale-105 z-20' : 'z-10'
                }`}
                style={{
                  top: isTopRow ? '0%' : 'auto',
                  bottom: !isTopRow ? '0%' : 'auto',
                  left: isLeftCol ? '0%' : 'auto',
                  right: !isLeftCol ? '0%' : 'auto',
                  ...getGlowStyle(cardRef.current)
                }}
              >
                <div className={`bg-card/80 backdrop-blur-sm border border-border/50 rounded-xl p-4 md:p-5 transition-all duration-300 ${
                  hoveredCard === index ? 'border-primary/30 shadow-lg shadow-primary/10' : ''
                }`}>
                  {/* Step indicator */}
                  <span className={`text-xs font-mono tracking-wider mb-2 block transition-colors duration-300 ${
                    hoveredCard === index ? 'text-primary' : 'text-muted-foreground/60'
                  }`}>
                    0{index + 1}
                  </span>
                  
                  <h3 className={`text-sm md:text-base font-semibold leading-tight transition-colors duration-300 ${
                    hoveredCard === index ? 'text-foreground' : 'text-foreground/80'
                  }`}>
                    {audience.title}
                  </h3>
                  
                  {/* Subtle accent line */}
                  <div className={`h-[2px] mt-3 rounded-full transition-all duration-300 ${
                    hoveredCard === index 
                      ? 'w-full bg-gradient-to-r from-primary to-secondary' 
                      : 'w-8 bg-border'
                  }`} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Audience;
