import React from "react";

const SiriOrb = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`absolute inset-0 flex items-center justify-center pointer-events-none ${className}`}>
      <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px]">
        {/* SINGLE GLOWING ORB */}
        <div className="absolute inset-0 rounded-full animate-orb-glow">
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.35)_0%,rgba(56,189,248,0.2)_25%,rgba(167,139,250,0.15)_50%,rgba(244,114,182,0.08)_75%,transparent_100%)]" />
        </div>

        {/* OUTER GLOW HALO */}
        <div className="absolute inset-[-30%] rounded-full blur-3xl animate-halo-pulse">
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.12)_0%,rgba(56,189,248,0.06)_50%,transparent_100%)]" />
        </div>
      </div>

      <style>{`
        @keyframes orbGlow {
          0%, 100% { 
            transform: scale(1); 
            filter: blur(0px) brightness(1);
          }
          50% { 
            transform: scale(1.08); 
            filter: blur(2px) brightness(1.3);
          }
        }

        @keyframes haloPulse {
          0%, 100% { 
            opacity: 0.4; 
            transform: scale(1);
          }
          50% { 
            opacity: 0.7; 
            transform: scale(1.15);
          }
        }

        .animate-orb-glow {
          animation: orbGlow 3s ease-in-out infinite;
        }

        .animate-halo-pulse {
          animation: haloPulse 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default SiriOrb;
