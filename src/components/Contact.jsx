import { lazy, Suspense, useEffect, useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';

const ContactForm = lazy(() => import('./ContactForm'));
const email = 'knaqk.co@gmail.com';

function EmailLink() {
  const [feedback, setFeedback] = useState('');
  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(''), 3000);
    return () => clearTimeout(timer);
  }, [feedback]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setFeedback('Copied');
    } catch {
      setFeedback('Select the address to copy it.');
    }
  }

  return (
    <div className="email-link">
      <a href={'mailto:' + email}><Mail size={18} aria-hidden="true"/>{email}</a>
      <button type="button" onClick={copy} aria-label="Copy email address" title="Copy email address">
        {feedback === 'Copied' ? <Check size={17}/> : <Copy size={17}/>}
      </button>
      <span role="status">{feedback}</span>
    </div>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="paper-section" aria-labelledby="contact-heading">
      <div className="page-width section-split">
        <div>
          <p className="eyebrow">07 / Get in touch</p>
          <h2 id="contact-heading" className="print-heading">What’s your <em>idea?</em></h2>
          <p className="section-description">Tell us what you’re making and who it’s for.</p>
          <EmailLink/>
        </div>
        <Suspense fallback={<div className="min-h-[430px]" role="status">Loading form…</div>}>
          <ContactForm />
        </Suspense>
      </div>
    </section>
  );
}
