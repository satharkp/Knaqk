import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Plus } from 'lucide-react';

const services = [
  ['Web Development', 'web-development', 'Give people a reason to stay, from the first scroll to the final checkout.', 'Interactive sites · Online stores · Web apps'],
  ['Branding', 'branding', 'Build a look and a voice that people recognise, from a tiny app icon to a shopfront.', 'Strategy · Visual identity · Brand guidelines'],
  ['Marketing', 'marketing', 'Find out where your audience spends time and give them a reason to come back.', 'Content · Search · Email campaigns'],
  ['Advertising', 'advertising', 'Test a campaign idea in the places your audience already looks, then refine it using real responses.', 'Creative direction · Paid media · Campaign testing'],
];

export default function Services() {
  const [active, select] = useState(0);
  return (
    <section id="services" className="offerings">
      <div>
        <p className="eyebrow">01 / Services</p>
        <h2>What we<br/><em>do.</em></h2>
      </div>
      <div>
        {services.map(([name, slug, description, details], i) => (
          <article key={slug}>
            <h3>
              <button id={slug + '-label'} aria-expanded={active === i} aria-controls={slug + '-panel'} onClick={() => select(active === i ? -1 : i)}>
                <small>0{i + 1}</small>{name}<Plus aria-hidden="true" />
              </button>
            </h3>
            <div id={slug + '-panel'} hidden={active !== i}>
              <p>{description}</p>
              <p>{details}</p>
              <Link to={'/' + slug}>Explore {name} <ArrowUpRight size={18}/></Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
