import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowUp, Home, Pause, Play, RotateCcw, Trophy, Zap } from 'lucide-react';
import Track from './Track';
import { advance, chargeWord, ground, jump, newRun, runnerX, score } from './sparkRun';
import './NotFound.css';

const bestKey = 'knaqk-spark-run-best';
const labels = { ready: 'Start run', playing: 'Jump', paused: 'Resume', over: 'Play again' };
const icons = { ready: Play, playing: ArrowUp, paused: Play, over: RotateCcw };

function readBest() {
  try { return Number(localStorage.getItem(bestKey)) || 0; }
  catch { return 0; }
}

// Bind once per run so the frame loop only updates the moving SVG parts.
function renderer(svg) {
  const runner = svg.querySelector('[data-runner]');
  const shield = svg.querySelector('[data-shield]');
  const feedback = svg.querySelector('[data-feedback]');
  const shadow = svg.querySelector('[data-shadow]');
  const layers = [...svg.querySelectorAll('[data-layer]')];
  const plugs = [...svg.querySelectorAll('[data-plug]')];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rates = reduced ? [0, 0, 0, 1] : [.06, .18, .38, 1];
  const periods = [540, 620, 740, 70];
  return run => {
    runner.setAttribute('transform', `translate(${runnerX} ${ground - run.height}) rotate(${run.speedY / 40})`);
    shield.setAttribute('opacity', run.charge === chargeWord.length ? 1 : 0);
    if (feedback.textContent !== run.feedback) feedback.textContent = run.feedback;
    feedback.setAttribute('opacity', Math.min(1, run.remaining * 6));
    shadow.setAttribute('rx', 22 - run.height * .13);
    layers.forEach((layer, i) => layer.setAttribute('transform', `translate(${-(run.distance * rates[i] % periods[i])} 0)`));
    plugs.forEach((node, i) => {
      const plug = run.plugs[i];
      node.setAttribute('opacity', plug.broken ? 0 : 1);
      node.querySelector('[data-battery]').setAttribute('opacity', plug.battery ? 1 : 0);
      node.querySelector('[data-body]').setAttribute('opacity', plug.battery ? 0 : 1);
      node.setAttribute('transform', `translate(${plug.x} ${ground})`);
      node.querySelector('[data-spark]').setAttribute('opacity', plug.collected ? 0 : 1);
      node.querySelector('[data-body]').setAttribute('transform', `scale(1 ${plug.height / 44})`);
    });
  };
}

export default function NotFound() {
  const navigate = useNavigate();
  const track = useRef(null);
  const [run, setRun] = useState(newRun);
  const [mode, setMode] = useState('ready');
  const [best, setBest] = useState(readBest);
  const [points, setPoints] = useState(0);
  const [charge, setCharge] = useState(0);
  const Icon = icons[mode];

  const action = useCallback(() => {
    if (mode === 'playing') return jump(run);
    if (mode === 'over') {
      setRun(newRun());
      setPoints(0);
      setCharge(0);
    }
    setMode('playing');
  }, [mode, run]);

  useEffect(() => {
    const svg = track.current;
    const resize = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      const units = Math.max(470, Math.min(1000, width * 1.18));
      svg.setAttribute('viewBox', `0 0 ${units} 260`);
      svg.style.height = width * 260 / units + 'px';
    });
    resize.observe(svg);
    return () => resize.disconnect();
  }, []);

  useEffect(() => {
    if (mode !== 'playing') return;
    const paint = renderer(track.current);
    let frame;
    let previous = performance.now();
    function tick(time) {
      const dt = Math.max(0, Math.min(.04, (time - previous) / 1000));
      previous = time;
      advance(run, dt);
      paint(run);
      const total = score(run);
      setPoints(total);
      setCharge(run.charge);
      if (run.over) {
        const high = Math.max(best, total);
        setBest(high);
        try { localStorage.setItem(bestKey, String(high)); } catch { /* Session score only. */ }
        setMode('over');
      } else {
        frame = requestAnimationFrame(tick);
      }
    }
    frame = requestAnimationFrame(tick);
    const pause = () => setMode('paused');
    const visibility = () => { if (document.hidden) pause(); };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) pause();
    });
    observer.observe(track.current);
    window.addEventListener('blur', pause);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('blur', pause);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, [mode, run, best]);

  useEffect(() => {
    function keydown(event) {
      if (event.altKey || event.metaKey || event.ctrlKey || event.target.closest('nav,footer,a')) return;
      if (event.code === 'Escape' && mode === 'playing') setMode('paused');
      if (!['Space','ArrowUp'].includes(event.code)) return;
      if (event.target.closest('button') && event.code === 'Space') return;
      if (track.current.closest('[inert]') || track.current.getBoundingClientRect().bottom < 0) return;
      event.preventDefault();
      if (!event.repeat) action();
    }
    window.addEventListener('keydown', keydown);
    return () => window.removeEventListener('keydown', keydown);
  }, [action, mode]);

  return (
    <section className="lost-page">
      <h1><strong>404</strong> Page not found</h1>
      <div className="arcade" data-mode={mode}>
        <header>
          <h2><Zap size={23} fill="var(--color-brand-orange)" /> Spark Run</h2>
          <div className="run-score">
            <span aria-label={'Score ' + points}>{String(points).padStart(4, '0')}</span>
            <span title="Best score" aria-label={'Best score ' + best}><Trophy size={16}/>{String(best).padStart(4, '0')}</span>
          </div>
        </header>
        <button className="playfield" onClick={action} aria-label={labels[mode]} aria-describedby="run-tips">
          <Track ref={track} run={run}/>
          {['paused','over'].includes(mode) && (
            <span className="run-result" role="status">
              {mode === 'paused' ? 'Paused' : 'Lights out!'}
              <small>{points} points · {run.sparks} {run.sparks === 1 ? 'spark' : 'sparks'}</small>
            </span>
          )}
        </button>
        <div className="run-controls">
          <div className="run-info">
            <p id="run-tips">Tap or press <kbd>Space</kbd> to jump over plugs and batteries.</p>
            <div className="run-charge">
              <span aria-hidden="true">{[...chargeWord].map((letter, i) => (
                <b key={i} className={i < charge ? 'lit' : ''}>{letter}</b>
              ))}</span>
              <span role="status">
                {charge === chargeWord.length ? 'Shield on · 2× spark points' :
                  charge ? `${charge}/5 sparks · Charge your shield` : '5 sparks in a row earn a shield'}
              </span>
            </div>
          </div>
          <div>
            {mode === 'playing' && <button className="run-pause" aria-label="Pause" onClick={() => setMode('paused')}><Pause size={18}/></button>}
            <button className="studio-cta" onClick={action}><Icon size={17}/>{labels[mode]}</button>
          </div>
        </div>
      </div>
      <div className="lost-links">
        <Link to="/"><Home size={18}/>Return home</Link>
        <button onClick={() => navigate(-1)}><ArrowLeft size={18}/>Go back</button>
      </div>
    </section>
  );
}
