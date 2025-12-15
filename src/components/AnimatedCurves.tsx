const AnimatedCurves = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg
        className="absolute w-full h-full"
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="curveGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(225 100% 50%)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="hsl(354 52% 65%)" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="curveGradient2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="hsl(354 52% 65%)" stopOpacity="0.2" />
            <stop offset="100%" stopColor="hsl(225 100% 50%)" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="curveGradient3" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="hsl(225 100% 50%)" stopOpacity="0.15" />
            <stop offset="100%" stopColor="hsl(354 52% 65%)" stopOpacity="0.25" />
          </linearGradient>
        </defs>

        {/* Primary flowing curve */}
        <path
          d="M-100,300 Q200,100 400,250 T800,200 T1300,350"
          fill="none"
          stroke="url(#curveGradient)"
          strokeWidth="2"
          className="animate-curve-flow-1"
        />
        
        {/* Secondary curve */}
        <path
          d="M-50,400 Q300,200 500,350 T900,250 T1350,400"
          fill="none"
          stroke="url(#curveGradient2)"
          strokeWidth="1.5"
          className="animate-curve-flow-2"
        />
        
        {/* Tertiary subtle curve */}
        <path
          d="M0,200 Q250,350 450,180 T850,320 T1200,180"
          fill="none"
          stroke="url(#curveGradient3)"
          strokeWidth="1"
          className="animate-curve-flow-3"
        />

        {/* Additional accent curves */}
        <path
          d="M-100,500 Q200,300 500,450 T1000,350 T1400,500"
          fill="none"
          stroke="url(#curveGradient)"
          strokeWidth="0.8"
          className="animate-curve-flow-4"
          opacity="0.5"
        />
        
        <path
          d="M100,100 Q350,250 550,120 T950,200 T1300,100"
          fill="none"
          stroke="url(#curveGradient2)"
          strokeWidth="0.6"
          className="animate-curve-flow-5"
          opacity="0.4"
        />
      </svg>

      <style>{`
        @keyframes curveFlow1 {
          0%, 100% {
            transform: translateX(0) translateY(0);
            opacity: 0.6;
          }
          25% {
            transform: translateX(20px) translateY(-15px);
            opacity: 0.8;
          }
          50% {
            transform: translateX(40px) translateY(10px);
            opacity: 0.7;
          }
          75% {
            transform: translateX(20px) translateY(20px);
            opacity: 0.9;
          }
        }

        @keyframes curveFlow2 {
          0%, 100% {
            transform: translateX(0) translateY(0);
            opacity: 0.5;
          }
          33% {
            transform: translateX(-25px) translateY(20px);
            opacity: 0.7;
          }
          66% {
            transform: translateX(15px) translateY(-10px);
            opacity: 0.6;
          }
        }

        @keyframes curveFlow3 {
          0%, 100% {
            transform: translateX(0) translateY(0);
            opacity: 0.4;
          }
          50% {
            transform: translateX(30px) translateY(15px);
            opacity: 0.6;
          }
        }

        @keyframes curveFlow4 {
          0%, 100% {
            transform: translateX(0) translateY(0);
          }
          40% {
            transform: translateX(-15px) translateY(-20px);
          }
          80% {
            transform: translateX(25px) translateY(10px);
          }
        }

        @keyframes curveFlow5 {
          0%, 100% {
            transform: translateX(0) translateY(0);
          }
          50% {
            transform: translateX(-20px) translateY(25px);
          }
        }

        .animate-curve-flow-1 {
          animation: curveFlow1 12s ease-in-out infinite;
        }

        .animate-curve-flow-2 {
          animation: curveFlow2 15s ease-in-out infinite;
          animation-delay: -3s;
        }

        .animate-curve-flow-3 {
          animation: curveFlow3 10s ease-in-out infinite;
          animation-delay: -5s;
        }

        .animate-curve-flow-4 {
          animation: curveFlow4 18s ease-in-out infinite;
          animation-delay: -7s;
        }

        .animate-curve-flow-5 {
          animation: curveFlow5 14s ease-in-out infinite;
          animation-delay: -2s;
        }
      `}</style>
    </div>
  );
};

export default AnimatedCurves;
