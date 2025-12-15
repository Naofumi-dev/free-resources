import React from "react";

const SiriOrb = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`absolute inset-0 flex items-center justify-center pointer-events-none ${className}`}>
      <div className="relative w-[520px] h-[520px] md:w-[680px] md:h-[680px]">
        {/* OUTER AURORA RING */}
        <div className="absolute inset-0 rounded-full blur-2xl animate-spin-slow">
          <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,rgba(56,189,248,.6),rgba(167,139,250,.5),rgba(244,114,182,.55),rgba(56,189,248,.6))]" />
        </div>

        {/* SECONDARY AURORA FLOW */}
        <div className="absolute inset-[6%] rounded-full blur-xl animate-spin-reverse">
          <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_180deg,rgba(34,211,238,.45),rgba(99,102,241,.45),rgba(236,72,153,.45),rgba(34,211,238,.45))]" />
        </div>

        {/* ENERGY WAVES */}
        <div className="absolute inset-[12%] rounded-full blur-lg animate-orbit">
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-300/40 via-transparent to-purple-300/40" />
        </div>

        {/* INNER GLOW CORE */}
        <div className="absolute inset-[28%] flex items-center justify-center">
          <div className="relative w-full h-full rounded-full">
            <div className="absolute inset-0 rounded-full bg-white blur-md opacity-90" />
            <div className="absolute inset-[-35%] rounded-full bg-gradient-to-br from-cyan-200/50 via-purple-200/40 to-pink-200/50 blur-2xl animate-core-glow" />
          </div>
        </div>

        {/* SOFT EDGE */}
        <div className="absolute inset-0 rounded-full ring-1 ring-purple-200/40" />
      </div>

      <style>{`
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes spinReverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }

        @keyframes orbit {
          0% { transform: rotate(0deg) scale(1); opacity: .6; }
          50% { transform: rotate(180deg) scale(1.05); opacity: .85; }
          100% { transform: rotate(360deg) scale(1); opacity: .6; }
        }

        @keyframes coreGlow {
          0%,100% { transform: scale(1); opacity: .7; }
          50% { transform: scale(1.15); opacity: .9; }
        }

        .animate-spin-slow {
          animation: spinSlow 30s linear infinite;
        }

        .animate-spin-reverse {
          animation: spinReverse 45s linear infinite;
        }

        .animate-orbit {
          animation: orbit 18s linear infinite;
        }

        .animate-core-glow {
          animation: coreGlow 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default SiriOrb;
