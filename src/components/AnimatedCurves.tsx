import React from "react";

const SiriOrb = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`absolute inset-0 flex items-center justify-center pointer-events-none ${className}`}>
      <div className="relative w-[520px] h-[520px] md:w-[680px] md:h-[680px]">
        {/* MAIN AURORA FIELD */}
        <div className="absolute inset-0 rounded-full blur-3xl animate-aurora-pulse">
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.6),rgba(255,255,255,0)_65%)]" />

          <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,rgba(56,189,248,.35),rgba(167,139,250,.3),rgba(244,114,182,.35),rgba(56,189,248,.35))] opacity-70" />
        </div>

        {/* SECONDARY FLOW LAYER */}
        <div className="absolute inset-[8%] rounded-full blur-2xl animate-aurora-drift">
          <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_180deg,rgba(34,211,238,.25),rgba(99,102,241,.25),rgba(236,72,153,.25),rgba(34,211,238,.25))]" />
        </div>

        {/* SOFT ENERGY CORE */}
        <div className="absolute inset-[30%] rounded-full blur-xl animate-core-pulse bg-[radial-gradient(circle,rgba(255,255,255,.85),rgba(255,255,255,0)_70%)]" />
      </div>

      <style>{`
        @keyframes auroraPulse {
          0% {
            transform: scale(0.96);
            opacity: 0.45;
          }
          50% {
            transform: scale(1.03);
            opacity: 0.65;
          }
          100% {
            transform: scale(0.96);
            opacity: 0.45;
          }
        }

        @keyframes auroraDrift {
          0% {
            transform: rotate(0deg) scale(1);
            opacity: 0.35;
          }
          50% {
            transform: rotate(180deg) scale(1.05);
            opacity: 0.5;
          }
          100% {
            transform: rotate(360deg) scale(1);
            opacity: 0.35;
          }
        }

        @keyframes corePulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.75;
          }
          50% {
            transform: scale(1.15);
            opacity: 0.9;
          }
        }

        .animate-aurora-pulse {
          animation: auroraPulse 6s ease-in-out infinite;
        }

        .animate-aurora-drift {
          animation: auroraDrift 22s linear infinite;
        }

        .animate-core-pulse {
          animation: corePulse 3.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default SiriOrb;
