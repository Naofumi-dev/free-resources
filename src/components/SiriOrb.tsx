const SiriOrb = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`relative ${className}`}>
      {/* Outer glow */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 blur-3xl animate-orb-pulse" />
      
      {/* Main orb container */}
      <div className="relative w-32 h-32 md:w-40 md:h-40">
        {/* Core orb */}
        <div className="absolute inset-0 rounded-full overflow-hidden">
          {/* Animated gradient layers */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/80 to-secondary animate-orb-rotate" />
          <div className="absolute inset-0 bg-gradient-to-tr from-secondary/60 via-transparent to-primary/60 animate-orb-rotate-reverse" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-orb-shimmer" />
          
          {/* Glass overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-transparent" />
          
          {/* Inner glow */}
          <div className="absolute inset-4 rounded-full bg-gradient-to-br from-white/20 to-transparent blur-sm" />
        </div>

        {/* Floating particles */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-white/40 animate-particle-1" />
          <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 rounded-full bg-white/30 animate-particle-2" />
          <div className="absolute bottom-1/4 left-1/3 w-1 h-1 rounded-full bg-white/50 animate-particle-3" />
          <div className="absolute bottom-1/3 right-1/3 w-1.5 h-1.5 rounded-full bg-white/35 animate-particle-4" />
        </div>

        {/* Outer ring */}
        <div className="absolute -inset-2 rounded-full border border-primary/20 animate-orb-ring" />
        <div className="absolute -inset-4 rounded-full border border-secondary/10 animate-orb-ring-reverse" />
      </div>

      <style>{`
        @keyframes orbPulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.5;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.7;
          }
        }

        @keyframes orbRotate {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        @keyframes orbRotateReverse {
          0% {
            transform: rotate(360deg);
          }
          100% {
            transform: rotate(0deg);
          }
        }

        @keyframes orbShimmer {
          0%, 100% {
            transform: translateX(-100%) rotate(45deg);
            opacity: 0;
          }
          50% {
            transform: translateX(100%) rotate(45deg);
            opacity: 1;
          }
        }

        @keyframes orbRing {
          0%, 100% {
            transform: scale(1) rotate(0deg);
            opacity: 0.3;
          }
          50% {
            transform: scale(1.05) rotate(180deg);
            opacity: 0.5;
          }
        }

        @keyframes orbRingReverse {
          0%, 100% {
            transform: scale(1) rotate(0deg);
            opacity: 0.2;
          }
          50% {
            transform: scale(1.08) rotate(-180deg);
            opacity: 0.4;
          }
        }

        @keyframes particle1 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.4;
          }
          25% {
            transform: translate(10px, -15px) scale(1.2);
            opacity: 0.7;
          }
          50% {
            transform: translate(-5px, -25px) scale(0.8);
            opacity: 0.5;
          }
          75% {
            transform: translate(-15px, -10px) scale(1.1);
            opacity: 0.6;
          }
        }

        @keyframes particle2 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.3;
          }
          33% {
            transform: translate(-12px, 8px) scale(1.3);
            opacity: 0.6;
          }
          66% {
            transform: translate(8px, -12px) scale(0.9);
            opacity: 0.4;
          }
        }

        @keyframes particle3 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.5;
          }
          50% {
            transform: translate(15px, 10px) scale(1.4);
            opacity: 0.8;
          }
        }

        @keyframes particle4 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.35;
          }
          40% {
            transform: translate(-8px, -18px) scale(1.2);
            opacity: 0.65;
          }
          80% {
            transform: translate(12px, 5px) scale(0.85);
            opacity: 0.45;
          }
        }

        .animate-orb-pulse {
          animation: orbPulse 4s ease-in-out infinite;
        }

        .animate-orb-rotate {
          animation: orbRotate 8s linear infinite;
        }

        .animate-orb-rotate-reverse {
          animation: orbRotateReverse 12s linear infinite;
        }

        .animate-orb-shimmer {
          animation: orbShimmer 6s ease-in-out infinite;
        }

        .animate-orb-ring {
          animation: orbRing 6s ease-in-out infinite;
        }

        .animate-orb-ring-reverse {
          animation: orbRingReverse 8s ease-in-out infinite;
        }

        .animate-particle-1 {
          animation: particle1 5s ease-in-out infinite;
        }

        .animate-particle-2 {
          animation: particle2 6s ease-in-out infinite;
          animation-delay: -1s;
        }

        .animate-particle-3 {
          animation: particle3 4s ease-in-out infinite;
          animation-delay: -2s;
        }

        .animate-particle-4 {
          animation: particle4 5.5s ease-in-out infinite;
          animation-delay: -0.5s;
        }
      `}</style>
    </div>
  );
};

export default SiriOrb;
