import { ArrowLeft, ArrowUpRight, Sparkle } from 'lucide-react';
import { Link } from 'react-router-dom';
import StudioMark from './StudioMark';

export default function StudioPage({ title, about = false, intro, sections, focus, points, next }) {
  return (
    <article className="studio-page">
      <Link className="studio-back" to={about ? '/' : '/#services'}>
        <ArrowLeft size={17}/> {about ? 'Home' : 'All services'}
      </Link>
      <header className="studio-lead">
        <h1 className={title === 'Web Development' ? 'long-title' : undefined}>
          {about && <>About<br/></>}{title}<span>.</span>
        </h1>
        <StudioMark service={about ? null : title} />
        <p>{intro}</p>
      </header>
      {sections.map(([heading, body], index) => (
        <section className="studio-row" key={heading}>
          <h2><small>0{index + 1}</small>{heading}</h2>
          <p>{body}</p>
        </section>
      ))}
      <section className="studio-row">
        <h2><small>0{sections.length + 1}</small>{focus}</h2>
        <ul>
          {points.map(point => <li key={point}><Sparkle aria-hidden="true" size={17}/>{point}</li>)}
        </ul>
      </section>
      <div className="studio-end">
        <Link to="/#contact" state={about ? null : { project: title }} className="studio-cta">Start a project <ArrowUpRight size={19}/></Link>
        <Link to={next[1]}>{next[0]} <ArrowUpRight size={18}/></Link>
      </div>
    </article>
  );
}
