import { useState, useEffect, useId, useRef } from "react";

const audiences = [
  {
    title: "Companies Preparing for Growth",
    description: "Organizations planning to scale and seeking systems that grow with them.",
  },
  {
    title: "Teams Outgrowing Manual Processes",
    description: "Businesses where manual workflows have become a bottleneck.",
  },
  {
    title: "Organizations Seeking Operational Leverage",
    description: "Companies looking to do more with existing resources.",
  },
  {
    title: "Businesses Investing in Long-Term Systems",
    description: "Teams ready to build infrastructure for sustainable growth.",
  },
];

// Star particle background
const StarBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stars = useRef<
    Array<{
      x: number;
      y: number;
      size: number;
      opacity: number;
      pulseSpeed: number;
      pulsePhase: number;
    }>
  >([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth * 2;
      canvas.height = canvas.offsetHeight * 2;
      ctx.scale(2, 2);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Initialize stars
    const starCount = 100;
    stars.current = Array.from({ length: starCount }, () => ({
      x: Math.random() * canvas.offsetWidth,
      y: Math.random() * canvas.offsetHeight,
      size: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.5 + 0.2,
      pulseSpeed: 0.01 + Math.random() * 0.02,
      pulsePhase: Math.random() * Math.PI * 2,
    }));

    let animationId: number;
    let time = 0;

    const animate = () => {
      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;

      ctx.clearRect(0, 0, width, height);
      time += 0.016;

      stars.current.forEach((star) => {
        const pulse = Math.sin(time * star.pulseSpeed * 60 + star.pulsePhase) * 0.5 + 0.5;
        const currentOpacity = star.opacity * (0.4 + pulse * 0.6);
        const currentSize = star.size * (0.8 + pulse * 0.4);

        // Draw star glow
        const gradient = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, currentSize * 3);
        gradient.addColorStop(0, `hsla(225, 100%, 80%, ${currentOpacity})`);
        gradient.addColorStop(0.5, `hsla(225, 100%, 60%, ${currentOpacity * 0.3})`);
        gradient.addColorStop(1, `hsla(225, 100%, 50%, 0)`);

        ctx.beginPath();
        ctx.arc(star.x, star.y, currentSize * 3, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Draw star core
        ctx.beginPath();
        ctx.arc(star.x, star.y, currentSize, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(0, 0%, 100%, ${currentOpacity})`;
        ctx.fill();
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }} />
  );
};

const BuildingIllustration = ({ buildProgress }: { buildProgress: number }) => {
  // Building constructs from ground up based on scroll progress
  // Progress 0 = no building, Progress 1 = fully built
  const uid = useId().replace(/:/g, "_");
  const ids = {
    buildingGradient: `buildingGradient_${uid}`,
    glassGradient: `glassGradient_${uid}`,
    buildingGlow: `buildingGlow_${uid}`,
    buildingClip: `buildingClip_${uid}`,
  };

  const buildHeight = 115 * buildProgress; // Main building height
  const roofVisible = buildProgress > 0.7;
  const antennaVisible = buildProgress > 0.85;
  const doorVisible = buildProgress > 0.3;

  // Calculate which floor rows are visible (0-6, from bottom to top)
  const visibleFloors = Math.floor(buildProgress * 8);

  return (
    <svg viewBox="0 0 120 180" className="w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id={ids.buildingGradient} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.9" />
          <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0.7" />
        </linearGradient>
        <linearGradient id={ids.glassGradient} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsla(225, 100%, 90%, 0.9)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.4" />
        </linearGradient>
        <filter id={ids.buildingGlow}>
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <clipPath id={ids.buildingClip}>
          <rect x="0" y={155 - buildHeight} width="120" height={buildHeight + 5} />
        </clipPath>
      </defs>

      {/* Construction scaffolding - visible during building */}
      {buildProgress > 0.05 && buildProgress < 0.95 && (
        <g style={{ opacity: 0.3 }}>
          {/* Vertical scaffolding poles */}
          <rect
            x="20"
            y={155 - buildHeight - 10}
            width="2"
            height={buildHeight + 10}
            fill="hsl(var(--muted-foreground))"
          />
          <rect
            x="98"
            y={155 - buildHeight - 10}
            width="2"
            height={buildHeight + 10}
            fill="hsl(var(--muted-foreground))"
          />
          {/* Horizontal scaffolding bars */}
          {[0, 1, 2, 3].map((i) => {
            const barY = 155 - (i + 1) * 28;
            if (barY > 155 - buildHeight - 10) return null;
            return <rect key={i} x="20" y={barY} width="80" height="1.5" fill="hsl(var(--muted-foreground))" />;
          })}
        </g>
      )}

      {/* Construction crane - more prominent */}
      {buildProgress > 0.1 && buildProgress < 0.98 && (
        <g>
          {/* Crane tower */}
          <rect
            x="105"
            y={Math.max(10, 155 - buildHeight - 30)}
            width="4"
            height={Math.min(145, buildHeight + 30)}
            fill="hsl(var(--primary))"
            fillOpacity="0.6"
          />
          {/* Crane arm */}
          <rect
            x="50"
            y={Math.max(8, 155 - buildHeight - 32)}
            width="60"
            height="3"
            fill="hsl(var(--primary))"
            fillOpacity="0.6"
          />
          {/* Crane cable */}
          <line
            x1="60"
            y1={Math.max(11, 155 - buildHeight - 29)}
            x2="60"
            y2={155 - buildHeight + 5}
            stroke="hsl(var(--primary))"
            strokeWidth="1.5"
            strokeOpacity="0.5"
            strokeDasharray="4 2"
          />
          {/* Crane hook/load */}
          <rect
            x="55"
            y={155 - buildHeight}
            width="10"
            height="8"
            fill="hsl(var(--secondary))"
            fillOpacity="0.7"
            rx="1"
          />
        </g>
      )}

      {/* Ground shadow - always visible */}
      <ellipse cx="60" cy="155" rx="35" ry="4" fill="hsl(var(--primary))" fillOpacity="0.15" />

      {/* Building with clip mask for construction effect */}
      <g filter={`url(#${ids.buildingGlow})`} clipPath={`url(#${ids.buildingClip})`}>
        {/* Main building body */}
        <rect x="25" y="40" width="70" height="115" fill={`url(#${ids.buildingGradient})`} rx="2" />

        {/* Roof section */}
        {roofVisible && (
          <rect
            x="35"
            y="20"
            width="50"
            height="25"
            fill={`url(#${ids.buildingGradient})`}
            rx="2"
            style={{
              opacity: Math.min(1, (buildProgress - 0.7) / 0.15),
              transition: "opacity 0.3s ease-out",
            }}
          />
        )}

        {/* Antenna */}
        {antennaVisible && (
          <>
            <rect
              x="57"
              y="5"
              width="6"
              height="18"
              fill="hsl(var(--primary))"
              rx="1"
              style={{
                opacity: Math.min(1, (buildProgress - 0.85) / 0.15),
                transition: "opacity 0.3s ease-out",
              }}
            />
            <circle
              cx="60"
              cy="5"
              r="3"
              fill="hsl(var(--secondary))"
              className={buildProgress >= 1 ? "animate-pulse" : ""}
              style={{
                opacity: buildProgress >= 0.95 ? 1 : 0,
                transition: "opacity 0.3s ease-out",
              }}
            />
          </>
        )}

        {/* Windows - appear floor by floor from bottom */}
        {[0, 1, 2, 3, 4, 5, 6].map((row) =>
          [0, 1, 2, 3].map((col) => {
            const floorIndex = 6 - row; // Reverse so 0 is bottom floor
            const isVisible = floorIndex < visibleFloors;
            return (
              <rect
                key={`window-${row}-${col}`}
                x={32 + col * 16}
                y={50 + row * 14}
                width="10"
                height="8"
                fill={`url(#${ids.glassGradient})`}
                rx="1"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transition: "opacity 0.2s ease-out",
                  transitionDelay: `${col * 50}ms`,
                }}
                className={isVisible && row % 2 === col % 2 ? "animate-pulse" : ""}
              />
            );
          }),
        )}

        {/* Door */}
        {doorVisible && (
          <>
            <rect
              x="48"
              y="135"
              width="24"
              height="20"
              fill="hsl(var(--background))"
              fillOpacity="0.8"
              rx="2"
              style={{
                opacity: Math.min(1, (buildProgress - 0.3) / 0.1),
                transition: "opacity 0.3s ease-out",
              }}
            />
            <rect
              x="58"
              y="138"
              width="4"
              height="17"
              fill="hsl(var(--primary))"
              fillOpacity="0.3"
              style={{
                opacity: Math.min(1, (buildProgress - 0.3) / 0.1),
                transition: "opacity 0.3s ease-out",
              }}
            />
          </>
        )}
      </g>
    </svg>
  );
};

const Audience = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [buildProgress, setBuildProgress] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  const leftCards = audiences.slice(0, 2);
  const rightCards = audiences.slice(2, 4);

  // Track scroll progress for building animation
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Start when section enters viewport, complete when center reaches middle
      const startPoint = windowHeight;
      const endPoint = windowHeight / 2;

      const progress = Math.max(0, Math.min(1, (startPoint - rect.top) / (startPoint - endPoint + rect.height / 3)));
      setBuildProgress(progress);
    };

    const scrollContainer = document.querySelector('[class*="lg:overflow-y-scroll"]');
    if (scrollContainer) {
      scrollContainer.addEventListener("scroll", handleScroll);
      handleScroll();
      return () => scrollContainer.removeEventListener("scroll", handleScroll);
    } else {
      window.addEventListener("scroll", handleScroll);
      handleScroll();
      return () => window.removeEventListener("scroll", handleScroll);
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-12 overflow-hidden w-full"
      style={{
        background:
          `
          linear-gradient(
            to bottom,
            hsl(220, 25%, 20%) 0%,
            hsl(220, 24%, 18%) 10%,
            hsl(220, 23%, 16%) 20%,
            hsl(220, 23%, 14%) 30%,
            hsl(220, 22%, 12%) 40%,
            hsl(220, 21%, 10%) 50%,
            hsl(220, 21%, 8%) 60%,
            hsl(220, 20%, 7%) 75%,
            hsl(220, 20%, 6%) 90%,
            hsl(220, 20%, 5%) 100%
          )
          `,
      }}
    >
      <StarBackground />
      {/* Radial gradient overlay - lighter center behind building */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 40% 50% at 50% 50%, hsla(220, 20%, 20%, 0.3) 0%, transparent 70%)",
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-8 sm:mb-16">
          <p className="text-xs sm:text-sm font-medium tracking-widest text-white/50 uppercase mb-3 sm:mb-4">Who We Serve</p>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 text-white">
            Designed for <span className="gradient-text">Businesses Ready to Scale</span>
          </h2>
          <p className="text-sm sm:text-lg text-white/60 max-w-2xl mx-auto">
            Strategic solutions for organizations at key growth stages
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          {/* Mobile Layout: Building on top, cards below */}
          <div className="sm:hidden flex flex-col items-center gap-8">
            {/* Building for mobile */}
            <div className="w-32 h-44 flex-shrink-0">
              <BuildingIllustration buildProgress={buildProgress} />
            </div>
            
            {/* All cards stacked for mobile */}
            <div className="w-full space-y-4">
              {audiences.map((audience, index) => (
                <div
                  key={audience.title}
                  className="text-center p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10"
                >
                  <span className="text-xs font-mono tracking-wider mb-1 block text-primary">
                    0{index + 1}
                  </span>
                  <h3 className="text-base font-semibold leading-tight mb-2 text-white">
                    {audience.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/60">
                    {audience.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Desktop Layout: Cards on sides, building in center */}
          <div className="hidden sm:block">
            {/* SVG Connection Lines */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none z-0"
              viewBox="0 0 1000 400"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <linearGradient id="lineGradientL" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.6" />
                </linearGradient>
                <linearGradient id="lineGradientR" x1="100%" y1="50%" x2="0%" y2="50%">
                  <stop offset="0%" stopColor="hsl(var(--secondary))" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0.6" />
                </linearGradient>
              </defs>

              {/* Left card 1 to building */}
              <path
                d="M 250 100 Q 350 100 420 180"
                fill="none"
                stroke="url(#lineGradientL)"
                strokeWidth={hoveredCard === 0 ? "3" : "1.5"}
                strokeDasharray={hoveredCard === 0 ? "0" : "8 4"}
                className="transition-all duration-300"
              />
              <circle
                cx="420"
                cy="180"
                r="5"
                fill="hsl(var(--primary))"
                fillOpacity={hoveredCard === 0 ? 1 : 0.5}
                className="transition-all duration-300"
              />

              {/* Left card 2 to building */}
              <path
                d="M 250 300 Q 350 300 420 220"
                fill="none"
                stroke="url(#lineGradientL)"
                strokeWidth={hoveredCard === 1 ? "3" : "1.5"}
                strokeDasharray={hoveredCard === 1 ? "0" : "8 4"}
                className="transition-all duration-300"
              />
              <circle
                cx="420"
                cy="220"
                r="5"
                fill="hsl(var(--primary))"
                fillOpacity={hoveredCard === 1 ? 1 : 0.5}
                className="transition-all duration-300"
              />

              {/* Right card 1 to building */}
              <path
                d="M 750 100 Q 650 100 580 180"
                fill="none"
                stroke="url(#lineGradientR)"
                strokeWidth={hoveredCard === 2 ? "3" : "1.5"}
                strokeDasharray={hoveredCard === 2 ? "0" : "8 4"}
                className="transition-all duration-300"
              />
              <circle
                cx="580"
                cy="180"
                r="5"
                fill="hsl(var(--secondary))"
                fillOpacity={hoveredCard === 2 ? 1 : 0.5}
                className="transition-all duration-300"
              />

              {/* Right card 2 to building */}
              <path
                d="M 750 300 Q 650 300 580 220"
                fill="none"
                stroke="url(#lineGradientR)"
                strokeWidth={hoveredCard === 3 ? "3" : "1.5"}
                strokeDasharray={hoveredCard === 3 ? "0" : "8 4"}
                className="transition-all duration-300"
              />
              <circle
                cx="580"
                cy="220"
                r="5"
                fill="hsl(var(--secondary))"
                fillOpacity={hoveredCard === 3 ? 1 : 0.5}
                className="transition-all duration-300"
              />

              {/* Animated data flow dots */}
              <circle r="4" fill="hsl(var(--primary))">
                <animateMotion dur="2.5s" repeatCount="indefinite" path="M 250 100 Q 350 100 420 180" />
              </circle>
              <circle r="4" fill="hsl(var(--primary))">
                <animateMotion dur="2.5s" repeatCount="indefinite" path="M 250 300 Q 350 300 420 220" begin="0.6s" />
              </circle>
              <circle r="4" fill="hsl(var(--secondary))">
                <animateMotion dur="2.5s" repeatCount="indefinite" path="M 750 100 Q 650 100 580 180" begin="1.2s" />
              </circle>
              <circle r="4" fill="hsl(var(--secondary))">
                <animateMotion dur="2.5s" repeatCount="indefinite" path="M 750 300 Q 650 300 580 220" begin="1.8s" />
              </circle>
            </svg>

            <div className="flex items-center justify-center gap-8 min-h-[400px]">
              {/* Left Cards */}
              <div className="flex flex-col justify-between h-[350px] w-1/4 z-10">
                {leftCards.map((audience, index) => (
                  <div
                    key={audience.title}
                    onMouseEnter={() => setHoveredCard(index)}
                    onMouseLeave={() => setHoveredCard(null)}
                    className={`text-right cursor-pointer transition-all duration-300 p-4 rounded-xl ${
                      hoveredCard === index ? "translate-x-2 bg-white/10 backdrop-blur-sm" : ""
                    }`}
                  >
                    <span
                      className={`text-xs font-mono tracking-wider mb-1 block transition-colors duration-300 ${
                        hoveredCard === index ? "text-primary" : "text-white/30"
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <h3
                      className={`text-base md:text-lg font-semibold leading-tight mb-1 transition-colors duration-300 ${
                        hoveredCard === index ? "text-white" : "text-white/70"
                      }`}
                    >
                      {audience.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed transition-all duration-300 ${
                        hoveredCard === index ? "text-white/70 opacity-100" : "text-white/40 opacity-80"
                      }`}
                    >
                      {audience.description}
                    </p>
                    <div
                      className={`h-[2px] mt-2 rounded-full transition-all duration-300 ml-auto ${
                        hoveredCard === index ? "w-16 bg-gradient-to-r from-primary to-secondary" : "w-8 bg-white/20"
                      }`}
                    />
                  </div>
                ))}
              </div>

              {/* Central Building */}
              <div className="w-40 md:w-48 lg:w-56 xl:w-64 h-56 md:h-64 lg:h-72 xl:h-80 flex-shrink-0 z-10 flex items-center justify-center">
                <BuildingIllustration buildProgress={buildProgress} />
              </div>

              {/* Right Cards */}
              <div className="flex flex-col justify-between h-[350px] w-1/4 z-10">
                {rightCards.map((audience, index) => (
                  <div
                    key={audience.title}
                    onMouseEnter={() => setHoveredCard(index + 2)}
                    onMouseLeave={() => setHoveredCard(null)}
                    className={`text-left cursor-pointer transition-all duration-300 p-4 rounded-xl ${
                      hoveredCard === index + 2 ? "-translate-x-2 bg-white/10 backdrop-blur-sm" : ""
                    }`}
                  >
                    <span
                      className={`text-xs font-mono tracking-wider mb-1 block transition-colors duration-300 ${
                        hoveredCard === index + 2 ? "text-secondary" : "text-white/30"
                      }`}
                    >
                      0{index + 3}
                    </span>
                    <h3
                      className={`text-base md:text-lg font-semibold leading-tight mb-1 transition-colors duration-300 ${
                        hoveredCard === index + 2 ? "text-white" : "text-white/70"
                      }`}
                    >
                      {audience.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed transition-all duration-300 ${
                        hoveredCard === index + 2 ? "text-white/70 opacity-100" : "text-white/40 opacity-80"
                      }`}
                    >
                      {audience.description}
                    </p>
                    <div
                      className={`h-[2px] mt-2 rounded-full transition-all duration-300 ${
                        hoveredCard === index + 2 ? "w-16 bg-gradient-to-r from-secondary to-primary" : "w-8 bg-white/20"
                      }`}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Audience;
