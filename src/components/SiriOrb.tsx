import React from "react";

const SiriOrb = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`absolute inset-0 flex items-center justify-center pointer-events-none ${className}`}>
      <div className="relative w-[280px] h-[280px] md:w-[360px] md:h-[360px]">
        {/* OUTER AURORA GLOW */}
        <div className="absolute inset-[-20%] rounded-full blur-3xl animate-aurora-pulse opacity-60">
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.4)_0%,rgba(167,139,250,0.3)_40%,rgba(244,114,182,0.2)_70%,transparent_100%)]" />
        </div>

        {/* ROTATING ENERGY RING */}
        <div className="absolute inset-0 rounded-full animate-energy-spin">
          <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,rgba(56,189,248,0.5),rgba(99,102,241,0.4),rgba(236,72,153,0.4),rgba(34,211,238,0.5),rgba(56,189,248,0.5))] blur-md" />
        </div>

        {/* COUNTER-ROTATING INNER RING */}
        <div className="absolute inset-[15%] rounded-full animate-energy-spin-reverse">
          <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_180deg,rgba(167,139,250,0.6),rgba(56,189,248,0.5),rgba(244,114,182,0.5),rgba(167,139,250,0.6))] blur-sm" />
        </div>

        {/* PULSING ENERGY CORE */}
        <div className="absolute inset-[30%] rounded-full animate-core-pulse">
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.9)_0%,rgba(56,189,248,0.6)_30%,rgba(167,139,250,0.4)_60%,transparent_100%)] blur-sm" />
        </div>

        {/* BRIGHT CENTER */}
        <div className="absolute inset-[40%] rounded-full bg-white/80 blur-md animate-center-glow" />

        {/* FLOATING PARTICLES */}
        <div className="absolute inset-[10%] rounded-full animate-particle-float opacity-50">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-cyan-300/60 blur-sm" />
          <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 rounded-full bg-purple-300/60 blur-sm" />
          <div className="absolute bottom-1/4 left-1/3 w-1 h-1 rounded-full bg-pink-300/60 blur-sm" />
        </div>
      </div>

      <style>{`
        @keyframes auroraPulse {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.1); opacity: 0.7; }
        }

        @keyframes energySpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes energySpinReverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }

        @keyframes corePulse {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.15); opacity: 1; }
        }

        @keyframes centerGlow {
          0%, 100% { opacity: 0.7; transform: scale(1); }
          50% { opacity: 0.95; transform: scale(1.1); }
        }

        @keyframes particleFloat {
          0%, 100% { transform: rotate(0deg) translateY(0); }
          25% { transform: rotate(90deg) translateY(-5px); }
          50% { transform: rotate(180deg) translateY(0); }
          75% { transform: rotate(270deg) translateY(5px); }
        }

        .animate-aurora-pulse {
          animation: auroraPulse 4s ease-in-out infinite;
        }

        .animate-energy-spin {
          animation: energySpin 8s linear infinite;
        }

        .animate-energy-spin-reverse {
          animation: energySpinReverse 6s linear infinite;
        }

        .animate-core-pulse {
          animation: corePulse 3s ease-in-out infinite;
        }

        .animate-center-glow {
          animation: centerGlow 2.5s ease-in-out infinite;
        }

        .animate-particle-float {
          animation: particleFloat 10s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default SiriOrb;
