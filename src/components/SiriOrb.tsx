const SiriOrb = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden ${className}`}>
      {/* Large background glow */}
      <div className="absolute w-[500px] h-[500px] md:w-[600px] md:h-[600px]">
        {/* Outer dark sphere shadow */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-slate-900/20 via-transparent to-slate-900/10 blur-3xl animate-orb-breathe" />
        
        {/* Main orb container */}
        <div className="absolute inset-[15%] rounded-full overflow-hidden">
          {/* Deep background layer */}
          <div className="absolute inset-0 bg-gradient-to-br from-rose-900/40 via-purple-900/30 to-slate-900/40" />
          
          {/* Red/pink petal shapes */}
          <div className="absolute inset-0 animate-petal-rotate">
            <div className="absolute top-[10%] left-[20%] w-[60%] h-[70%] bg-gradient-to-br from-rose-500/50 via-pink-600/40 to-transparent rounded-full blur-xl transform -rotate-12" />
            <div className="absolute top-[15%] right-[15%] w-[50%] h-[60%] bg-gradient-to-bl from-red-500/40 via-rose-600/30 to-transparent rounded-full blur-xl transform rotate-45" />
          </div>

          {/* Blue/teal flowing shapes */}
          <div className="absolute inset-0 animate-flow-rotate">
            <div className="absolute bottom-[5%] left-[10%] w-[80%] h-[50%] bg-gradient-to-tr from-cyan-400/60 via-blue-500/50 to-transparent rounded-full blur-lg transform -rotate-6" />
            <div className="absolute bottom-[20%] right-[5%] w-[60%] h-[45%] bg-gradient-to-tl from-teal-400/50 via-cyan-500/40 to-transparent rounded-full blur-lg transform rotate-12" />
            <div className="absolute top-[30%] left-[25%] w-[50%] h-[40%] bg-gradient-to-b from-sky-400/40 via-blue-400/30 to-transparent rounded-full blur-md" />
          </div>

          {/* Center bright glow - the star-like center */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-[30%] h-[30%]">
              {/* Core white glow */}
              <div className="absolute inset-0 bg-white/90 rounded-full blur-md animate-core-pulse" />
              <div className="absolute inset-[-20%] bg-cyan-200/60 rounded-full blur-lg animate-core-pulse" style={{ animationDelay: '-0.5s' }} />
              <div className="absolute inset-[-50%] bg-cyan-400/30 rounded-full blur-xl animate-core-breathe" />
              
              {/* Radiating light streaks */}
              <div className="absolute inset-[-100%] animate-streak-rotate">
                <div className="absolute top-1/2 left-1/2 w-[200%] h-[2px] bg-gradient-to-r from-transparent via-white/40 to-transparent transform -translate-x-1/2 -translate-y-1/2 rotate-45" />
                <div className="absolute top-1/2 left-1/2 w-[200%] h-[2px] bg-gradient-to-r from-transparent via-white/30 to-transparent transform -translate-x-1/2 -translate-y-1/2 -rotate-45" />
                <div className="absolute top-1/2 left-1/2 w-[2px] h-[200%] bg-gradient-to-b from-transparent via-white/35 to-transparent transform -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute top-1/2 left-1/2 w-[200%] h-[2px] bg-gradient-to-r from-transparent via-cyan-200/40 to-transparent transform -translate-x-1/2 -translate-y-1/2" />
              </div>
            </div>
          </div>

          {/* Green accent highlights */}
          <div className="absolute inset-0 animate-accent-float">
            <div className="absolute top-[35%] left-[30%] w-[25%] h-[20%] bg-gradient-to-br from-emerald-400/30 via-teal-400/20 to-transparent rounded-full blur-md" />
            <div className="absolute bottom-[30%] right-[25%] w-[20%] h-[15%] bg-gradient-to-tl from-green-400/25 to-transparent rounded-full blur-sm" />
          </div>

          {/* Subtle inner edge glow */}
          <div className="absolute inset-0 rounded-full shadow-[inset_0_0_60px_rgba(0,200,255,0.15)]" />
        </div>

        {/* Outer subtle ring */}
        <div className="absolute inset-[10%] rounded-full border border-purple-500/10 animate-ring-pulse" />
      </div>

      <style>{`
        @keyframes orbBreathe {
          0%, 100% {
            transform: scale(1);
            opacity: 0.6;
          }
          50% {
            transform: scale(1.05);
            opacity: 0.8;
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
            transform: rotate(180deg) scale(1.05);
          }
          100% {
            transform: rotate(360deg) scale(1);
          }
        }

        @keyframes corePulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.9;
          }
          50% {
            transform: scale(1.2);
            opacity: 1;
          }
        }

        @keyframes coreBreathe {
          0%, 100% {
            transform: scale(1);
            opacity: 0.4;
          }
          50% {
            transform: scale(1.3);
            opacity: 0.6;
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
            transform: translate(5px, -5px) rotate(5deg);
          }
          66% {
            transform: translate(-5px, 5px) rotate(-5deg);
          }
        }

        @keyframes ringPulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.1;
          }
          50% {
            transform: scale(1.02);
            opacity: 0.2;
          }
        }

        .animate-orb-breathe {
          animation: orbBreathe 6s ease-in-out infinite;
        }

        .animate-petal-rotate {
          animation: petalRotate 30s linear infinite;
        }

        .animate-flow-rotate {
          animation: flowRotate 25s linear infinite reverse;
        }

        .animate-core-pulse {
          animation: corePulse 2s ease-in-out infinite;
        }

        .animate-core-breathe {
          animation: coreBreathe 3s ease-in-out infinite;
        }

        .animate-streak-rotate {
          animation: streakRotate 20s linear infinite;
        }

        .animate-accent-float {
          animation: accentFloat 8s ease-in-out infinite;
        }

        .animate-ring-pulse {
          animation: ringPulse 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default SiriOrb;
