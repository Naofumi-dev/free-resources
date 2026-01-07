import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const SpaceshipAnimation = ({ activeStep }: { activeStep: number | null }) => {
  const [phase, setPhase] = useState<"assemble" | "flight-loop">("assemble");

  useEffect(() => {
    if (phase === "assemble") {
      const timer = setTimeout(() => setPhase("flight-loop"), 2000);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  // SVG Paths from logo-icon.svg
  const mainPath = "M195.159 135.135 C 188.295 136.213,181.622 139.723,176.819 144.782 C 171.240 150.659,118.993 209.577,118.188 210.899 C 112.671 219.959,117.589 232.057,127.856 234.683 C 129.655 235.143,130.711 235.189,139.629 235.189 L 149.426 235.189 162.403 224.058 C 175.483 212.839,176.045 212.417,177.935 212.413 C 179.422 212.410,181.672 213.843,182.555 215.355 C 182.753 215.695,182.899 218.232,182.988 222.905 C 183.201 234.093,182.076 233.397,199.963 233.397 L 212.865 233.397 214.219 232.690 C 216.596 231.448,216.763 230.874,216.763 223.923 C 216.763 215.722,217.126 214.428,219.830 212.998 C 222.771 211.442,222.951 211.556,237.748 224.291 L 250.416 235.194 260.909 235.111 C 270.696 235.034,271.507 234.993,272.970 234.502 C 282.741 231.220,287.113 219.606,281.838 210.942 C 281.030 209.615,229.320 151.278,223.302 144.903 C 216.254 137.439,205.114 133.572,195.159 135.135";
  const eyeLeft = "M178.460 173.579 C 185.819 177.074,187.401 186.661,181.536 192.219 C 174.113 199.253,162.269 194.113,162.255 183.853 C 162.244 175.508,170.928 170.002,178.460 173.579";
  const eyeRight = "M229.634 172.983 C 241.182 176.956,239.921 193.329,227.915 195.318 C 220.453 196.555,213.658 189.674,214.905 182.145 C 216.040 175.296,223.276 170.795,229.634 172.983";

  return (
    <div className="relative w-full max-w-[400px] aspect-square mx-auto flex items-center justify-center overflow-hidden">
      <AnimatePresence>
        <motion.div
          key="spaceship-wrapper"
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 1 }}
          animate={
            phase === "flight-loop"
              ? {
                  y: [0, -12, 0],
                  x: [0, 2, -2, 0],
                  rotate: [0, 1, -1, 0],
                  scale: [1, 1.02, 1],
                }
              : {}
          }
          transition={
            phase === "flight-loop"
              ? { duration: 3, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.5 }
          }
          className="relative"
        >
          <svg viewBox="0 0 400 400" className="w-[300px] h-[300px]">
            <defs>
              <linearGradient id="shipGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="hsl(var(--primary))" />
                <stop offset="100%" stopColor="hsl(var(--secondary))" />
              </linearGradient>
              <filter id="shipGlow">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Engine Exhaust Glow - always active in flight-loop */}
            {phase === "flight-loop" && (
              <motion.path
                d="M180 235 L200 300 L220 235 Z"
                fill="url(#shipGradient)"
                initial={{ opacity: 0, scaleY: 0 }}
                animate={{
                  opacity: [0.5, 0.9, 0.5],
                  scaleY: [1, 1.3, 1],
                  filter: ["blur(4px)", "blur(6px)", "blur(4px)"],
                }}
                transition={{ duration: 0.2, repeat: Infinity }}
                style={{ transformOrigin: "top" }}
              />
            )}

            {/* Main Body */}
            <motion.path
              d={mainPath}
              fill="url(#shipGradient)"
              initial={
                phase === "assemble"
                  ? { pathLength: 0, opacity: 0, scale: 0.8 }
                  : { pathLength: 1, opacity: 1, scale: 1 }
              }
              animate={{ pathLength: 1, opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              filter="url(#shipGlow)"
            />

            {/* Left Eye */}
            <motion.path
              d={eyeLeft}
              fill="hsl(var(--background))"
              initial={phase === "assemble" ? { opacity: 0, x: -20, y: -20 } : { opacity: 1, x: 0, y: 0 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
            />

            {/* Right Eye */}
            <motion.path
              d={eyeRight}
              fill="hsl(var(--background))"
              initial={phase === "assemble" ? { opacity: 0, x: 20, y: -20 } : { opacity: 1, x: 0, y: 0 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 1, delay: 1 }}
            />

            {/* Energy pulses during flight-loop */}
            {phase === "flight-loop" && (
              <motion.circle
                cx="200"
                cy="185"
                r="40"
                fill="none"
                stroke="url(#shipGradient)"
                strokeWidth="2"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 2.5, opacity: [0, 0.3, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }}
              />
            )}
          </svg>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default SpaceshipAnimation;
