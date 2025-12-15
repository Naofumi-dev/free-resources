const AnimatedCurves = () => {
  // Generate multiple parallel curves
  const generateCurves = (baseY: number, count: number, direction: 'up' | 'down' = 'down') => {
    const curves = [];
    for (let i = 0; i < count; i++) {
      const yOffset = direction === 'down' ? i * 8 : -i * 8;
      const opacity = 1 - (i / count) * 0.6;
      curves.push(
        <path
          key={`curve-${baseY}-${i}`}
          d={`M-100,${baseY + yOffset} Q200,${baseY + yOffset + (direction === 'down' ? -80 : 80)} 400,${baseY + yOffset + (direction === 'down' ? 20 : -20)} T800,${baseY + yOffset + (direction === 'down' ? -40 : 40)} T1300,${baseY + yOffset + (direction === 'down' ? 30 : -30)}`}
          fill="none"
          stroke="url(#curveGradient)"
          strokeWidth="0.8"
          opacity={opacity * 0.4}
        />
      );
    }
    return curves;
  };

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg
        className="absolute w-full h-full animate-wave-flow"
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="curveGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(225 100% 50%)" stopOpacity="0.6" />
            <stop offset="100%" stopColor="hsl(354 52% 65%)" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="curveGradient2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="hsl(354 52% 65%)" stopOpacity="0.5" />
            <stop offset="100%" stopColor="hsl(225 100% 50%)" stopOpacity="0.5" />
          </linearGradient>
        </defs>

        {/* First wave group - flowing from left */}
        <g className="animate-curve-group-1">
          {Array.from({ length: 15 }, (_, i) => (
            <path
              key={`wave1-${i}`}
              d={`M-100,${180 + i * 6} Q150,${120 + i * 6} 350,${200 + i * 6} T700,${150 + i * 6} T1100,${220 + i * 6} T1400,${160 + i * 6}`}
              fill="none"
              stroke="url(#curveGradient)"
              strokeWidth="0.6"
              opacity={0.15 + (i % 3) * 0.1}
            />
          ))}
        </g>

        {/* Second wave group - crossing wave */}
        <g className="animate-curve-group-2">
          {Array.from({ length: 12 }, (_, i) => (
            <path
              key={`wave2-${i}`}
              d={`M-50,${350 + i * 7} Q200,${280 + i * 7} 450,${380 + i * 7} T850,${300 + i * 7} T1250,${400 + i * 7}`}
              fill="none"
              stroke="url(#curveGradient2)"
              strokeWidth="0.5"
              opacity={0.12 + (i % 4) * 0.08}
            />
          ))}
        </g>

        {/* Third wave group - subtle top accent */}
        <g className="animate-curve-group-3">
          {Array.from({ length: 8 }, (_, i) => (
            <path
              key={`wave3-${i}`}
              d={`M0,${80 + i * 5} Q250,${130 + i * 5} 500,${60 + i * 5} T900,${110 + i * 5} T1200,${70 + i * 5}`}
              fill="none"
              stroke="url(#curveGradient)"
              strokeWidth="0.4"
              opacity={0.08 + (i % 2) * 0.06}
            />
          ))}
        </g>

        {/* Dense center intersection */}
        <g className="animate-curve-group-4">
          {Array.from({ length: 20 }, (_, i) => (
            <path
              key={`center-${i}`}
              d={`M${-50 + i * 3},${250 + Math.sin(i * 0.5) * 30} Q${300 + i * 5},${200 + Math.cos(i * 0.3) * 50} ${600 + i * 3},${280 + Math.sin(i * 0.4) * 40} T${1000 + i * 2},${230 + Math.cos(i * 0.6) * 30} T1350,${260 + i * 2}`}
              fill="none"
              stroke={i % 2 === 0 ? "url(#curveGradient)" : "url(#curveGradient2)"}
              strokeWidth="0.5"
              opacity={0.1 + (i % 5) * 0.05}
            />
          ))}
        </g>

        {/* Bottom flowing lines */}
        <g className="animate-curve-group-5">
          {Array.from({ length: 10 }, (_, i) => (
            <path
              key={`bottom-${i}`}
              d={`M-100,${450 + i * 8} Q200,${500 + i * 8} 450,${430 + i * 8} T850,${480 + i * 8} T1300,${440 + i * 8}`}
              fill="none"
              stroke="url(#curveGradient2)"
              strokeWidth="0.4"
              opacity={0.08 + (i % 3) * 0.05}
            />
          ))}
        </g>
      </svg>

      <style>{`
        @keyframes curveGroup1 {
          0%, 100% {
            transform: translateX(0) translateY(0);
          }
          50% {
            transform: translateX(15px) translateY(-8px);
          }
        }

        @keyframes curveGroup2 {
          0%, 100% {
            transform: translateX(0) translateY(0);
          }
          50% {
            transform: translateX(-20px) translateY(10px);
          }
        }

        @keyframes curveGroup3 {
          0%, 100% {
            transform: translateX(0) translateY(0);
          }
          50% {
            transform: translateX(10px) translateY(5px);
          }
        }

        @keyframes curveGroup4 {
          0%, 100% {
            transform: translateX(0) translateY(0) rotate(0deg);
          }
          25% {
            transform: translateX(5px) translateY(-3px) rotate(0.5deg);
          }
          75% {
            transform: translateX(-5px) translateY(3px) rotate(-0.5deg);
          }
        }

        @keyframes curveGroup5 {
          0%, 100% {
            transform: translateX(0) translateY(0);
          }
          50% {
            transform: translateX(-10px) translateY(-5px);
          }
        }

        .animate-curve-group-1 {
          animation: curveGroup1 15s ease-in-out infinite;
        }

        .animate-curve-group-2 {
          animation: curveGroup2 18s ease-in-out infinite;
          animation-delay: -4s;
        }

        .animate-curve-group-3 {
          animation: curveGroup3 12s ease-in-out infinite;
          animation-delay: -2s;
        }

        .animate-curve-group-4 {
          animation: curveGroup4 20s ease-in-out infinite;
          animation-delay: -6s;
        }

        .animate-curve-group-5 {
          animation: curveGroup5 14s ease-in-out infinite;
          animation-delay: -3s;
        }
      `}</style>
    </div>
  );
};

export default AnimatedCurves;
