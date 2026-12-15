import { useId } from 'react';
import { motion as Motion, useTransform, useReducedMotion } from 'framer-motion';

const strands = Array.from({ length: 42 }, (_, i) => i / 41);

export default function LightField({ x, y, phase, progress }) {
  const id = useId();
  const driftX = useTransform(x, value => value * 0.022);
  const reduced = useReducedMotion();
  const driftY = useTransform([y, progress], ([pointer, scroll]) => pointer * 0.045 + scroll * 156);
  const rotate = useTransform(progress, [0, 1], [0, -8]);
  return (
    <Motion.div aria-hidden="true" className="light-field" style={reduced ? undefined : { x: driftX, y: driftY, rotate }}>
      <svg viewBox="0 0 1440 900" preserveAspectRatio="none">
        <defs>
          <linearGradient id={id}>
            <stop stopColor="var(--wave-stroke)" />
            <stop offset=".42" stopColor="var(--wave-stroke)" stopOpacity=".84" />
            <stop offset="1" stopColor="var(--wave-stroke)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[false, true].map(right => (
          <g key={String(right)} transform={right ? 'translate(1440 925) scale(-1 -1)' : undefined}>
            <g className="wave" fill="none" stroke={'url(#' + id + ')'}>
              {strands.map((t, i) => (
                <path key={i} strokeWidth={i % 9 === 0 ? 1.7 : 0.95}
                  opacity={0.27 + 0.67 * t}
                  d={`M-45 ${115 + 620*t} C${100 + t*245} ${720 - t*490} ${200 + t*95} ${30 + 630*t} 570 ${430 + phase*44}`}
                />
              ))}
            </g>
          </g>
        ))}
      </svg>
    </Motion.div>
  );
}
