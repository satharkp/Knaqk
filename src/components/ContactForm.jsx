import { useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUpRight, CheckCircle, Loader2 } from 'lucide-react';
import emailjs from '@emailjs/browser';

const projects = ['Web Development', 'Branding', 'Marketing', 'Advertising', 'Other'];
const emptyForm = { name: '', email: '', project: '', message: '' };

const labelClass = 'block mb-2 text-sm font-semibold';
const inputClass = 'block w-full rounded-xl border border-[var(--field-border)] bg-[var(--field-bg)] px-4 py-3 text-base text-[var(--color-text-primary)] placeholder:text-[var(--placeholder)] focus:border-[var(--control-ink,var(--color-brand-orange))]';

export default function ContactForm() {
  const requestedProject = useLocation().state?.project;
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState('idle');
  const nameInput = useRef(null);
  const sending = status === 'sending';
  const project = form.project || (projects.includes(requestedProject) ? requestedProject : projects[0]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm(previous => ({ ...previous, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (sending) return;
    setStatus('sending');
    try {
      await emailjs.send(
        'service_swh957d',
        'template_zwglz5d',
        { ...form, project },
        'dT751PEBRuwUk_kMC'
      );
      setForm(emptyForm);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  function startAgain() {
    setStatus('idle');
    requestAnimationFrame(() => nameInput.current?.focus());
  }

  if (status === 'success') {
    return (
      <div className="w-full min-w-0 py-8">
        <div role="status">
          <CheckCircle aria-hidden="true" size={44} className="mb-4 text-[var(--control-ink,var(--color-brand-orange))]" />
          <h3 className="font-brand text-3xl font-bold">Message sent</h3>
          <p className="mt-2 text-[var(--color-text-secondary)]">Thanks for reaching out. We’ll reply by email.</p>
        </div>
        <button type="button" className="studio-cta mt-6 cursor-pointer" onClick={startAgain}>
          Send another message <ArrowUpRight aria-hidden="true" size={18} />
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="@container w-full min-w-0 text-left" aria-label="Project enquiry">
      <fieldset disabled={sending} className="min-w-0 space-y-6">
        <div className="grid gap-5 @min-[30rem]:grid-cols-2">
          <div className="min-w-0">
            <label className={labelClass} htmlFor="contact-name">Name</label>
            <input
              ref={nameInput}
              id="contact-name"
              name="name"
              autoComplete="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              required
              className={inputClass}
            />
          </div>
          <div className="min-w-0">
            <label className={labelClass} htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
              className={inputClass}
            />
          </div>
        </div>

        <fieldset className="min-w-0">
          <legend className={labelClass}>What do you need?</legend>
          <div className="flex flex-wrap gap-2">
            {projects.map(option => (
              <label key={option} className="relative cursor-pointer">
                <input
                  type="radio"
                  name="project"
                  value={option}
                  checked={project === option}
                  onChange={handleChange}
                  className="peer sr-only"
                />
                <span className="inline-flex min-h-11 items-center rounded-full border border-[var(--field-border)] px-2.5 text-sm font-medium transition-colors hover:border-[var(--color-text-primary)] peer-checked:border-[#232323] peer-checked:bg-[var(--color-brand-orange)] peer-checked:text-[#232323] peer-checked:shadow-[1px_2px_var(--print-shadow)] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--control-ink,var(--color-brand-orange))]">
                  {option}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label className={labelClass} htmlFor="contact-message">Project details</label>
          <textarea
            id="contact-message"
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Tell us what you have in mind."
            rows={4}
            required
            className={`${inputClass} min-h-28 resize-y`}
          />
        </div>

        {status === 'error' && (
          <p role="alert" className="text-sm leading-relaxed">
            We couldn’t send your message. Try again or email{' '}
            <a className="wrap-anywhere font-semibold underline underline-offset-4" href="mailto:knaqk.co@gmail.com">
              knaqk.co@gmail.com
            </a>.
          </p>
        )}

        <button
          type="submit"
          disabled={sending}
          className="studio-cta w-full cursor-pointer justify-center disabled:cursor-wait @min-[25rem]:w-auto"
        >
          {sending ? (
            <><Loader2 aria-hidden="true" size={18} className="motion-safe:animate-spin" /> Sending…</>
          ) : (
            <>Send message <ArrowUpRight aria-hidden="true" size={19} /></>
          )}
        </button>
      </fieldset>
    </form>
  );
}
