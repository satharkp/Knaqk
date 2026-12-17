import { motion as Motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import GlowingQ from './GlowingQ';

const rays = Array.from({ length: 14 }, (_, i) => i * 360 / 14);

function SparkBurst() {
  return (
    <span aria-hidden="true" className="absolute inset-0 pointer-events-none">
      {rays.map((angle, i) => (
        <span key={angle} className="absolute inset-0" style={{ rotate: `${angle}deg` }}>
          <Motion.span
            className="absolute left-1/2 top-[12%] w-0.5 h-[9%] rounded-full bg-[var(--color-brand-orange)]"
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: [0, 1, 0], y: i % 2 ? '-250%' : '-420%', scaleY: [0.4, 1, 0.1] }}
            transition={{ duration: 0.58, ease: 'easeOut' }}
          />
        </span>
      ))}
    </span>
  );
}

// Keep the original bulb mounted so only the sparks replay on each press.
const OpeningSequence = ({ active, play, onSpark, ideaIndex, bulbRef }) => {
  const reduced = useReducedMotion();
  return (
    <Motion.div
      className="absolute z-10"
      initial={play ? { top: '50%', y: '-50%', scale: 1.22, opacity: 0 } : false}
      animate={{ top: '0%', y: '0%', scale: 1, opacity: 1 }}
      transition={{
        default: { delay: 0.88, duration: 0.94, ease: [0.65, 0, 0.18, 1] },
        opacity: { duration: 0.32, ease: 'easeOut' },
      }}
    >
      {play && (
        <Motion.div
          className="absolute inset-0 rounded-full bg-[var(--color-brand-orange)] blur-3xl pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.48, 0], scale: [0.65, 1.2, 1.45] }}
          transition={{ delay: 0.36, duration: 1.44, times: [0, 0.4, 1], ease: 'easeInOut' }}
        />
      )}
      <Motion.button
        ref={bulbRef}
        type="button"
        aria-controls="hero-idea"
        onClick={onSpark}
        whileHover={reduced ? undefined : { scale: 1.055, rotate: -4 }}
        whileTap={reduced ? undefined : { scale: 0.92, rotate: 3 }}
        transition={{ type: 'spring', stiffness: 360, damping: 18 }}
        className="group relative flex justify-center rounded-full cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-amber-500"
      >
        <span aria-hidden="true" className="pointer-events-none">
          <GlowingQ active={active} className="size-[var(--bulb-size)]" intro={play} />
        </span>
        {!reduced && ideaIndex >= 0 && <SparkBurst key={ideaIndex} />}
        <Motion.span
          initial={play ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ delay: play ? 1.8 : 0 }}
          className="absolute top-full flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-[var(--color-text-primary)] group-hover:underline underline-offset-4"
        >
          <Sparkles size={14} className="text-[var(--color-accent-ink)]" />
          {ideaIndex < 0 ? 'Spark an idea' : 'Another idea'}
        </Motion.span>
      </Motion.button>
    </Motion.div>
  );
};

export default OpeningSequence;
