import { useEffect, useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, User, Mail, MessageSquare, Briefcase, Loader2 } from 'lucide-react';
import emailjs from "@emailjs/browser";

const initialForm = {
  name: '',
  email: '',
  project: 'Web Development',
  message: '',
};

const ContactForm = () => {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState('idle');
  const [focusedField, setFocusedField] = useState(null);

  useEffect(() => {
    if (status !== 'success') return;
    const timer = setTimeout(() => setStatus('idle'), 5000);
    return () => clearTimeout(timer);
  }, [status]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === 'sending') return;

    setStatus('sending');
    try {
      await emailjs.send(
        "service_swh957d",
        "template_zwglz5d",
        formData,
        "dT751PEBRuwUk_kMC"
      );
      setFormData(initialForm);
      setStatus('success');
    } catch (error) {
      console.error('EmailJS Error:', error);
      setStatus('idle');
      alert('Failed to send message. Please try again.');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const inputClasses = (field) => `
    w-full bg-[var(--field-bg)] border rounded-xl px-4 py-3 text-[var(--color-text-primary)]
    focus:outline-none transition-all duration-300 placeholder:text-[var(--placeholder)]
    ${focusedField === field
      ? 'border-[var(--control-ink,var(--color-brand-orange))] shadow-[0_0_15px_rgba(255,149,53,0.2)]'
      : 'border-[var(--field-border)]'
    }
  `;

  return (
    <div className="w-full max-w-2xl px-4 sm:px-6 py-8 sm:py-12 md:py-16 bg-[var(--color-bg-secondary)]/80 border border-[var(--color-border-primary)] rounded-[2.5rem] backdrop-blur-xl relative overflow-hidden shadow-[var(--panel-shadow)]">
      {/* Dynamic Background Glows */}
      <Motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-32 -right-32 w-96 h-96 bg-[var(--color-brand-orange)]/10 rounded-full blur-[120px] pointer-events-none"
      />
      <Motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute -bottom-32 -left-32 w-96 h-96 bg-[var(--color-brand-orange)]/5 rounded-full blur-[120px] pointer-events-none"
      />

      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <Motion.div
            key="success"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex flex-col items-center justify-center text-center py-20"
          >
            <Motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 12 }}
              className="w-24 h-24 bg-[var(--color-brand-orange)] rounded-full flex items-center justify-center mb-8 shadow-[0_0_50px_rgba(255,149,53,0.5)]"
            >
              <CheckCircle size={48} className="text-black" />
            </Motion.div>
            <h3 className="text-3xl sm:text-4xl font-brand font-bold text-[var(--color-text-primary)] mb-4">Message Ignited!</h3>
            <p className="text-[var(--color-text-secondary)] font-inter text-xl max-w-sm">
              Our team has received your signal. We'll be in touch before the fuse runs out.
            </p>
          </Motion.div>
        ) : (
          <Motion.form
            key="form"
            onSubmit={handleSubmit}
            className="space-y-8 relative z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="grid md:grid-cols-2 gap-8">
              {/* Name Field */}
              <div className="space-y-3">
                <label htmlFor="contact-name" className="text-xs font-brand font-bold text-[var(--control-ink,var(--color-brand-orange))] uppercase tracking-[0.2em] flex items-center gap-2 ml-1">
                  <User size={14} /> Name
                </label>
                <div className="relative group">
                  <input
                    required
                    type="text"
                    id="contact-name" name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Your Name"
                    className={inputClasses('name')}
                  />
                </div>
              </div>

              {/* Email Field */}
              <div className="space-y-3">
                <label htmlFor="contact-email" className="text-xs font-brand font-bold text-[var(--control-ink,var(--color-brand-orange))] uppercase tracking-[0.2em] flex items-center gap-2 ml-1">
                  <Mail size={14} /> Email
                </label>
                <div className="relative group">
                  <input
                    required
                    type="email"
                    id="contact-email" name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="hello@example.com"
                    className={inputClasses('email')}
                  />
                </div>
              </div>
            </div>

            {/* Project Type */}
            <div className="space-y-3">
              <label htmlFor="contact-project" className="text-xs font-brand font-bold text-[var(--control-ink,var(--color-brand-orange))] uppercase tracking-[0.2em] flex items-center gap-2 ml-1">
                <Briefcase size={14} /> Project Type
              </label>
              <div className="relative group">
                <select
                  id="contact-project" name="project"
                  value={formData.project}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('project')}
                  onBlur={() => setFocusedField(null)}
                  className={`${inputClasses('project')} cursor-pointer appearance-none`}
                >
                  <option value="Web Development" className="bg-[var(--color-bg-secondary)]">Web Development</option>
                  <option value="Marketing" className="bg-[var(--color-bg-secondary)]">Marketing</option>
                  <option value="Advertising" className="bg-[var(--color-bg-secondary)]">Advertising</option>
                  <option value="Branding" className="bg-[var(--color-bg-secondary)]">Branding</option>
                  <option value="Other" className="bg-[var(--color-bg-secondary)]">Other</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none border-t-4 border-l-4 border-r-4 border-transparent border-t-[var(--control-ink,var(--color-brand-orange))] w-0 h-0" />
              </div>
            </div>

            {/* Message Field */}
            <div className="space-y-3">
              <label htmlFor="contact-message" className="text-xs font-brand font-bold text-[var(--control-ink,var(--color-brand-orange))] uppercase tracking-[0.2em] flex items-center gap-2 ml-1">
                <MessageSquare size={14} /> How can we help?
              </label>
              <div className="relative group">
                <textarea
                  required
                  id="contact-message" name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  rows="5"
                  placeholder="Tell us about your mission..."
                  className={`${inputClasses('message')} resize-none`}
                />
              </div>
            </div>

            <Motion.button
              disabled={status === 'sending'}
              type="submit"
              whileHover={{ scale: status === 'sending' ? 1 : 1.02 }}
              whileTap={{ scale: status === 'sending' ? 1 : 0.98 }}
              className={`w-full py-5 rounded-2xl font-brand font-bold text-xl flex items-center justify-center gap-3 transition-all duration-300 relative overflow-hidden group
                ${status === 'sending'
                  ? 'bg-[var(--field-bg)] text-[var(--color-text-secondary)] cursor-not-allowed'
                  : 'bg-[var(--color-brand-orange)] text-black shadow-[0_10px_30px_rgba(255,149,53,0.3)] hover:shadow-[0_15px_40px_rgba(255,149,53,0.5)]'}`}
            >
              <AnimatePresence mode="wait">
                {status === 'sending' ? (
                  <Motion.div
                    key="sending"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center gap-3"
                  >
                    <Loader2 size={24} className="animate-spin" />
                    <span>Igniting...</span>
                  </Motion.div>
                ) : (
                  <Motion.div
                    key="idle"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center gap-3"
                  >
                    <span>Send Message</span>
                    <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </Motion.div>
                )}
              </AnimatePresence>
            </Motion.button>
          </Motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ContactForm;
