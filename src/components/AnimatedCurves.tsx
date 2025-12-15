import React from "react";

const AnimatedCurves = () => {
  // Generate smooth flowing curves similar to the reference image
  const generateFlowingCurves = (startY: number, count: number, offset: number = 0) => {
    const curves = [];
    for (let i = 0; i < count; i++) {
      const yPos = startY + i * 3;
      const amplitude = 40 + Math.sin(i * 0.3) * 20;
      const frequency = 400 + i * 10;
      const opacity = 0.15 - (i / count) * 0.08;

      curves.push(
        <path
          key={`flow-${startY}-${i}`}
          d={`M-100,${yPos} 
              Q${frequency * 0.25},${yPos - amplitude} ${frequency * 0.5},${yPos} 
              T${frequency * 1},${yPos} 
              T${frequency * 1.5},${yPos} 
              T${frequency * 2},${yPos}
              T${frequency * 2.5},${yPos}`}
          fill="none"
          stroke="url(#gradient1)"
          strokeWidth="1.2"
          opacity={opacity}
          strokeLinecap="round"
        />,
      );
    }
    return curves;
  };

  // Generate intersecting wave groups
  const generateIntersectingWaves = (baseY: number, count: number, direction: number = 1) => {
    const waves = [];
    for (let i = 0; i < count; i++) {
      const yOffset = baseY + i * 4;
      const controlPoint1Y = yOffset + direction * 60 * Math.sin(i * 0.2);
      const controlPoint2Y = yOffset - direction * 40 * Math.cos(i * 0.3);
      const opacity = 0.12 - (i / count) * 0.06;

      waves.push(
        <path
          key={`intersect-${baseY}-${i}`}
          d={`M-50,${yOffset} 
              C200,${controlPoint1Y} 400,${controlPoint2Y} 600,${yOffset}
              S800,${controlPoint1Y} 1000,${yOffset}
              S1200,${controlPoint2Y} 1400,${yOffset}`}
          fill="none"
          stroke={i % 2 === 0 ? "url(#gradient2)" : "url(#gradient3)"}
          strokeWidth="0.8"
          opacity={opacity}
          strokeLinecap="round"
        />,
      );
    }
    return waves;
  };

  // Generate dense center bundle similar to reference image
  const generateCenterBundle = () => {
    const lines = [];
    for (let i = 0; i < 40; i++) {
      const yBase = 250 + Math.sin(i * 0.15) * 50;
      const xOffset = i * 2;
      const amplitude = 30 + Math.cos(i * 0.2) * 15;
      const opacity = 0.08 + (Math.sin(i * 0.5) + 1) * 0.04;

      lines.push(
        <path
          key={`bundle-${i}`}
          d={`M${-100 + xOffset},${yBase} 
              Q${250 + xOffset},${yBase - amplitude} ${500 + xOffset},${yBase}
              T${1000 + xOffset},${yBase}
              T${1400 + xOffset},${yBase + amplitude * 0.5}`}
          fill="none"
          stroke={i % 3 === 0 ? "url(#gradient1)" : i % 3 === 1 ? "url(#gradient2)" : "url(#gradient3)"}
          strokeWidth="0.6"
          opacity={opacity}
          strokeLinecap="round"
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
          {/* Subtle blue to purple gradient */}
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(220, 70%, 60%)" stopOpacity="0.6" />
            <stop offset="50%" stopColor="hsl(250, 60%, 65%)" stopOpacity="0.5" />
            <stop offset="100%" stopColor="hsl(280, 55%, 70%)" stopOpacity="0.4" />
          </linearGradient>

          {/* Pink to orange gradient */}
          <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(340, 60%, 70%)" stopOpacity="0.5" />
            <stop offset="50%" stopColor="hsl(10, 70%, 65%)" stopOpacity="0.4" />
            <stop offset="100%" stopColor="hsl(30, 60%, 60%)" stopOpacity="0.4" />
          </linearGradient>

          {/* Teal to blue gradient */}
          <linearGradient id="gradient3" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="hsl(190, 60%, 60%)" stopOpacity="0.5" />
            <stop offset="50%" stopColor="hsl(210, 65%, 65%)" stopOpacity="0.4" />
            <stop offset="100%" stopColor="hsl(230, 60%, 70%)" stopOpacity="0.4" />
          </linearGradient>

          {/* Radial gradient for depth */}
          <radialGradient id="depthGradient" cx="50%" cy="50%">
            <stop offset="0%" stopColor="hsl(220, 60%, 70%)" stopOpacity="0.2" />
            <stop offset="100%" stopColor="hsl(220, 60%, 70%)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Background depth layer */}
        <circle cx="600" cy="300" r="400" fill="url(#depthGradient)" className="animate-pulse-slow" />

        {/* Top flowing wave group */}
        <g className="animate-flow-left-to-right-1">{generateFlowingCurves(80, 25, 0)}</g>

        {/* Upper intersecting waves */}
        <g className="animate-flow-left-to-right-2">{generateIntersectingWaves(150, 20, 1)}</g>

        {/* Dense center bundle - main focal point */}
        <g className="animate-flow-left-to-right-3">{generateCenterBundle()}</g>

        {/* Lower intersecting waves */}
        <g className="animate-flow-left-to-right-4">{generateIntersectingWaves(350, 18, -1)}</g>

        {/* Bottom flowing curves */}
        <g className="animate-flow-left-to-right-5">{generateFlowingCurves(450, 20, 100)}</g>

        {/* Additional accent curves for depth */}
        <g className="animate-flow-left-to-right-6">
          {Array.from({ length: 15 }, (_, i) => (
            <path
              key={`accent-${i}`}
              d={`M${i * 80},${100 + i * 20} 
                  Q${300 + i * 40},${50 + i * 25} ${600 + i * 30},${120 + i * 18}
                  T${1200},${80 + i * 22}`}
              fill="none"
              stroke="url(#gradient1)"
              strokeWidth="0.5"
              opacity={0.06}
              strokeLinecap="round"
            />
          ))}
        </g>
      </svg>

      <style>{`
        @keyframes flowLeftToRight1 {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        @keyframes flowLeftToRight2 {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        @keyframes flowLeftToRight3 {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        @keyframes flowLeftToRight4 {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        @keyframes flowLeftToRight5 {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        @keyframes flowLeftToRight6 {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        @keyframes pulseSlow {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.5;
            transform: scale(1.1);
          }
        }

        .animate-flow-left-to-right-1 {
          animation: flowLeftToRight1 25s linear infinite;
        }

        .animate-flow-left-to-right-2 {
          animation: flowLeftToRight2 20s linear infinite;
          animation-delay: -5s;
        }

        .animate-flow-left-to-right-3 {
          animation: flowLeftToRight3 30s linear infinite;
          animation-delay: -10s;
        }

        .animate-flow-left-to-right-4 {
          animation: flowLeftToRight4 22s linear infinite;
          animation-delay: -8s;
        }

        .animate-flow-left-to-right-5 {
          animation: flowLeftToRight5 28s linear infinite;
          animation-delay: -3s;
        }

        .animate-flow-left-to-right-6 {
          animation: flowLeftToRight6 18s linear infinite;
          animation-delay: -6s;
        }

        .animate-pulse-slow {
          animation: pulseSlow 30s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default AnimatedCurves;
