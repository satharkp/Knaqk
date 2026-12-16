import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Plus } from 'lucide-react';

const faqs = [
  {
    question: 'What does KNAQK do?',
    answer: 'We design brand identities, build websites and online stores, and run marketing and advertising campaigns. We can help with one part of a project or work with you from the first sketch to launch.',
  },
  {
    question: 'How long does a project take?',
    answer: 'A brand identity typically takes 2–4 weeks. A custom web application can take 8–12 weeks. We’ll agree on a timeline with you once we know what you need.',
  },
  {
    question: 'Do you only work with startups?',
    answer: 'We work with new and established businesses. That could mean a first website for a new company or a refreshed identity for a familiar local business.',
  },
  {
    question: 'Where does the name KNAQK come from?',
    answer: 'It’s a play on “knack”, a natural ability to do something well. The Q in our logo is a light bulb, a nod to the moment a good idea clicks.',
  },
  {
    question: 'Can you work with my budget?',
    answer: 'Tell us your budget and the most important thing you want to achieve. We’ll suggest what to start with and what can wait until a later phase.',
  },
];

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="question">
      <h3>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          {question}
          <Plus size={24} aria-hidden="true" />
        </button>
      </h3>
      <div id={id} aria-hidden={!open} className="answer">
        <div><p>{answer}</p></div>
      </div>
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="page-width section-split" aria-labelledby="faq-heading">
      <div>
        <p className="eyebrow">05 / FAQ</p>
        <h2 id="faq-heading" className="print-heading">Common <em>questions.</em></h2>
        <Link className="inline-action" to="/#contact">Ask us something else <ArrowUpRight size={18}/></Link>
      </div>
      <div>
        {faqs.map(faq => <FAQItem key={faq.question} {...faq} />)}
      </div>
    </section>
  );
}
