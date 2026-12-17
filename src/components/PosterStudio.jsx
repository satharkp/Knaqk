import { useEffect, useRef, useState } from 'react';
import { motion as Motion, useInView, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Check, Download, MoveHorizontal, Shuffle } from 'lucide-react';

import { drawPattern, styles } from './posterPatterns';

const fonts = {
  Bold: '900 250px Arial, sans-serif',
  Serif: 'italic bold 250px Georgia, serif',
  Mono: 'bold 250px monospace',
};

function PatternTile({ name, selected, onSelect, ready }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ready) return;
    const ctx = ref.current.getContext('2d');
    ctx.setTransform(.12, 0, 0, .12, 64, 64);
    ctx.clearRect(-540, -540, 1080, 1080);
    const line = selected ? '#202020' : '#ff9535';
    drawPattern(ctx, name, .62, { line, accent: line });
  }, [name, selected, ready]);

  return (
    <button aria-pressed={selected} onClick={onSelect}>
      <canvas ref={ref} width="128" height="128" aria-hidden="true"/>
      {name}
    </button>
  );
}

const amber = '#ff9535';
const ink = '#050505';
const paper = '#f5f5f5';

const palettes = [
  { name: 'Midnight', background: ink, line: amber, type: paper, accent: paper },
  { name: 'Tangerine', background: amber, line: ink, type: ink, accent: paper },
  { name: 'Cream', background: '#fff0df', line: amber, type: ink, accent: ink },
];

function drawPoster(canvas, title, style, amount, palette, font) {
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = palette.background;
  ctx.fillRect(0, 0, 1080, 1350);
  ctx.save();
  ctx.translate(540, 558);
  const t = amount / 100;
  drawPattern(ctx, styles[style], t, palette);
  ctx.restore();
  ctx.fillStyle = palette.type;
  ctx.textAlign = 'left';
  ctx.font = 'bold 25px monospace';
  ctx.fillText('KNAQK   /   LIGHT STUDIES', 54, 71);
  ctx.textAlign = 'right';
  ctx.fillText('0' + (style + 1) + '   ' + styles[style].toUpperCase(), 1026, 71);
  ctx.textAlign = 'center';
  const word = title.trim().toUpperCase() || 'KNAQK';
  ctx.font = fonts[font];
  const metrics = ctx.measureText(word);
  const width = metrics.actualBoundingBoxLeft + metrics.actualBoundingBoxRight;
  ctx.save();
  ctx.translate(540, 1230);
  ctx.scale(Math.min(1.3, 980 / Math.max(1, width)), 1);
  ctx.fillText(word, (metrics.actualBoundingBoxLeft - metrics.actualBoundingBoxRight) / 2, 0);
  ctx.restore();
  ctx.fillRect(54, 1272, 972, 3);
  ctx.textAlign = 'left';
  ctx.font = 'bold 20px monospace';
  ctx.fillText('KERALA, INDIA', 54, 1315);
  ctx.textAlign = 'right';
  ctx.fillText('FORM   /   ' + String(amount).padStart(3, '0'), 1026, 1315);
}

export default function PosterStudio() {
  const section = useRef(null);
  const ready = useInView(section, { margin: '400px 0px', once: true });
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'end start'] });
  const rise = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const tilt = useTransform(scrollYProgress, [0, 1], [-3, 3]);
  const canvas = useRef(null);
  const preview = useRef(null);
  const [image, setImage] = useState('');
  const [title, setTitle] = useState('KNAQK');
  const [font, setFont] = useState('Bold');
  const [style, setStyle] = useState(0);
  const [amount, setAmount] = useState(62);

  const [colours, setColours] = useState(palettes[0]);
  const drag = useRef(null);

  useEffect(() => {
    if (!ready) return;
    const frame = requestAnimationFrame(() => drawPoster(canvas.current, title, style, amount, colours, font));
    return () => cancelAnimationFrame(frame);
  }, [ready, title, style, amount, colours, font]);

  function startDrag(event) {
    if (!event.isPrimary || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { x: event.clientX, y: event.clientY, amount, width: event.currentTarget.clientWidth };
  }

  function shapePoster(event) {
    const start = drag.current;
    if (!start || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const dx = event.clientX - start.x;
    if (Math.abs(dx) < Math.abs(event.clientY - start.y)) return;
    const next = Math.round(start.amount + dx / start.width * 100);
    setAmount(Math.min(100, Math.max(0, next)));
  }

  useEffect(() => {
    if (image) return () => URL.revokeObjectURL(image);
  }, [image]);

  function savePoster() {
    drawPoster(canvas.current, title, style, amount, colours, font);
    canvas.current.toBlob(blob => {
      if (!blob || !preview.current) return;
      setImage(URL.createObjectURL(blob));
      preview.current.showModal();
    }, 'image/png');
  }

  return (
    <section ref={section} id="work" className="studio">
      <div className="studio-inner">
        <div className="studio-copy">
          <p className="eyebrow">02 / Poster studio</p>
          <h2>Make it<br/><em>yours.</em></h2>
          <p>Pick a pattern, set your type and drag across the poster to change its shape.</p>
        </div>
        <Motion.div className="studio-art" style={reduced ? undefined : { y: rise, rotate: tilt }}>
          <canvas
            ref={canvas} width="1080" height="1350" role="img"
            aria-label={styles[style] + ' poster in ' + colours.name + ' for ' + (title.trim() || 'KNAQK')}
            onPointerDown={startDrag} onPointerMove={shapePoster}
            onLostPointerCapture={() => { drag.current = null; }}
          />
          <span className="drag-hint" aria-hidden="true"><MoveHorizontal size={18}/> Drag</span>
        </Motion.div>
        <div className="studio-controls">
          <div className="poster-type">
            <label htmlFor="poster-title">Your text</label>
            <div role="group" aria-label="Lettering">
              {Object.keys(fonts).map(name => (
                <button key={name} aria-pressed={font === name} onClick={() => setFont(name)}>{name}</button>
              ))}
            </div>
          </div>
          <input id="poster-title" value={title} placeholder="KNAQK" maxLength={16} onChange={e => setTitle(e.target.value)} />
          <div className="styles" role="group" aria-label="Poster shape">
            {styles.map((name, i) => <PatternTile ready={ready} key={name} name={name} selected={style === i} onSelect={() => setStyle(i)}/>)}
          </div>
          <div className="paper-options" role="group" aria-label="Poster colour">
            <span>Paper · {colours.name}</span>
            {palettes.map(option => (
              <button type="button" key={option.name} aria-label={option.name}
                aria-pressed={colours === option} title={option.name}
                style={{ '--paper': option.background, '--type': option.type }}
                onClick={() => setColours(option)}>
                {colours === option && <Check size={16} aria-hidden="true"/>}
              </button>
            ))}
          </div>
          <label htmlFor="poster-form">Form <span>{amount}</span></label>
          <input type="range" id="poster-form" min="0" max="100" value={amount} onChange={e => setAmount(Number(e.target.value))} />
          <div className="studio-actions">
            <button onClick={savePoster}><Download size={18}/> Save PNG</button>
            <button onClick={() => {
              setStyle((style + 1 + Math.floor(Math.random() * (styles.length - 1))) % styles.length);
              setAmount(Math.floor(Math.random() * 101));
            }}><Shuffle size={17}/> Remix</button>
          </div>
        </div>
      </div>
      <dialog data-lenis-prevent="" className="print-preview" ref={preview} aria-label="Save your poster" onClose={() => setImage('')}>
        {image && <img src={image} alt="Your finished poster" />}
        <p>1080 × 1350 PNG · You can also hold or right-click the image to save it.</p>
        <div>
          <a href={image} download={'KNAQK-' + styles[style] + '.png'}>Download PNG</a>
          <button onClick={() => preview.current.close()}>Close</button>
        </div>
      </dialog>
    </section>
  );
}
