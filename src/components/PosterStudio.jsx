import { useEffect, useRef, useState } from 'react';
import { motion as Motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Download, Shuffle } from 'lucide-react';

const styles = ['Orbit', 'Fold', 'Pulse', 'Tide'];
const amber = '#ff9535';
const ink = '#050505';
const paper = '#f5f5f5';

function drawPoster(canvas, title, style, amount) {
  const ctx = canvas.getContext('2d');
  const inverted = style === 1;
  ctx.fillStyle = inverted ? amber : ink;
  ctx.fillRect(0, 0, 1080, 1350);
  ctx.save();
  ctx.translate(540, 558);
  const t = amount / 100;
  ctx.strokeStyle = inverted ? ink : amber;
  ctx.lineWidth = 3;
  if (style === 0) {
    for (let i = 0; i < 56; i++) {
      ctx.rotate((0.35 + t * 1.8) * Math.PI / 56);
      ctx.beginPath();
      ctx.ellipse(88, 0, 367, 75 + 112 * t, 0, 0, 2 * Math.PI);
      ctx.stroke();
    }
  } else if (inverted) {
    for (let i = 0; i < 38; i++) {
      ctx.rotate((t - 0.3) * 0.22);
      ctx.scale(0.953, 0.953);
      ctx.lineWidth = 13;
      ctx.strokeRect(-325, -325, 650, 650);
    }
  } else if (style === 3) {
    for (let ring = 1; ring <= 54; ring++) {
      const r = 8.1 * ring;
      ctx.beginPath();
      for (let j = 0; j <= 240; j++) {
        const theta = j * Math.PI / 120;
        const wave = Math.sin(5 * theta + ring * 0.16 + 5 * t) + Math.cos(3 * theta - ring * 0.08);
        const radius = r * (1 + wave * (0.035 + t * 0.08));
        ctx.lineTo(radius * Math.cos(theta), radius * Math.sin(theta) * 0.86);
      }
      ctx.closePath();
      ctx.strokeStyle = ring % 12 === 0 ? paper : amber;
      ctx.lineWidth = 1.5 + 2.6 * (1 + Math.cos(ring * 0.4 + t * 5)) / 2;
      ctx.stroke();
    }
  } else {
    for (let i = -34; i <= 34; i++) {
      ctx.beginPath();
      for (let x = -480; x <= 480; x += 4) {
        const y = i * 7 + Math.cos(x * 0.012 + i * 0.14) * (90 + 240 * t) * Math.exp(-x*x/80000);
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle = i % 6 ? amber : paper;
      ctx.stroke();
    }
  }
  ctx.restore();
  ctx.fillStyle = inverted ? ink : paper;
  ctx.textAlign = 'left';
  ctx.font = 'bold 25px monospace';
  ctx.fillText('KNAQK   /   LIGHT STUDIES', 54, 71);
  ctx.textAlign = 'right';
  ctx.fillText('0' + (style + 1) + '   ' + styles[style].toUpperCase(), 1026, 71);
  ctx.textAlign = 'center';
  const word = title.trim().toUpperCase() || 'KNAQK';
  ctx.font = '900 250px Arial, sans-serif';
  const width = ctx.measureText(word).width;
  ctx.save();
  ctx.translate(540, 1230);
  ctx.scale(Math.min(1.3, 980 / Math.max(1, width)), 1);
  ctx.fillText(word, 0, 0);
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
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'end start'] });
  const rise = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const tilt = useTransform(scrollYProgress, [0, 1], [-3, 3]);
  const canvas = useRef(null);
  const preview = useRef(null);
  const [image, setImage] = useState('');
  const [title, setTitle] = useState('KNAQK');
  const [style, setStyle] = useState(0);
  const [amount, setAmount] = useState(62);

  useEffect(() => {
    drawPoster(canvas.current, title, style, amount);
  }, [title, style, amount]);

  useEffect(() => {
    if (image) return () => URL.revokeObjectURL(image);
  }, [image]);

  function savePoster() {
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
          <p>Put your name in lights. Pick a shape and move the slider to make your own print.</p>
        </div>
        <Motion.div className="studio-art" style={reduced ? undefined : { y: rise, rotate: tilt }}>
          <canvas ref={canvas} width="1080" height="1350" aria-label={styles[style] + ' poster for ' + (title.trim() || 'KNAQK')} role="img" />
        </Motion.div>
        <div className="studio-controls">
          <label htmlFor="poster-title">Your text</label>
          <input id="poster-title" value={title} placeholder="KNAQK" maxLength={16} onChange={e => setTitle(e.target.value)} />
          <div className="styles" role="group" aria-label="Poster shape">
            {styles.map((name, i) => <button key={name} aria-pressed={style === i} onClick={() => setStyle(i)}>{name}</button>)}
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
