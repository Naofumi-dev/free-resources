import { Button } from "@/components/ui/button";
import { useRef, useState, useEffect, useCallback } from "react";
const steps = [
  {
    step: "01",
    title: "Business Analysis",
    description: "Review processes to identify automation opportunities.",
  },
  {
    step: "02",
    title: "System Design",
    description: "Develop strategic roadmap for optimal architecture.",
  },
  {
    step: "03",
    title: "Development",
    description: "Build custom automation systems with precision.",
  },
  {
    step: "04",
    title: "Optimization",
    description: "Fine-tune performance and train teams on workflows.",
  },
  {
    step: "05",
    title: "Deployment",
    description: "Launch with ongoing monitoring for reliable operation.",
  },
];

// Visual art components for each step
const DataGatheringArt = ({ isAnimating }: { isAnimating: boolean }) => (
  <svg viewBox="0 0 200 120" className="w-full h-full">
    {/* Data streams flowing into central node */}
    <defs>
      <linearGradient id="dataGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
        <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0.6" />
      </linearGradient>
    </defs>
    {/* Central analysis node */}
    <circle cx="100" cy="60" r="20" fill="url(#dataGradient)" className={isAnimating ? "animate-pulse" : ""} />
    <circle
      cx="100"
      cy="60"
      r="28"
      fill="none"
      stroke="hsl(var(--primary))"
      strokeWidth="1"
      strokeDasharray="4 4"
      className={isAnimating ? "animate-spin" : ""}
      style={{ animationDuration: "8s" }}
    />
    {/* Data points flowing in */}
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const angle = (i * 60 - 90) * (Math.PI / 180);
      const x = 100 + Math.cos(angle) * 50;
      const y = 60 + Math.sin(angle) * 40;
      return (
        <g key={i}>
          <line x1={x} y1={y} x2="100" y2="60" stroke="hsl(var(--primary))" strokeWidth="1" strokeOpacity="0.3" />
          <circle cx={x} cy={y} r="4" fill="hsl(var(--primary))" fillOpacity="0.6" />
        </g>
      );
    })}
    {/* Data bars */}
    <rect x="30" y="90" width="8" height="20" fill="hsl(var(--primary))" fillOpacity="0.4" rx="2" />
    <rect x="42" y="85" width="8" height="25" fill="hsl(var(--primary))" fillOpacity="0.5" rx="2" />
    <rect x="54" y="80" width="8" height="30" fill="hsl(var(--primary))" fillOpacity="0.6" rx="2" />
    <rect x="140" y="88" width="8" height="22" fill="hsl(var(--secondary))" fillOpacity="0.4" rx="2" />
    <rect x="152" y="82" width="8" height="28" fill="hsl(var(--secondary))" fillOpacity="0.5" rx="2" />
    <rect x="164" y="78" width="8" height="32" fill="hsl(var(--secondary))" fillOpacity="0.6" rx="2" />
  </svg>
);

const SystemDesignArt = ({ isAnimating }: { isAnimating: boolean }) => (
  <svg viewBox="0 0 200 120" className="w-full h-full">
    <defs>
      <linearGradient id="designGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.7" />
        <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0.5" />
      </linearGradient>
    </defs>
    {/* Blueprint grid with fade-in */}
    <g
      className={isAnimating ? "animate-[fadeIn_0.5s_ease-out_forwards]" : ""}
      style={{ opacity: isAnimating ? 0 : 1 }}
    >
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <line
          key={`v${i}`}
          x1={20 + i * 20}
          y1="10"
          x2={20 + i * 20}
          y2="110"
          stroke="hsl(var(--primary))"
          strokeWidth="0.5"
          strokeOpacity="0.15"
        />
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line
          key={`h${i}`}
          x1="20"
          y1={10 + i * 20}
          x2="180"
          y2={10 + i * 20}
          stroke="hsl(var(--primary))"
          strokeWidth="0.5"
          strokeOpacity="0.15"
        />
      ))}
    </g>
    {/* Architecture boxes with scale-in animation */}
    <g
      className={isAnimating ? "animate-[scaleIn_0.4s_ease-out_0.2s_forwards]" : ""}
      style={{ transform: isAnimating ? "scale(0)" : "scale(1)", transformOrigin: "65px 40px" }}
    >
      <rect
        x="40"
        y="25"
        width="50"
        height="30"
        fill="hsl(var(--primary))"
        fillOpacity="0.1"
        stroke="url(#designGradient)"
        strokeWidth="2"
        rx="4"
      />
      <circle cx="65" cy="40" r="4" fill="hsl(var(--primary))" className={isAnimating ? "animate-pulse" : ""} />
    </g>
    <g
      className={isAnimating ? "animate-[scaleIn_0.4s_ease-out_0.4s_forwards]" : ""}
      style={{ transform: isAnimating ? "scale(0)" : "scale(1)", transformOrigin: "135px 40px" }}
    >
      <rect
        x="110"
        y="25"
        width="50"
        height="30"
        fill="hsl(var(--secondary))"
        fillOpacity="0.1"
        stroke="url(#designGradient)"
        strokeWidth="2"
        rx="4"
      />
      <circle cx="135" cy="40" r="4" fill="hsl(var(--secondary))" className={isAnimating ? "animate-pulse" : ""} />
    </g>
    <g
      className={isAnimating ? "animate-[scaleIn_0.4s_ease-out_0.6s_forwards]" : ""}
      style={{ transform: isAnimating ? "scale(0)" : "scale(1)", transformOrigin: "100px 85px" }}
    >
      <rect
        x="75"
        y="70"
        width="50"
        height="30"
        fill="url(#designGradient)"
        fillOpacity="0.3"
        stroke="url(#designGradient)"
        strokeWidth="2"
        rx="4"
      />
      <circle cx="100" cy="85" r="4" fill="hsl(var(--primary))" className={isAnimating ? "animate-pulse" : ""} />
    </g>
    {/* Connection lines shooting out */}
    <path
      d="M65 55 L65 65 L100 65 L100 70"
      fill="none"
      stroke="hsl(var(--primary))"
      strokeWidth="2"
      strokeOpacity="0.8"
      strokeDasharray="60"
      strokeDashoffset={isAnimating ? "60" : "0"}
      className={isAnimating ? "animate-[drawLine_0.5s_ease-out_0.8s_forwards]" : ""}
    />
    <path
      d="M135 55 L135 65 L100 65"
      fill="none"
      stroke="hsl(var(--primary))"
      strokeWidth="2"
      strokeOpacity="0.8"
      strokeDasharray="60"
      strokeDashoffset={isAnimating ? "60" : "0"}
      className={isAnimating ? "animate-[drawLine_0.5s_ease-out_1s_forwards]" : ""}
    />
    {/* Data flow particles */}
    {isAnimating && (
      <>
        <circle r="2" fill="hsl(var(--primary))">
          <animateMotion dur="1.5s" repeatCount="indefinite" begin="1.2s" path="M65 55 L65 65 L100 65 L100 70" />
        </circle>
        <circle r="2" fill="hsl(var(--secondary))">
          <animateMotion dur="1.5s" repeatCount="indefinite" begin="1.5s" path="M135 55 L135 65 L100 65" />
        </circle>
      </>
    )}
  </svg>
);

const DevelopmentArt = ({ isAnimating }: { isAnimating: boolean }) => (
  <svg viewBox="0 0 200 120" className="w-full h-full">
    <defs>
      <linearGradient id="devGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="hsl(var(--primary))" />
        <stop offset="100%" stopColor="hsl(var(--secondary))" />
      </linearGradient>
    </defs>
    {/* Code editor window */}
    <rect
      x="30"
      y="15"
      width="140"
      height="90"
      fill="hsl(var(--card))"
      stroke="hsl(var(--border))"
      strokeWidth="1"
      rx="6"
    />
    {/* Window controls */}
    <circle cx="45" cy="28" r="4" fill="hsl(var(--secondary))" fillOpacity="0.8" />
    <circle cx="58" cy="28" r="4" fill="hsl(var(--primary))" fillOpacity="0.6" />
    <circle cx="71" cy="28" r="4" fill="hsl(var(--primary))" fillOpacity="0.4" />
    {/* Code lines with typing animation */}
    <rect
      x="45"
      y="45"
      width="60"
      height="3"
      fill="hsl(var(--primary))"
      fillOpacity="0.7"
      rx="1"
      className={isAnimating ? "animate-[typeCode_0.5s_ease-out_forwards]" : ""}
      style={{ transformOrigin: "left", transform: isAnimating ? "scaleX(0)" : "scaleX(1)" }}
    />
    <rect
      x="55"
      y="55"
      width="80"
      height="3"
      fill="hsl(var(--primary))"
      fillOpacity="0.5"
      rx="1"
      className={isAnimating ? "animate-[typeCode_0.6s_ease-out_0.3s_forwards]" : ""}
      style={{ transformOrigin: "left", transform: isAnimating ? "scaleX(0)" : "scaleX(1)" }}
    />
    <rect
      x="55"
      y="65"
      width="45"
      height="3"
      fill="hsl(var(--secondary))"
      fillOpacity="0.6"
      rx="1"
      className={isAnimating ? "animate-[typeCode_0.4s_ease-out_0.6s_forwards]" : ""}
      style={{ transformOrigin: "left", transform: isAnimating ? "scaleX(0)" : "scaleX(1)" }}
    />
    <rect
      x="55"
      y="75"
      width="70"
      height="3"
      fill="hsl(var(--primary))"
      fillOpacity="0.4"
      rx="1"
      className={isAnimating ? "animate-[typeCode_0.5s_ease-out_0.9s_forwards]" : ""}
      style={{ transformOrigin: "left", transform: isAnimating ? "scaleX(0)" : "scaleX(1)" }}
    />
    <rect
      x="45"
      y="85"
      width="40"
      height="3"
      fill="url(#devGradient)"
      fillOpacity="0.8"
      rx="1"
      className={isAnimating ? "animate-[typeCode_0.4s_ease-out_1.2s_forwards]" : ""}
      style={{ transformOrigin: "left", transform: isAnimating ? "scaleX(0)" : "scaleX(1)" }}
    />
    {/* Cursor blink */}
    <rect
      x="90"
      y="84"
      width="2"
      height="6"
      fill="hsl(var(--primary))"
      className={isAnimating ? "animate-[blink_0.8s_step-end_infinite]" : ""}
    />
  </svg>
);

const OptimizationArt = ({ isAnimating }: { isAnimating: boolean }) => (
  <svg viewBox="0 0 200 120" className="w-full h-full">
    <defs>
      <linearGradient id="optGradient" x1="0%" y1="100%" x2="0%" y2="0%">
        <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.2" />
        <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
      </linearGradient>
    </defs>
    {/* Axis lines */}
    <line x1="30" y1="90" x2="30" y2="15" stroke="hsl(var(--border))" strokeWidth="1" />
    <line x1="30" y1="90" x2="175" y2="90" stroke="hsl(var(--border))" strokeWidth="1" />
    {/* Performance graph with draw animation */}
    <path
      d="M30 90 Q50 85 70 70 T110 40 T150 25 L170 20"
      fill="none"
      stroke="url(#devGradient)"
      strokeWidth="2"
      strokeLinecap="round"
      strokeDasharray="200"
      strokeDashoffset={isAnimating ? "200" : "0"}
      className={isAnimating ? "animate-[drawGraph_2s_ease-out_forwards]" : ""}
    />
    <path
      d="M30 90 Q50 85 70 70 T110 40 T150 25 L170 20 L170 90 L30 90 Z"
      fill="url(#optGradient)"
      className={isAnimating ? "animate-[fadeIn_1s_ease-out_1s_forwards]" : ""}
      style={{ opacity: isAnimating ? 0 : 1 }}
    />
    {/* Data points with sequential pop */}
    <circle
      cx="70"
      cy="70"
      r="4"
      fill="hsl(var(--primary))"
      className={isAnimating ? "animate-[popIn_0.3s_ease-out_0.5s_forwards]" : ""}
      style={{ transform: isAnimating ? "scale(0)" : "scale(1)" }}
    />
    <circle
      cx="110"
      cy="40"
      r="4"
      fill="hsl(var(--primary))"
      className={isAnimating ? "animate-[popIn_0.3s_ease-out_1s_forwards]" : ""}
      style={{ transform: isAnimating ? "scale(0)" : "scale(1)" }}
    />
    <circle
      cx="150"
      cy="25"
      r="4"
      fill="hsl(var(--secondary))"
      className={isAnimating ? "animate-[popIn_0.3s_ease-out_1.5s_forwards]" : ""}
      style={{ transform: isAnimating ? "scale(0)" : "scale(1)" }}
    />

    {/* Targeting reticle that locks onto data points */}
    <g
      className={isAnimating ? "animate-[targetMove_4s_ease-in-out_infinite]" : ""}
      style={{ transform: isAnimating ? undefined : "translate(70px, 70px)" }}
    >
      {/* Outer ring */}
      <circle
        cx="0"
        cy="0"
        r="14"
        fill="none"
        stroke="hsl(var(--primary))"
        strokeWidth="1.5"
        strokeOpacity="0.8"
        strokeDasharray="8 4"
        className={isAnimating ? "animate-[spin_3s_linear_infinite]" : ""}
        style={{ transformOrigin: "0 0" }}
      />
      {/* Inner ring */}
      <circle cx="0" cy="0" r="8" fill="none" stroke="hsl(var(--secondary))" strokeWidth="1" strokeOpacity="0.6" />
      {/* Crosshairs */}
      <line x1="-18" y1="0" x2="-10" y2="0" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeOpacity="0.8" />
      <line x1="10" y1="0" x2="18" y2="0" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeOpacity="0.8" />
      <line x1="0" y1="-18" x2="0" y2="-10" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeOpacity="0.8" />
      <line x1="0" y1="10" x2="0" y2="18" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeOpacity="0.8" />
      {/* Center dot */}
      <circle cx="0" cy="0" r="2" fill="hsl(var(--secondary))" className={isAnimating ? "animate-pulse" : ""} />
    </g>
  </svg>
);

const DeploymentArt = ({ isAnimating }: { isAnimating: boolean }) => (
  <svg viewBox="0 0 200 120" className="w-full h-full overflow-visible">
    <defs>
      <linearGradient id="launchGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="hsl(var(--primary))" />
        <stop offset="100%" stopColor="hsl(var(--secondary))" />
      </linearGradient>
      <linearGradient id="flameGradient" x1="100%" y1="50%" x2="0%" y2="50%">
        <stop offset="0%" stopColor="hsl(var(--secondary))" />
        <stop offset="40%" stopColor="hsl(45, 100%, 60%)" />
        <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0" />
      </linearGradient>
      <filter id="glow">
        <feGaussianBlur stdDeviation="2" result="coloredBlur" />
        <feMerge>
          <feMergeNode in="coloredBlur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    {/* Stars background */}
    {[...Array(15)].map((_, i) => (
      <circle
        key={i}
        cx={15 + ((i * 13) % 185)}
        cy={10 + ((i * 19) % 100)}
        r={0.5 + (i % 3) * 0.5}
        fill="hsl(var(--primary))"
        fillOpacity={0.2 + (i % 3) * 0.15}
        className={isAnimating ? "animate-[twinkle_2s_ease-in-out_infinite]" : ""}
        style={{ animationDelay: `${i * 0.15}s` }}
      />
    ))}

    {/* Planets moving left (passing by the rocket) */}
    {/* Large planet with ring */}
    <g
      className={isAnimating ? "animate-[planetPass_6s_linear_infinite]" : ""}
      style={{ transform: isAnimating ? undefined : "translateX(-250px)" }}
    >
      <circle cx="220" cy="35" r="16" fill="hsl(var(--primary))" fillOpacity="0.25" />
      <ellipse
        cx="220"
        cy="35"
        rx="26"
        ry="7"
        fill="none"
        stroke="hsl(var(--primary))"
        strokeWidth="1.5"
        strokeOpacity="0.35"
        transform="rotate(-15, 220, 35)"
      />
      <circle cx="220" cy="35" r="12" fill="hsl(var(--primary))" fillOpacity="0.4" />
    </g>

    {/* Small planet */}
    <g
      className={isAnimating ? "animate-[planetPass_4s_linear_infinite]" : ""}
      style={{ animationDelay: "2s", transform: isAnimating ? undefined : "translateX(-250px)" }}
    >
      <circle cx="230" cy="80" r="8" fill="hsl(var(--secondary))" fillOpacity="0.35" />
      <circle cx="228" cy="78" r="2" fill="hsl(var(--secondary))" fillOpacity="0.2" />
    </g>

    {/* Moon */}
    <g
      className={isAnimating ? "animate-[planetPass_5s_linear_infinite]" : ""}
      style={{ animationDelay: "1s", transform: isAnimating ? undefined : "translateX(-250px)" }}
    >
      <circle cx="240" cy="55" r="5" fill="hsl(var(--muted-foreground))" fillOpacity="0.3" />
      <circle cx="238" cy="54" r="1" fill="hsl(var(--muted-foreground))" fillOpacity="0.2" />
    </g>

    {/* Stationary rocket facing right */}
    <g transform="translate(55, 60)" filter="url(#glow)">
      {/* Flame/booster trail going left */}
      <ellipse
        cx="-25"
        cy="0"
        rx="20"
        ry="6"
        fill="url(#flameGradient)"
        className={isAnimating ? "animate-[flicker_0.1s_ease-in-out_infinite]" : ""}
        style={{ opacity: isAnimating ? 1 : 0.5 }}
      />
      <ellipse
        cx="-18"
        cy="0"
        rx="12"
        ry="4"
        fill="hsl(45, 100%, 60%)"
        fillOpacity="0.8"
        className={isAnimating ? "animate-[flicker_0.15s_ease-in-out_infinite]" : ""}
        style={{ opacity: isAnimating ? 1 : 0.5 }}
      />
      <ellipse cx="-12" cy="0" rx="6" ry="2" fill="hsl(var(--background))" fillOpacity="0.9" />

      {/* Flame particles shooting left */}
      {isAnimating && (
        <>
          <circle
            r="2"
            fill="hsl(var(--secondary))"
            fillOpacity="0.8"
            className="animate-[particleLeft_0.4s_ease-out_infinite]"
          />
          <circle
            r="1.5"
            fill="hsl(45, 100%, 60%)"
            fillOpacity="0.6"
            className="animate-[particleLeft_0.4s_ease-out_0.1s_infinite]"
          />
          <circle
            r="1"
            fill="hsl(var(--secondary))"
            fillOpacity="0.4"
            className="animate-[particleLeft_0.4s_ease-out_0.2s_infinite]"
          />
        </>
      )}

      {/* Rocket body - facing right */}
      <g>
        {/* Main body */}
        <ellipse cx="12" cy="0" rx="20" ry="10" fill="url(#launchGradient)" />
        {/* Nose cone */}
        <path d="M32 0 L42 0 Q48 0 42 -3 L32 -6 L32 6 L42 3 Q48 0 42 0" fill="hsl(var(--primary))" />
        {/* Window */}
        <circle cx="20" cy="0" r="5" fill="hsl(var(--background))" stroke="hsl(var(--primary))" strokeWidth="1" />
        <circle cx="21" cy="-1" r="2" fill="hsl(var(--primary))" fillOpacity="0.2" />
        {/* Top fin */}
        <path d="M-5 -10 L5 -10 L8 -6 L-2 -6 Z" fill="hsl(var(--secondary))" />
        {/* Bottom fin */}
        <path d="M-5 10 L5 10 L8 6 L-2 6 Z" fill="hsl(var(--secondary))" />
        {/* Tail section */}
        <rect x="-8" y="-8" width="8" height="16" fill="hsl(var(--primary))" fillOpacity="0.8" rx="2" />
      </g>
    </g>

    {/* Small asteroid passing */}
    <g
      className={isAnimating ? "animate-[planetPass_3s_linear_infinite]" : ""}
      style={{ animationDelay: "0.5s", transform: isAnimating ? undefined : "translateX(-250px)" }}
    >
      <ellipse
        cx="210"
        cy="95"
        rx="4"
        ry="3"
        fill="hsl(var(--muted-foreground))"
        fillOpacity="0.4"
        transform="rotate(30, 210, 95)"
      />
    </g>
  </svg>
);

const artComponents = [DataGatheringArt, SystemDesignArt, DevelopmentArt, OptimizationArt, DeploymentArt];

// Extract card into separate component to use hooks properly
interface ProcessCardProps {
  step: (typeof steps)[0];
  index: number;
  isHighlighted: boolean;
  onCardClick: (index: number) => void;
  getGlowStyle: (cardRef: HTMLDivElement | null) => React.CSSProperties;
  scrollProgress: number;
  totalCards: number;
}

const ProcessCard = ({
  step,
  index,
  isHighlighted,
  onCardClick,
  getGlowStyle,
  scrollProgress,
  totalCards,
}: ProcessCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const isAnimating = isHighlighted || isHovered;
  const ArtComponent = artComponents[index];

  // Calculate card-specific animation based on scroll progress
  // Each card starts animating at a staggered point
  const cardStartProgress = index / (totalCards + 1);
  const cardEndProgress = (index + 2) / (totalCards + 1);
  const cardProgress = Math.max(
    0,
    Math.min(1, (scrollProgress - cardStartProgress) / (cardEndProgress - cardStartProgress)),
  );

  // Card starts 100% below and animates to 0
  const translateY = (1 - cardProgress) * 100;

  return (
    <div
      ref={cardRef}
      onClick={() => onCardClick(index)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative rounded-2xl cursor-pointer overflow-hidden transition-all duration-300 ease-out card-magnetic-glow group ${
        isHighlighted ? "ring-1 ring-primary/30 shadow-lg shadow-primary/10" : "hover:ring-1 hover:ring-border"
      }`}
      style={{
        ...getGlowStyle(cardRef.current),
        transform: `translateY(${translateY}%)`,
        opacity: cardProgress,
      }}
    >
      {/* Background */}
      <div
        className={`absolute inset-0 transition-all duration-500 bg-card ${
          isHighlighted ? "opacity-100" : "bg-card/50"
        }`}
      />

      {/* Top accent line */}
      <div
        className={`absolute top-0 left-0 right-0 h-[2px] transition-all duration-500 ${
          isHighlighted
            ? "bg-gradient-to-r from-primary via-secondary to-primary opacity-100"
            : "bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-50"
        }`}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full p-6 min-h-[320px]">
        {/* Text section */}
        <div className="flex-shrink-0">
          <span
            className={`text-xs font-mono tracking-wider transition-colors duration-500 ${
              isHighlighted ? "text-primary" : "text-muted-foreground/60"
            }`}
          >
            {step.step}
          </span>

          <h3
            className={`text-lg font-semibold mt-2 mb-2 transition-colors duration-500 ${
              isHighlighted ? "text-foreground" : "text-foreground/80"
            }`}
          >
            {step.title}
          </h3>

          <p
            className={`text-sm leading-relaxed transition-colors duration-500 ${
              isHighlighted ? "text-muted-foreground" : "text-muted-foreground/70"
            }`}
          >
            {step.description}
          </p>
        </div>

        {/* Art section */}
        <div
          className={`flex-1 mt-4 flex items-end transition-all duration-500 ${
            isHighlighted ? "opacity-100" : "opacity-60 group-hover:opacity-80"
          }`}
        >
          <div className="w-full h-[120px]">
            <ArtComponent isAnimating={isAnimating} />
          </div>
        </div>
      </div>
    </div>
  );
};

const Process = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activeHighlight, setActiveHighlight] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const pauseTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Track scroll progress within the section
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Start when section enters viewport, complete when it reaches center
      const sectionTop = rect.top;
      const sectionCenter = rect.top + rect.height / 2;

      // Calculate progress: 0 when section top enters viewport, 1 when center reaches middle of viewport
      const startPoint = windowHeight; // section top at bottom of viewport
      const endPoint = windowHeight / 2; // section center at middle of viewport

      const progress = Math.max(0, Math.min(1, (startPoint - sectionTop) / (startPoint - endPoint + rect.height / 2)));
      setScrollProgress(progress);
    };

    // Get the scroll container (the main page container)
    const scrollContainer = document.querySelector('[class*="lg:overflow-y-scroll"]');
    if (scrollContainer) {
      scrollContainer.addEventListener("scroll", handleScroll);
      handleScroll(); // Initial call
      return () => scrollContainer.removeEventListener("scroll", handleScroll);
    } else {
      window.addEventListener("scroll", handleScroll);
      handleScroll();
      return () => window.removeEventListener("scroll", handleScroll);
    }
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveHighlight((prev) => (prev + 1) % steps.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isPaused]);

  useEffect(() => {
    if (isPaused) {
      pauseTimeoutRef.current = setTimeout(() => {
        setIsPaused(false);
      }, 10000);
    }
    return () => {
      if (pauseTimeoutRef.current) {
        clearTimeout(pauseTimeoutRef.current);
      }
    };
  }, [isPaused]);

  const handleCardClick = useCallback((index: number) => {
    setActiveHighlight(index);
    setIsPaused(true);
    if (pauseTimeoutRef.current) {
      clearTimeout(pauseTimeoutRef.current);
    }
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const getGlowStyle = useCallback(
    (cardRef: HTMLDivElement | null) => {
      if (!cardRef || !containerRef.current) return {};
      const rect = cardRef.getBoundingClientRect();
      const containerRect = containerRef.current.getBoundingClientRect();
      const cardCenterX = rect.left - containerRect.left + rect.width / 2;
      const cardCenterY = rect.top - containerRect.top + rect.height / 2;
      const distance = Math.sqrt(Math.pow(mousePos.x - cardCenterX, 2) + Math.pow(mousePos.y - cardCenterY, 2));
      const intensity = Math.max(0, 1 - distance / 400);
      const relativeX = ((mousePos.x - (rect.left - containerRect.left)) / rect.width) * 100;
      const relativeY = ((mousePos.y - (rect.top - containerRect.top)) / rect.height) * 100;
      return {
        "--glow-x": `${relativeX}%`,
        "--glow-y": `${relativeY}%`,
        "--glow-intensity": intensity,
      } as React.CSSProperties;
    },
    [mousePos],
  );

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-12 overflow-hidden w-full"
      style={{
        background:
        `
        linear-gradient(
          to bottom,
          #e8e8ef 0%,
          #e7e7f0 5%,
          #e5e5f2 10%,
          #d3d3f7 35%,
          #cfd0f8 40%,
          #c9c9f9 45%,
          hsl(220, 25%, 20%) 90%
        )
        `,
      }}
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <p className="text-sm font-medium tracking-widest text-primary/70 uppercase mb-4">Our Process</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How <span className="gradient-text">AI-Powered Operations</span> Are Built
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A structured 5-step process for reliable implementation
          </p>
        </div>

        <div ref={containerRef} onMouseMove={handleMouseMove} className="relative mb-12">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {steps.map((step, index) => (
              <ProcessCard
                key={step.title}
                step={step}
                index={index}
                isHighlighted={index === activeHighlight}
                onCardClick={handleCardClick}
                getGlowStyle={getGlowStyle}
                scrollProgress={scrollProgress}
                totalCards={steps.length}
              />
            ))}
          </div>
        </div>

        <div className="text-center">
          <Button
            variant="outline"
            size="lg"
            className="text-lg px-12 py-6 h-auto bg-background border-2 border-transparent bg-clip-padding relative before:absolute before:inset-0 before:-z-10 before:m-[-2px] before:rounded-lg before:bg-gradient-to-r before:from-primary before:to-secondary hover:bg-muted/50"
            asChild
          >
            <a href="#contact">Discuss Your Operations</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Process;
