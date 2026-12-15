import BrandLogo from './BrandLogo';
import { Mail, MapPin, Phone, Instagram, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[var(--color-bg-primary)] py-12 border-t border-[var(--color-border-primary)] text-[var(--color-text-primary)] transition-colors duration-500">
      <div className="container mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {/* Brand Column */}
        <div className="sm:col-span-2 md:col-span-1">
          <BrandLogo caption />
          <p className="text-[var(--color-text-secondary)] max-w-xs font-inter leading-relaxed">
            Illuminating brands with creative strategies and cutting-edge technology. We solve problems others can't see.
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
              <span>+91 8590357616</span>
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
          <div className="flex gap-4 mb-8">
            <a
              href="https://www.instagram.com/_knaqk_/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-[var(--color-bg-secondary)] rounded-full hover:bg-[var(--color-brand-orange)] hover:text-black transition-all"
            >
              <Instagram size={20} />
            </a>
            <a
              href="https://www.linkedin.com/company/knaqk/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-[var(--color-bg-secondary)] rounded-full hover:bg-[var(--color-brand-orange)] hover:text-black transition-all"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="https://twitter.com/knaqk"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-[var(--color-bg-secondary)] rounded-full hover:bg-[var(--color-brand-orange)] hover:text-black transition-all"
            >
              <Twitter size={20} />
            </a>
          </div>
          <p className="text-sm text-[var(--color-text-secondary)]">© 2026 Knaqk Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
