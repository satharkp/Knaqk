import { motion as Motion, useReducedMotion } from 'framer-motion';

const GlowingQ = ({ className, intro = false, active = true }) => {
  const reduced = useReducedMotion() || !active;
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* The Glow Effect Background */}
      <Motion.div
        className="absolute -inset-[65%] rounded-full bg-[radial-gradient(closest-side,#ff9535,transparent)]"
        initial={reduced ? false : { opacity: 0 }}
        animate={reduced ? { opacity: 0.2 } : {
          opacity: [0.15, 0.25, 0.15],
          scale: [0.95, 1.05, 0.95]
        }}
        transition={{
          duration: 6,
          repeat: reduced ? 0 : Infinity,
          ease: "easeInOut"
        }}
      />

      {/* The Bulb SVG */}
      <svg
        width="200"
        height="200"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 bulb-glass"
      >
        <defs>
          <radialGradient id="bulb-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#ff9535" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#ff9535" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="glass-shine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="white" stopOpacity="0.4" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Glass Body Fill with Volume */}
        <path
          d="M50 15 C 30 15, 15 30, 15 50 C 15 65, 25 78, 38 83 L 38 92 L 62 92 L 62 83 C 75 78, 85 65, 85 50 C 85 30, 70 15, 50 15 Z"
          fill="url(#bulb-glow)"
          stroke="none"
        />

        {/* The Glass Bulb Outline - Premium Stroke */}
        <Motion.path
          d="M50 15 C 30 15, 15 30, 15 50 C 15 65, 25 78, 38 83 L 38 92 L 62 92 L 62 83 C 75 78, 85 65, 85 50 C 85 30, 70 15, 50 15 Z"
          stroke="var(--bulb-stroke)"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeOpacity="0.9"
          fill="transparent"
          initial={reduced ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: intro ? 0.75 : 2.4, ease: "easeInOut" }}
          shapeRendering="geometricPrecision"
        />

        {/* Glass Reflection/Highlight for 3D effect */}
        <Motion.path
          d="M30 30 Q 40 20 60 25"
          stroke="url(#glass-shine)"
          strokeWidth="3"
          strokeLinecap="round"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: intro ? 0.45 : 1, duration: 1 }}
          vectorEffect="non-scaling-stroke"
          shapeRendering="geometricPrecision"
        />

        <Motion.path
          d="M45 22 C 38 35, 38 55, 45 72"
          stroke="white"
          strokeWidth="1.5"
          strokeOpacity="0.15"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ delay: intro ? 0.55 : 1.2, duration: 1.5 }}
        />

        {/* Base Details (Threads) */}
        <line x1="40" y1="86" x2="60" y2="86" stroke="var(--bulb-stroke)" strokeWidth="2" opacity="0.5" />
        <line x1="42" y1="89" x2="58" y2="89" stroke="var(--bulb-stroke)" strokeWidth="2" opacity="0.5" />

        {/* The Filament - Detailed Coil Look */}
        {/* Core Hot Wire */}
        <Motion.path
          d="M34 52 Q 50 70 66 52"
          stroke="var(--filament)"
          strokeWidth="1.4"
          strokeLinecap="round"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: reduced ? 0.8 : [0.6, 0.9, 0.6] }}
          transition={{ duration: 1.8, repeat: reduced ? 0 : Infinity, ease: "easeInOut" }}
        />
        {/* Outer Glow Wire */}
        <Motion.path
          d="M34 52 Q 50 70 66 52"
          stroke="#ff9535"
          strokeWidth="3"
          strokeLinecap="round"
          style={{ filter: "blur(3px)" }}
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: reduced ? 0.45 : [0.3, 0.6, 0.3] }}
          transition={{ duration: 2.8, repeat: reduced ? 0 : Infinity, ease: "easeInOut" }}
        />
      </svg>
    </div>
  );
};

export default GlowingQ;
