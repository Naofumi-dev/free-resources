import React from "react";

const AnimatedCurves = () => {
  // Generate smooth flowing waves
  const generateSmoothWaves = (startY: number, count: number, offset: number = 0) => {
    const waves = [];

    const width = 1600;
    const segments = 7;

    for (let i = 0; i < count; i++) {
      const baseOffset = (i - count / 2) * 6;
      const opacity = 0.5 - (i / count) * 0.25;
      const phase = offset + i * 0.06;

      const amplitude = 55;
      const slope = -0.1;

      let d = `M -220 ${startY + baseOffset}`;

      let prevX = -220;
      let prevY = startY + baseOffset;

      for (let s = 1; s <= segments; s++) {
        const x = (width / segments) * s;
        const t = x / width; // 0 → 1
        const ti = 1 - t; // inverted progression

        // Spacing: wide (left) → tight (middle) → calm (right)
        const converge = 1 - Math.exp(-Math.pow((ti - 0.5) * 3.2, 2));

        const spacing = baseOffset * (0.35 + converge);

        // Upward fan on the LEFT now
        const lift = Math.pow(ti, 2.2) * baseOffset * -1.1;

        const y = startY + spacing + slope * x + lift + Math.sin(ti * Math.PI * 1.2 + phase) * amplitude;

        const cp1x = prevX + (x - prevX) * 0.42;
        const cp2x = prevX + (x - prevX) * 0.58;

        const cp1y = prevY;
        const cp2y = y;

        d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${x} ${y}`;

        prevX = x;
        prevY = y;
      }

      waves.push(
        <path
          key={`wave-${startY}-${i}`}
          d={d}
          fill="none"
          stroke="url(#gradient1)"
          strokeWidth="1.1"
          opacity={opacity}
          strokeLinecap="round"
          className="wave-line"
          style={
            {
              "--wave-delay": `${i * 0.05}s`,
            } as React.CSSProperties
          }
        />,
      );
    }

    return waves;
  };

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg
        className="absolute w-full h-full"
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Blue to purple gradient */}
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(220, 70%, 60%)" stopOpacity="0.6" />
            <stop offset="50%" stopColor="hsl(250, 60%, 65%)" stopOpacity="0.5" />
            <stop offset="100%" stopColor="hsl(280, 55%, 70%)" stopOpacity="0.5" />
          </linearGradient>

          {/* Pink to coral gradient */}
          <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(340, 60%, 70%)" stopOpacity="0.5" />
            <stop offset="50%" stopColor="hsl(10, 70%, 65%)" stopOpacity="0.5" />
            <stop offset="100%" stopColor="hsl(30, 60%, 60%)" stopOpacity="0.4" />
          </linearGradient>

          {/* Cyan to blue gradient */}
          <linearGradient id="gradient3" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="hsl(190, 60%, 60%)" stopOpacity="0.5" />
            <stop offset="50%" stopColor="hsl(210, 65%, 65%)" stopOpacity="0.5" />
            <stop offset="100%" stopColor="hsl(230, 60%, 70%)" stopOpacity="0.4" />
          </linearGradient>

          {/* Subtle radial glow */}
          <radialGradient id="glowGradient" cx="50%" cy="50%">
            <stop offset="0%" stopColor="hsl(230, 60%, 70%)" stopOpacity="0.15" />
            <stop offset="100%" stopColor="hsl(230, 60%, 70%)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle background glow */}
        <circle cx="600" cy="300" r="500" fill="url(#glowGradient)" className="animate-glow" />

        <g className="wave-group-5">{generateSmoothWaves(320, 50, 3)}</g>
      </svg>

      <style>{`
        @keyframes smoothWave {
          0%, 100% {
            transform: translateY(0);
          }
          25% {
            transform: translateY(-8px);
          }
          50% {
            transform: translateY(0);
          }
          75% {
            transform: translateY(8px);
          }
        }

        @keyframes gentleGlow {
          0%, 100% {
            opacity: 0.4;
            transform: scale(1);
          }
          50% {
            opacity: 0.6;
            transform: scale(1.05);
          }
        }

        .wave-line {
          animation: smoothWave 8s ease-in-out infinite;
          animation-delay: var(--wave-delay);
        }

        .wave-group-5 {
          animation: smoothWave 7.5s ease-in-out infinite;
          animation-delay: -1s;
        }

        .animate-glow {
          animation: gentleGlow 15s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default AnimatedCurves;
