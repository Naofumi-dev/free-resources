import React from "react";

const SiriOrb = ({ className = "" }: { className?: string }) => {
  return (
    <div
      className={`absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden ${className}`}
    >
      {/* Large background glow adapted for white background */}
      <div className="absolute w-[500px] h-[500px] md:w-[700px] md:h-[700px]">
        {/* Outer soft shadow for depth on white */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-slate-200/40 via-transparent to-slate-300/30 blur-3xl animate-orb-breathe" />

        {/* Main orb container */}
        <div className="absolute inset-[15%] rounded-full overflow-hidden backdrop-blur-sm">
          {/* Deep background layer - adjusted for white bg */}
          <div className="absolute inset-0 bg-gradient-to-br from-rose-100/60 via-purple-100/50 to-blue-50/60" />

          {/* Red/pink petal shapes - more vibrant for white bg */}
          <div className="absolute inset-0 animate-petal-rotate">
            <div className="absolute top-[10%] left-[20%] w-[60%] h-[70%] bg-gradient-to-br from-rose-400/70 via-pink-500/60 to-transparent rounded-full blur-2xl transform -rotate-12" />
            <div className="absolute top-[15%] right-[15%] w-[50%] h-[60%] bg-gradient-to-bl from-red-400/60 via-rose-500/50 to-transparent rounded-full blur-2xl transform rotate-45" />
            <div className="absolute bottom-[20%] left-[30%] w-[45%] h-[55%] bg-gradient-to-tr from-pink-400/50 via-rose-400/40 to-transparent rounded-full blur-xl transform rotate-20" />
          </div>

          {/* Blue/cyan flowing shapes - enhanced visibility */}
          <div className="absolute inset-0 animate-flow-rotate">
            <div className="absolute bottom-[5%] left-[10%] w-[80%] h-[50%] bg-gradient-to-tr from-cyan-400/80 via-blue-400/70 to-transparent rounded-full blur-xl transform -rotate-6" />
            <div className="absolute bottom-[20%] right-[5%] w-[60%] h-[45%] bg-gradient-to-tl from-teal-400/70 via-cyan-400/60 to-transparent rounded-full blur-xl transform rotate-12" />
            <div className="absolute top-[30%] left-[25%] w-[50%] h-[40%] bg-gradient-to-b from-sky-300/60 via-blue-300/50 to-transparent rounded-full blur-lg" />
          </div>

          {/* Purple/violet accent layer */}
          <div className="absolute inset-0 animate-accent-drift">
            <div className="absolute top-[25%] right-[30%] w-[40%] h-[35%] bg-gradient-to-br from-purple-400/60 via-violet-400/50 to-transparent rounded-full blur-xl transform -rotate-25" />
            <div className="absolute bottom-[35%] left-[35%] w-[35%] h-[30%] bg-gradient-to-tl from-indigo-400/50 via-purple-300/40 to-transparent rounded-full blur-lg" />
          </div>

          {/* Center bright core - the star */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-[35%] h-[35%]">
              {/* Bright white core */}
              <div className="absolute inset-0 bg-white rounded-full blur-sm animate-core-pulse shadow-lg shadow-cyan-300/50" />
              <div
                className="absolute inset-[-15%] bg-gradient-to-br from-cyan-100 via-white to-blue-100 rounded-full blur-md animate-core-pulse"
                style={{ animationDelay: "-0.3s" }}
              />
              <div className="absolute inset-[-35%] bg-gradient-to-br from-cyan-200/70 via-purple-200/60 to-pink-200/70 rounded-full blur-xl animate-core-breathe" />
              <div
                className="absolute inset-[-60%] bg-gradient-to-br from-blue-300/40 via-purple-300/40 to-rose-300/40 rounded-full blur-2xl animate-core-breathe"
                style={{ animationDelay: "-1s" }}
              />

              {/* Sharp radiating light streaks */}
              <div className="absolute inset-[-120%] animate-streak-rotate">
                {/* Main cross streaks */}
                <div className="absolute top-1/2 left-1/2 w-[250%] h-[3px] bg-gradient-to-r from-transparent via-white to-transparent transform -translate-x-1/2 -translate-y-1/2 blur-sm shadow-lg shadow-cyan-300/50" />
                <div className="absolute top-1/2 left-1/2 w-[3px] h-[250%] bg-gradient-to-b from-transparent via-white to-transparent transform -translate-x-1/2 -translate-y-1/2 blur-sm shadow-lg shadow-purple-300/50" />

                {/* Diagonal streaks */}
                <div className="absolute top-1/2 left-1/2 w-[220%] h-[2px] bg-gradient-to-r from-transparent via-cyan-200/80 to-transparent transform -translate-x-1/2 -translate-y-1/2 rotate-45 blur-sm" />
                <div className="absolute top-1/2 left-1/2 w-[220%] h-[2px] bg-gradient-to-r from-transparent via-pink-200/80 to-transparent transform -translate-x-1/2 -translate-y-1/2 -rotate-45 blur-sm" />

                {/* Additional subtle streaks */}
                <div className="absolute top-1/2 left-1/2 w-[200%] h-[2px] bg-gradient-to-r from-transparent via-purple-200/60 to-transparent transform -translate-x-1/2 -translate-y-1/2 rotate-30 blur-sm" />
                <div className="absolute top-1/2 left-1/2 w-[200%] h-[2px] bg-gradient-to-r from-transparent via-blue-200/60 to-transparent transform -translate-x-1/2 -translate-y-1/2 -rotate-30 blur-sm" />
              </div>

              {/* Outer glow rings */}
              <div className="absolute inset-[-80%] animate-ring-expand opacity-40">
                <div className="absolute inset-0 rounded-full border-2 border-cyan-300/40 blur-sm" />
              </div>
              <div className="absolute inset-[-100%] animate-ring-expand opacity-30" style={{ animationDelay: "-1s" }}>
                <div className="absolute inset-0 rounded-full border border-purple-300/30 blur-md" />
              </div>
            </div>
          </div>

          {/* Teal/green accent highlights */}
          <div className="absolute inset-0 animate-accent-float">
            <div className="absolute top-[35%] left-[15%] w-[30%] h-[25%] bg-gradient-to-br from-emerald-300/60 via-teal-300/50 to-transparent rounded-full blur-xl" />
            <div className="absolute bottom-[30%] right-[20%] w-[25%] h-[20%] bg-gradient-to-tl from-green-300/50 via-teal-200/40 to-transparent rounded-full blur-lg" />
          </div>

          {/* Subtle inner glow for depth */}
          <div className="absolute inset-0 rounded-full shadow-[inset_0_0_80px_rgba(100,200,255,0.15)]" />

          {/* Outer edge definition */}
          <div className="absolute inset-0 rounded-full ring-1 ring-purple-200/30" />
        </div>

        {/* Outer subtle rings */}
        <div className="absolute inset-[10%] rounded-full border border-purple-300/20 animate-ring-pulse" />
        <div
          className="absolute inset-[8%] rounded-full border border-cyan-300/15 animate-ring-pulse"
          style={{ animationDelay: "-2s" }}
        />
      </div>

      <style>{`
        @keyframes orbBreathe {
          0%, 100% {
            transform: scale(1);
            opacity: 0.7;
          }
          50% {
            transform: scale(1.06);
            opacity: 0.9;
          }
        }

        @keyframes petalRotate {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        @keyframes flowRotate {
          0% {
            transform: rotate(0deg) scale(1);
          }
          50% {
            transform: rotate(180deg) scale(1.08);
          }
          100% {
            transform: rotate(360deg) scale(1);
          }
        }

        @keyframes accentDrift {
          0%, 100% {
            transform: rotate(0deg);
            opacity: 0.8;
          }
          50% {
            transform: rotate(180deg);
            opacity: 1;
          }
        }

        @keyframes corePulse {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.15);
            opacity: 0.95;
          }
        }

        @keyframes coreBreathe {
          0%, 100% {
            transform: scale(1);
            opacity: 0.6;
          }
          50% {
            transform: scale(1.25);
            opacity: 0.8;
          }
        }

        @keyframes streakRotate {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        @keyframes accentFloat {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg);
          }
          33% {
            transform: translate(8px, -8px) rotate(8deg);
          }
          66% {
            transform: translate(-8px, 8px) rotate(-8deg);
          }
        }

        @keyframes ringPulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.2;
          }
          50% {
            transform: scale(1.03);
            opacity: 0.4;
          }
        }

        @keyframes ringExpand {
          0%, 100% {
            transform: scale(1);
            opacity: 0.6;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.3;
          }
        }

        .animate-orb-breathe {
          animation: orbBreathe 6s ease-in-out infinite;
        }

        .animate-petal-rotate {
          animation: petalRotate 28s linear infinite;
        }

        .animate-flow-rotate {
          animation: flowRotate 22s linear infinite reverse;
        }

        .animate-accent-drift {
          animation: accentDrift 32s linear infinite;
        }

        .animate-core-pulse {
          animation: corePulse 2s ease-in-out infinite;
        }

        .animate-core-breathe {
          animation: coreBreathe 3.5s ease-in-out infinite;
        }

        .animate-streak-rotate {
          animation: streakRotate 18s linear infinite;
        }

        .animate-accent-float {
          animation: accentFloat 9s ease-in-out infinite;
        }

        .animate-ring-pulse {
          animation: ringPulse 4.5s ease-in-out infinite;
        }

        .animate-ring-expand {
          animation: ringExpand 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default SiriOrb;
