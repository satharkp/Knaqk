import { Quote } from 'lucide-react';

const clients = [
  {
    company: 'Netmagic',
    name: 'Ameer',
    role: 'Owner · Pattambi',
    quote: 'KNAQK understood exactly what we needed and delivered quality work at an affordable price. The team was approachable, responsive, and kept us updated throughout the project. A great experience overall!',
  },
  {
    company: 'Oxyflo.in',
    name: 'Syed Rahees',
    role: 'Manager',
    quote: 'We wanted visitors to understand what we do and find a way to reach us without digging through menus. KNAQK built a website that does both. I especially like how easy it is to use on a phone.',
  },
  {
    company: 'Evolve Clothing Store',
    name: 'Ashik',
    role: 'Owner',
    quote: 'We wanted something that felt like Evolve. The team at KNAQK understood our style and brought it to life. It’s something we’re proud to share with our customers.',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="paper-section" aria-labelledby="clients-heading">
      <div className="page-width">
        <p className="eyebrow">04 / Testimonials</p>
        <h2 id="clients-heading" className="print-heading">Client <em>stories.</em></h2>
        <div className="client-quotes">
          {clients.map(({ company, name, role, quote }) => (
            <figure key={company}>
              <div className="client-name">
                <h3>{company}</h3>
                <Quote size={38} strokeWidth={1.2} fill="var(--color-brand-orange)" aria-hidden="true"/>
              </div>
              <blockquote>“{quote}”</blockquote>
              <figcaption>
                <span className="client-initial" aria-hidden="true">{name[0]}</span>
                <div><strong>{name}</strong><p>{role}</p></div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
