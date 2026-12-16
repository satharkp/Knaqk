import { useLenis } from 'lenis/react';
import BrandLogo from './BrandLogo';
import { Mail, MapPin, Phone, ArrowUp, Instagram, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  const lenis = useLenis();
  function backToTop() {
    document.querySelector('.nav-brand a')?.focus({ preventScroll: true });
    if (lenis) lenis.scrollTo(0, { immediate: lenis.prefersReducedMotion });
    else window.scrollTo(0, 0);
  }

  return (
    <footer className="bg-[var(--color-bg-primary)] py-12 border-t border-[var(--color-border-primary)] text-[var(--color-text-primary)] transition-colors duration-500">
      <div className="container mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {/* Brand Column */}
        <div className="sm:col-span-2 md:col-span-1">
          <BrandLogo caption />
          <p className="text-[var(--color-text-secondary)] max-w-xs font-inter leading-relaxed">
            A creative studio in Kerala building brand identities, websites and campaigns.
          </p>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-brand font-bold mb-6 text-[var(--control-ink,var(--color-brand-orange))]">Contact</h3>
          <ul className="space-y-4 text-[var(--color-text-secondary)] font-inter">
            <li className="flex items-center gap-3">
              <MapPin size={20} className="text-[var(--control-ink,var(--color-brand-orange))]" />
              <span>Kerala, India</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={20} className="text-[var(--control-ink,var(--color-brand-orange))]" />
              <a href="tel:+918590357616">+91 8590357616</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={20} className="text-[var(--control-ink,var(--color-brand-orange))]" />
              <a href="mailto:knaqk.co@gmail.com" className="wrap-anywhere hover:text-[var(--color-text-primary)] transition-colors">knaqk.co@gmail.com</a>
            </li>
          </ul>
        </div>

        {/* Social / Newsletter */}
        <div>
          <h3 className="text-xl font-brand font-bold mb-6 text-[var(--control-ink,var(--color-brand-orange))]">Follow Us</h3>
          <div className="flex gap-4">
            <a
              aria-label="Instagram"
              href="https://www.instagram.com/_knaqk_/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-[var(--color-bg-secondary)] rounded-full hover:bg-[var(--color-brand-orange)] hover:text-black transition-all"
            >
              <Instagram size={20} />
            </a>
            <a
              aria-label="LinkedIn"
              href="https://www.linkedin.com/company/knaqk/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-[var(--color-bg-secondary)] rounded-full hover:bg-[var(--color-brand-orange)] hover:text-black transition-all"
            >
              <Linkedin size={20} />
            </a>
            <a
              aria-label="Twitter"
              href="https://twitter.com/knaqk"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-[var(--color-bg-secondary)] rounded-full hover:bg-[var(--color-brand-orange)] hover:text-black transition-all"
            >
              <Twitter size={20} />
            </a>
          </div>
        </div>

        <div className="col-span-full flex flex-wrap gap-3 items-center justify-between pt-5 border-t border-[var(--color-border-primary)]">
          <p className="text-sm text-[var(--color-text-secondary)]">© 2026 Knaqk Inc. All rights reserved.</p>
          <button type="button" onClick={backToTop} className="flex gap-2 items-center font-semibold cursor-pointer min-h-11 group">
            Back to top <ArrowUp size={18} className="motion-safe:transition-transform motion-safe:group-hover:-translate-y-1" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
