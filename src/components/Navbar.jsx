import BrandLogo from './BrandLogo';
import { useState, useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import LightSwitch from './LightSwitch';

const MotionLink = Motion.create(Link);

const Navbar = ({ theme, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (!isOpen) return;
    const desktop = window.matchMedia('(min-width: 48rem)');
    const close = () => setIsOpen(false);
    const onKey = event => {
      if (event.key === 'Escape') close();
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    desktop.addEventListener('change', close);
    window.addEventListener('keydown', onKey);
    return () => {
      desktop.removeEventListener('change', close);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/#services' },
    { name: 'Poster Studio', href: '/#work' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/#contact' },
  ];

  return (
    <>
      <nav className={`site-nav fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled || isOpen ? 'bg-[var(--color-bg-primary)]/90 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="nav-brand">
            <BrandLogo onClick={() => setIsOpen(false)} />
            <AnimatePresence>
              {!scrolled && !isOpen && location.pathname === '/' && (
                <Motion.div
                  key="light-switch"
                  className="cord-anchor"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.24 }}
                >
                  <LightSwitch theme={theme} toggleTheme={toggleTheme} />
                </Motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-6 lg:gap-8 items-center ml-auto">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className="studio-nav relative group text-sm font-medium"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[var(--color-brand-orange)] transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </div>

          <button
            type="button"
            className="theme-switch"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            onClick={toggleTheme}
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center gap-4">
            <button
              type="button"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              className="size-11 grid place-items-center text-[var(--color-text-primary)] cursor-pointer"
              onClick={() => setIsOpen(open => !open)}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <Motion.div
              initial={{ opacity: 0, scaleY: 0 }}
              animate={{ opacity: 1, scaleY: 1 }}
              exit={{ opacity: 0, scaleY: 0 }}
              style={{ originY: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              data-lenis-prevent=""
              className="md:hidden max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain bg-[var(--color-bg-secondary)] backdrop-blur-xl border-t border-[var(--color-border-primary)]"
            >
              <div className="flex flex-col items-center py-4 gap-2">
                {navLinks.map((link, index) => (
                  <MotionLink
                    key={link.name}
                    to={link.href}
                    className="py-2 px-5 text-2xl text-[var(--color-text-primary)] hover:text-[var(--control-ink,var(--color-brand-orange))] font-brand font-bold"
                    onClick={() => setIsOpen(false)}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.08 }}
                  >
                    {link.name}
                  </MotionLink>
                ))}
              </div>
            </Motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default Navbar;
