import { forwardRef, memo, useId } from 'react';
import { ground, runnerX } from './sparkRun';

function Palm({ x, y, scale }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-5 0Q-9 -56 14 -97Q-1 -58 4 0Z"/>
      {[-73, -36, 2, 47, 93, 137].map(angle => (
        <path key={angle} transform={`translate(13 -94) rotate(${angle})`}
          d="M0 0Q26 -38 61 -8L42 -12L43 -16L37 -13L26 -13L27 -17L22 -12Z"/>
      ))}
    </g>
  );
}

function Bulb() {
  return (
    <g stroke="#242424" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <circle cy="-40" r="49" fill="url(#run-glow)" stroke="none"/>
      <path d="M-14 -66L-19 -74M0 -70V-80M14 -66L19 -74" stroke="#ff9535" strokeWidth="5"/>
      <g className="run-feet" fill="none" stroke="var(--color-text-primary)" strokeWidth="4">
        <path d="M-4 -17L-9 -3H-3"/>
        <path d="M3 -17L8 -3H14"/>
      </g>
      <path d="M-10 -23C-10 -28 -21 -30 -21 -44A21 21 0 1 1 21 -44C21 -30 10 -28 10 -23Z" fill="#ff9535"/>
      <path d="M-13 -49Q-11 -55 -5 -56" fill="none" stroke="#fff0df" strokeWidth="4"/>
      <path d="M0 -46V-41M11 -46V-41"/>
      <rect x="-10" y="-24" width="20" height="11" rx="4" fill="#fff0df"/>
      <path d="M-8 -19H8" strokeWidth="2"/>
    </g>
  );
}

const Track = forwardRef(function Track({ run }, ref) {
  const id = useId();
  return (
    <svg className="run-track" ref={ref} aria-hidden="true" viewBox="0 0 900 260" preserveAspectRatio="none">
      <defs>
        <radialGradient id="run-glow">
          <stop stopColor="#ff9535" stopOpacity=".65"/><stop offset="1" stopColor="#ff9535" stopOpacity="0"/>
        </radialGradient>
        <pattern id={id + 'sky'} width="540" height="260" patternUnits="userSpaceOnUse">
          <g stroke="currentColor" fill="none" opacity=".45" strokeWidth="2" strokeLinecap="round">
            <path d="M47 49h66q-2 -11 -17 -10q-9 -25 -29 0q-15 -4 -20 10ZM420 88h75q-5 -12 -21 -10q-14 -31 -31 0q-17 -5 -23 10Z"/>
            <path d="M221 58q7 -3 11 4q5 -7 12 -4M254 43q6 -3 10 4q5 -7 12 -4"/>
          </g>
          <g fill="#ff9535"><circle cx="166" cy="78" r="2"/><circle cx="517" cy="28" r="3"/><circle cx="323" cy="36" r="2"/></g>
        </pattern>
        <pattern id={id + 'hills'} width="620" height="260" patternUnits="userSpaceOnUse">
          <path fill="#ff9535" fillOpacity=".14" d="M0 159Q55 117 138 141T279 130T440 142T620 159V260H0Z"/>
          <g stroke="#ff9535" strokeOpacity=".35" fill="none">
            {Array.from({ length: 14 }, (_, i) => (
              <path key={i} transform={`translate(0 ${i * 6})`} d="M0 180C94 180 128 123 240 159S402 198 480 180S566 180 620 180"/>
            ))}
          </g>
        </pattern>
        <pattern id={id + 'shore'} width="740" height="260" patternUnits="userSpaceOnUse">
          <g fill="currentColor" opacity=".26">
            <Palm x={207} y={211} scale=".87"/><Palm x={194} y={211} scale="-.54 .54"/>
            <Palm x={689} y={206} scale="-.93 .93"/><Palm x={702} y={206} scale=".64"/>
            <path d="M0 207Q120 218 176 202T311 211T476 204T615 202T740 207V225H0Z"/>
          </g>
        </pattern>
        <pattern id={id + 'road'} width="70" height="38" patternUnits="userSpaceOnUse" y={ground}>
          <path stroke="currentColor" strokeWidth="3" strokeLinecap="round" d="M10 11H36M47 23H57" opacity=".38"/>
        </pattern>
      </defs>
      <circle cx="66%" cy="106" r="58" fill="#ff9535" opacity=".68" className="run-sun"/>
      {['sky','hills','shore','road'].map(layer => (
        <rect key={layer} data-layer={layer} width="2000" y={layer === 'road' ? ground : 0}
          height={layer === 'road' ? 38 : ground} fill={`url(#${id + layer})`}/>
      ))}
      <path d="M0 222H1100" stroke="currentColor" strokeWidth="3"/>
      <ellipse data-shadow="" cx={runnerX} cy={ground} rx="22" ry="4" fill="currentColor" opacity=".35"/>
      <g data-runner="" transform={`translate(${runnerX} ${ground})`}>
        <circle data-shield="" opacity="0" cy="-39" r="45" fill="#ff9535" fillOpacity=".18" stroke="#ff9535" strokeWidth="4"/>
        <Bulb/>
      </g>
      <text data-feedback="" x={runnerX} y="30" textAnchor="middle" fontSize="23" fontWeight="800" fill="currentColor" stroke="var(--color-bg-primary)" strokeWidth="4" paintOrder="stroke"/>
      {run.plugs.map((item, i) => (
        <g key={i} data-plug="" transform={`translate(${item.x} ${ground})`}>
          <g data-spark="" transform="translate(0 -142)">
            <circle r="27" fill="url(#run-glow)"/>
            <path d="M0 -19Q3 -3 16 0Q3 3 0 19Q-3 3 -16 0Q-3 -3 0 -19Z" fill="#ff9535" stroke="currentColor" strokeWidth="2"/>
          </g>
          <g data-battery="" opacity={item.battery ? 1 : 0}>
            <rect x="-10" y="-60" width="20" height="9" rx="3" fill="currentColor"/>
            <rect x="-21" y="-53" width="42" height="52" rx="7" fill="currentColor"/>
            <path d="M4 -47L-12 -24H-2L-6 -7L12 -32H2Z" fill="#ff9535"/>
          </g>
          <g data-body="" opacity={item.battery ? 0 : 1} transform={`scale(1 ${item.height / 44})`}>
            <path d="M-8 -27V-41M8 -27V-41M0 -8V-1" stroke="currentColor" strokeWidth="6" strokeLinecap="round"/>
            <path d="M-16 -28H16V-21Q16 -7 0 -7T-16 -21Z" fill="currentColor"/>
            <path d="M-10 -21H10" stroke="#ff9535" strokeWidth="4"/>
          </g>
        </g>
      ))}
    </svg>
  );
});

export default memo(Track);
