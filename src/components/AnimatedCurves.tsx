import React from "react";

const AnimatedCurves = () => {
  // Generate smooth flowing waves
  const generateSmoothWaves = (startY: number, count: number, offset: number = 0) => {
    const waves = [];

    const width = 1600;
    const segments = 7;

    for (let i = 0; i < count; i++) {
      const baseOffset = (i - count / 2) * 6;
      const opacity = 0.26 - (i / count) * 0.14;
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

  // Generate intersecting smooth waves
  const generateIntersectingWaves = (baseY: number, count: number, direction: number = 1) => {
    const waves = [];
    for (let i = 0; i < count; i++) {
      const yOffset = baseY + i * 2.5;
      const amplitude = 50 * direction;
      const wavelength = 450;
      const opacity = 0.3 - (i / count) * 0.1;

      waves.push(
        <path
          key={`intersect-${baseY}-${i}`}
          d={`M-100,${yOffset}
              C${wavelength * 0.2},${yOffset + amplitude} ${wavelength * 0.4},${yOffset - amplitude} ${wavelength * 0.6},${yOffset}
              S${wavelength * 0.8},${yOffset + amplitude} ${wavelength},${yOffset}
              S${wavelength * 1.2},${yOffset - amplitude} ${wavelength * 1.4},${yOffset}
              S${wavelength * 1.6},${yOffset + amplitude} ${wavelength * 1.8},${yOffset}
              S${wavelength * 2},${yOffset - amplitude} ${wavelength * 2.2},${yOffset}
              S${wavelength * 2.4},${yOffset + amplitude} ${wavelength * 2.6},${yOffset}`}
          fill="none"
          stroke={i % 2 === 0 ? "url(#gradient2)" : "url(#gradient3)"}
          strokeWidth="1"
          opacity={opacity}
          strokeLinecap="round"
          className="wave-line-alt"
          style={{ "--wave-delay": `${i * 0.08}s` } as React.CSSProperties}
        />,
      );
    }
    return waves;
  };

  // Generate center flowing bundle
  const generateCenterBundle = () => {
    const lines = [];
    for (let i = 0; i < 35; i++) {
      const yBase = 200 + i * 5;
      const amplitude = 35;
      const wavelength = 500;
      const opacity = 0.25 + (Math.sin(i * 0.3) + 1) * 0.08;

      lines.push(
        <path
          key={`bundle-${i}`}
          d={`M-100,${yBase}
              Q${wavelength * 0.3},${yBase - amplitude * Math.sin(i * 0.2)} ${wavelength * 0.6},${yBase}
              Q${wavelength * 0.9},${yBase + amplitude * Math.cos(i * 0.2)} ${wavelength * 1.2},${yBase}
              Q${wavelength * 1.5},${yBase - amplitude * Math.sin(i * 0.2)} ${wavelength * 1.8},${yBase}
              Q${wavelength * 2.1},${yBase + amplitude * Math.cos(i * 0.2)} ${wavelength * 2.4},${yBase}`}
          fill="none"
          stroke={i % 3 === 0 ? "url(#gradient1)" : i % 3 === 1 ? "url(#gradient2)" : "url(#gradient3)"}
          strokeWidth="0.7"
          opacity={opacity}
          strokeLinecap="round"
          className="wave-line-center"
          style={{ "--wave-delay": `${i * 0.06}s` } as React.CSSProperties}
        />,
      );
    }
    return lines;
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

        @keyframes smoothWaveAlt {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          33% {
            transform: translateY(10px) translateX(-5px);
          }
          66% {
            transform: translateY(-10px) translateX(5px);
          }
        }

        @keyframes smoothWaveCenter {
          0%, 100% {
            transform: scale(1) translateY(0);
          }
          50% {
            transform: scale(1.02) translateY(-5px);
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

        .wave-line-alt {
          animation: smoothWaveAlt 10s ease-in-out infinite;
          animation-delay: var(--wave-delay);
        }

        .wave-line-center {
          animation: smoothWaveCenter 12s ease-in-out infinite;
          animation-delay: var(--wave-delay);
        }

        .wave-group-1 {
          animation: smoothWave 7s ease-in-out infinite;
        }

        .wave-group-2 {
          animation: smoothWaveAlt 9s ease-in-out infinite;
          animation-delay: -2s;
        }

        .wave-group-3 {
          animation: smoothWaveCenter 11s ease-in-out infinite;
          animation-delay: -4s;
        }

        .wave-group-4 {
          animation: smoothWaveAlt 8.5s ease-in-out infinite;
          animation-delay: -3s;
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
