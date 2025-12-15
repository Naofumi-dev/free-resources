import React from "react";

const AnimatedCurves = () => {
  // Generate flowing curves with dynamic amplitudes
  const generateFlowingCurves = (startY: number, count: number, phase: number = 0) => {
    const curves = [];
    for (let i = 0; i < count; i++) {
      const yPos = startY + i * 2.5;
      const amplitude = 50 + Math.sin(i * 0.4 + phase) * 25;
      const wavelength = 350;
      const opacity = 0.2 - (i / count) * 0.12;

      curves.push(
        <path
          key={`flow-${startY}-${i}`}
          d={`M-200,${yPos} 
              Q${wavelength * 0.3},${yPos - amplitude} ${wavelength * 0.6},${yPos} 
              T${wavelength * 1.2},${yPos} 
              T${wavelength * 1.8},${yPos}
              T${wavelength * 2.4},${yPos}
              T${wavelength * 3},${yPos}
              T${wavelength * 3.6},${yPos}
              L1600,${yPos}`}
          fill="none"
          stroke="url(#gradient1)"
          strokeWidth="1.5"
          opacity={opacity}
          strokeLinecap="round"
        />,
      );
    }
    return curves;
  };

  // Generate intersecting wave patterns
  const generateIntersectingWaves = (baseY: number, count: number, phaseShift: number = 0) => {
    const waves = [];
    for (let i = 0; i < count; i++) {
      const yOffset = baseY + i * 3.5;
      const amp1 = 70 * Math.sin(i * 0.25 + phaseShift);
      const amp2 = 50 * Math.cos(i * 0.35 + phaseShift);
      const opacity = 0.18 - (i / count) * 0.09;

      waves.push(
        <path
          key={`wave-${baseY}-${i}`}
          d={`M-200,${yOffset} 
              C100,${yOffset + amp1} 300,${yOffset + amp2} 500,${yOffset}
              S700,${yOffset - amp1} 900,${yOffset}
              S1100,${yOffset + amp2} 1300,${yOffset}
              S1500,${yOffset - amp1} 1700,${yOffset}`}
          fill="none"
          stroke={i % 2 === 0 ? "url(#gradient2)" : "url(#gradient3)"}
          strokeWidth="1"
          opacity={opacity}
          strokeLinecap="round"
        />,
      );
    }
    return waves;
  };

  // Generate dynamic center convergence
  const generateCenterConvergence = () => {
    const lines = [];
    for (let i = 0; i < 50; i++) {
      const yStart = 150 + i * 6;
      const yMid = 300 + Math.sin(i * 0.2) * 60;
      const yEnd = 450 - i * 6;
      const xMid = 600 + Math.cos(i * 0.15) * 100;
      const opacity = 0.12 + (Math.sin(i * 0.4) + 1) * 0.05;

      lines.push(
        <path
          key={`convergence-${i}`}
          d={`M-200,${yStart} 
              Q300,${yMid} ${xMid},${yMid}
              T1700,${yEnd}`}
          fill="none"
          stroke={i % 3 === 0 ? "url(#gradient1)" : i % 3 === 1 ? "url(#gradient2)" : "url(#gradient3)"}
          strokeWidth="0.7"
          opacity={opacity}
          strokeLinecap="round"
        />,
      );
    }
    return lines;
  };

  // Generate spiral effect lines
  const generateSpiralLines = () => {
    const spirals = [];
    for (let i = 0; i < 30; i++) {
      const radius = 40 + i * 3;
      const yCenter = 300;
      const phases = i * 0.3;
      const opacity = 0.08 + (i % 5) * 0.02;

      spirals.push(
        <path
          key={`spiral-${i}`}
          d={`M-200,${yCenter + Math.sin(phases) * radius}
              Q200,${yCenter + Math.sin(phases + 1) * radius} 
              600,${yCenter + Math.sin(phases + 2) * radius}
              T1000,${yCenter + Math.sin(phases + 3) * radius}
              T1400,${yCenter + Math.sin(phases + 4) * radius}
              L1700,${yCenter + Math.sin(phases + 5) * radius}`}
          fill="none"
          stroke="url(#gradient4)"
          strokeWidth="0.6"
          opacity={opacity}
          strokeLinecap="round"
        />,
      );
    }
    return spirals;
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
          {/* Vibrant blue to purple gradient */}
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(210, 80%, 55%)" stopOpacity="0.7" />
            <stop offset="50%" stopColor="hsl(250, 70%, 60%)" stopOpacity="0.6" />
            <stop offset="100%" stopColor="hsl(280, 65%, 65%)" stopOpacity="0.5" />
          </linearGradient>

          {/* Pink to coral gradient */}
          <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(330, 75%, 65%)" stopOpacity="0.6" />
            <stop offset="50%" stopColor="hsl(10, 80%, 60%)" stopOpacity="0.5" />
            <stop offset="100%" stopColor="hsl(25, 70%, 55%)" stopOpacity="0.5" />
          </linearGradient>

          {/* Cyan to blue gradient */}
          <linearGradient id="gradient3" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="hsl(180, 70%, 55%)" stopOpacity="0.6" />
            <stop offset="50%" stopColor="hsl(200, 75%, 60%)" stopOpacity="0.5" />
            <stop offset="100%" stopColor="hsl(220, 70%, 65%)" stopOpacity="0.5" />
          </linearGradient>

          {/* Vibrant multi-color gradient */}
          <linearGradient id="gradient4" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(280, 70%, 60%)" stopOpacity="0.5" />
            <stop offset="50%" stopColor="hsl(330, 75%, 65%)" stopOpacity="0.4" />
            <stop offset="100%" stopColor="hsl(180, 70%, 55%)" stopOpacity="0.4" />
          </linearGradient>

          {/* Animated radial gradient */}
          <radialGradient id="depthGradient" cx="50%" cy="50%">
            <stop offset="0%" stopColor="hsl(240, 70%, 65%)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="hsl(240, 70%, 65%)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Animated depth background */}
        <circle cx="600" cy="300" r="450" fill="url(#depthGradient)" className="animate-pulse-depth" />

        {/* Layer 1: Fast flowing top curves */}
        <g className="animate-slide-fast">{generateFlowingCurves(60, 30, 0)}</g>

        {/* Layer 2: Upper waves with bounce */}
        <g className="animate-wave-bounce-1">{generateIntersectingWaves(130, 25, 0)}</g>

        {/* Layer 3: Spiral effect */}
        <g className="animate-spiral-flow">{generateSpiralLines()}</g>

        {/* Layer 4: Center convergence - focal point */}
        <g className="animate-convergence">{generateCenterConvergence()}</g>

        {/* Layer 5: Lower waves with opposite bounce */}
        <g className="animate-wave-bounce-2">{generateIntersectingWaves(380, 22, Math.PI)}</g>

        {/* Layer 6: Bottom flowing curves */}
        <g className="animate-slide-slow">{generateFlowingCurves(480, 25, Math.PI / 2)}</g>
      </svg>

      <style>{`
        @keyframes slideFast {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-400px);
          }
        }

        @keyframes slideSlow {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-600px);
          }
        }

        @keyframes waveBounce1 {
          0%, 100% {
            transform: translateX(0) translateY(0);
          }
          25% {
            transform: translateX(-100px) translateY(-15px);
          }
          50% {
            transform: translateX(-200px) translateY(0);
          }
          75% {
            transform: translateX(-300px) translateY(15px);
          }
        }

        @keyframes waveBounce2 {
          0%, 100% {
            transform: translateX(0) translateY(0);
          }
          25% {
            transform: translateX(-120px) translateY(18px);
          }
          50% {
            transform: translateX(-240px) translateY(0);
          }
          75% {
            transform: translateX(-360px) translateY(-18px);
          }
        }

        @keyframes convergence {
          0% {
            transform: translateX(0) scale(1);
          }
          33% {
            transform: translateX(-150px) scale(1.05);
          }
          66% {
            transform: translateX(-300px) scale(0.98);
          }
          100% {
            transform: translateX(-450px) scale(1.02);
          }
        }

        @keyframes spiralFlow {
          0% {
            transform: translateX(0) rotate(0deg);
          }
          50% {
            transform: translateX(-250px) rotate(2deg);
          }
          100% {
            transform: translateX(-500px) rotate(0deg);
          }
        }

        @keyframes pulseDepth {
          0%, 100% {
            opacity: 0.4;
            transform: scale(1);
          }
          33% {
            opacity: 0.6;
            transform: scale(1.15);
          }
          66% {
            opacity: 0.3;
            transform: scale(0.95);
          }
        }

        .animate-slide-fast {
          animation: slideFast 15s linear infinite;
        }

        .animate-slide-slow {
          animation: slideSlow 20s linear infinite;
        }

        .animate-wave-bounce-1 {
          animation: waveBounce1 18s ease-in-out infinite;
        }

        .animate-wave-bounce-2 {
          animation: waveBounce2 16s ease-in-out infinite;
          animation-delay: -4s;
        }

        .animate-convergence {
          animation: convergence 22s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        .animate-spiral-flow {
          animation: spiralFlow 14s ease-in-out infinite;
          animation-delay: -3s;
        }

        .animate-pulse-depth {
          animation: pulseDepth 25s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default AnimatedCurves;
