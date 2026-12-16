import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, LayoutGrid, Maximize2, Monitor, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects } from '../projects';
import './Portfolio.css';

const services = [...new Set(projects.map(project => project.service))];
const number = value => String(value).padStart(2, '0');

function Laptop({ project, open, step }) {
  const touch = useRef(null);
  const swiped = useRef(false);

  function tilt(event) {
    if (event.pointerType !== 'mouse') return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--yaw', ((event.clientX - rect.left) / rect.width - .5) * 16 + 'deg');
    el.style.setProperty('--pitch', (.5 - (event.clientY - rect.top) / rect.height) * 12 + 'deg');
  }

  function swipe(event) {
    const start = touch.current;
    touch.current = null;
    if (!start || !step) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(end.clientY - start.clientY) * 1.5) {
      swiped.current = true;
      step(dx < 0 ? 1 : -1);
    }
  }

  return (
    <button className="work-stage" aria-label={'Enlarge ' + project.name + ' project'} aria-haspopup="dialog"
      onPointerMove={tilt} onPointerDown={() => { swiped.current = false; }}
      onTouchStart={event => { touch.current = event.touches.length === 1 ? event.touches[0] : null; }}
      onTouchEnd={swipe} onClick={event => { if (!event.detail || !swiped.current) open(); }}>
      <svg className="work-orbits" viewBox="0 0 700 470" aria-hidden="true">
        <g transform="rotate(-23 350 235)">
          {Array.from({ length: 13 }, (_, i) => (
            <ellipse key={i} cx="350" cy="235" rx={284+i*9} ry={154+i*6} opacity={.6-i*.035}/>
          ))}
          <circle cx="21" cy="235" r="6"/><circle cx="706" cy="235" r="8"/>
        </g>
      </svg>
      <span className="work-machine" aria-hidden="true">
        <span className="work-lid"><img key={project.id} src={project.image} alt="" draggable="false"/></span>
        <span className="work-base"/>
      </span>
      <Maximize2 className="work-expand" size={18} aria-hidden="true"/>
    </button>
  );
}

function Project({ project, step, index, count }) {
  const dialog = useRef(null);
  const open = () => dialog.current.showModal();
  const { id, name, image, screenshotAlt, service, summary, detail, features, url } = project;
  return (
    <article className="work-item">
      <Laptop project={project} open={open} step={step}/>
      <div className="work-info">
        <div key={id} className="work-description" aria-live="polite">
          <p className="work-meta">{service}</p>
          <h2>{name}</h2>
          <p>{summary}</p>
        </div>
        <button className="work-show" onClick={open} aria-haspopup="dialog">View project <ArrowUpRight size={19}/></button>
        {step && <div className="work-pager">
          <button aria-label="Previous project" onClick={() => step(-1)}><ArrowLeft size={20}/></button>
          <span>{number(index+1)} / {number(count)}</span>
          <button aria-label="Next project" onClick={() => step(1)}><ArrowRight size={20}/></button>
        </div>}
      </div>
      <dialog className="work-detail" ref={dialog} aria-labelledby={id + '-title'}
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <div>
          <img src={image} alt={screenshotAlt} loading="lazy"/>
          <div className="work-copy">
            <button className="work-close" aria-label="Close project" onClick={() => dialog.current.close()}><X /></button>
            <p className="eyebrow">{service}</p>
            <h2 id={id + '-title'}>{name}</h2>
            <p>{detail}</p>
            <ul>{features.map(feature => <li key={feature}>{feature}</li>)}</ul>
            {url && <a className="inline-action" href={url} target="_blank" rel="noopener noreferrer">Visit website <ArrowUpRight size={18}/></a>}
          </div>
        </div>
      </dialog>
    </article>
  );
}

export default function Portfolio() {
  const [filter, setFilter] = useState('All');
  const [grid, setGrid] = useState(false);
  const [index, setIndex] = useState(0);
  const visible = projects.filter(project => filter === 'All' || project.service === filter);
  const step = !grid && visible.length > 1
    ? delta => setIndex(current => (current + delta + visible.length) % visible.length)
    : null;

  function navigate(event) {
    if (!step || event.target.closest('dialog') || event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === 'ArrowLeft') step(-1);
    if (event.key === 'ArrowRight') step(1);
  }

  return (
    <section id="selected-work" className="page-width portfolio archive" aria-labelledby="work-title" onKeyDown={navigate}>
      <div className="work-top">
        <h1 id="work-title" className="print-heading">Our <em>work.</em></h1>
        <div className="work-switch" role="group" aria-label="Project view">
          <button aria-pressed={!grid} onClick={() => setGrid(false)}><Monitor size={17}/> Showcase</button>
          <button aria-pressed={grid} onClick={() => setGrid(true)}><LayoutGrid size={16}/> Grid</button>
        </div>
      </div>
      {services.length > 1 && <div className="work-filters" role="group" aria-label="Filter by service">
        {['All', ...services].map(label => (
          <button key={label} aria-pressed={filter === label} onClick={() => { setFilter(label); setIndex(0); }}>{label}</button>
        ))}
      </div>}
      {grid ? <div className="work-grid">
        {visible.map(project => <Project key={project.id} project={project}/>)}
      </div> : <Project project={visible[index]} step={step} index={index} count={visible.length}/>}
      <Link className="inline-action" to="/#contact">Start a project <ArrowUpRight size={18}/></Link>
    </section>
  );
}
