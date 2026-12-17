import { useEffect, useRef } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

// Latitudes on a rotating, undulating sphere. Only redraw during scroll or a ripple.
function draw(ctx, progress, pulse, color, light, segments) {
  ctx.clearRect(0, 0, 680, 600);
  ctx.save();
  ctx.translate(340, 252);
  const phase = progress * Math.PI * 2;
  const swell = Math.sin(pulse * Math.PI);
  ctx.rotate(0.27 * Math.sin(phase));
  for (let i = 1; i < 55; i++) {
    const lat = Math.PI * i / 55;
    const y = Math.cos(lat);
    const r = Math.sin(lat);
    const highlight = i % 9 < (light ? 3 : 5);
    const ripple = swell * Math.sin(lat * 9 - pulse * 14);
    ctx.strokeStyle = highlight ? '#ff9535' : 'rgba(' + color + ',' + (0.54 + 0.44 * Math.cos(lat * 4 + phase)) + ')';
    ctx.lineWidth = highlight ? 3.6 : 1.9;
    ctx.beginPath();
    for (let j = 0; j <= segments; j++) {
      const a = j * 2 * Math.PI / segments;
      const wave = Math.sin(3 * a + lat * 4 + phase * 1.8);
      const radius = r * (202 + 26 * wave + ripple * 22);
      ctx.lineTo(radius * Math.cos(a), 192 * y + radius * Math.sin(a) * 0.22 + 18 * r * wave + ripple * 12);
    }
    ctx.stroke();
  }
  ctx.restore();
  for (let i = 0; i < 6; i++) {
    const size = (i + pulse) / 6;
    ctx.beginPath();
    ctx.ellipse(340, 505, 308 * size, 57 * size, 0, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(' + color + ',' + Math.sin(size * Math.PI) * 0.63 + ')';
    ctx.stroke();
  }
}

export default function Tide({ progress }) {
  const canvas = useRef(null);
  const visible = useInView(canvas, { margin: '120px 0px' });
  const play = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!visible) return;
    const ctx = canvas.current.getContext('2d');
    let frame;
    let pulse = 0;
    const readColor = () => getComputedStyle(canvas.current).getPropertyValue('--tide-color');
    let color = readColor();
    const segments = canvas.current.clientWidth <= 300 ? 64 : 120;
    const paint = () => draw(ctx, reduced ? 0.4 : progress.get(), pulse, color, document.documentElement.classList.contains('light'), segments);
    const observer = new MutationObserver(() => {
      const next = readColor();
      if (color === next) return;
      color = next;
      paint();
    });
    observer.observe(document.documentElement, { attributeFilter: ['class'] });
    paint();
    if (reduced) return () => observer.disconnect();
    let start;
    const animate = time => {
      pulse = Math.max(0, Math.min(1, (time - start) / 1250));
      paint();
      if (pulse < 1) frame = requestAnimationFrame(animate);
    };
    play.current = () => {
      cancelAnimationFrame(frame);
      start = performance.now();
      frame = requestAnimationFrame(animate);
    };
    const stop = progress.on('change', paint);
    return () => {
      observer.disconnect();
      stop();
      cancelAnimationFrame(frame);
      play.current = null;
    };
  }, [progress, reduced, visible]);

  return (
    <button className="tide" disabled={reduced} aria-label="Send a ripple through the sphere" onClick={() => play.current?.()}>
      <canvas ref={canvas} width="680" height="600" aria-hidden="true" />
      {!reduced && <span>Tap to ripple</span>}
    </button>
  );
}
