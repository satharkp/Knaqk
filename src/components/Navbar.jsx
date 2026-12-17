import { useEffect, useRef, useState } from 'react';
import { motion as Motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu, X, Moon, Sun } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import BrandLogo from './BrandLogo';
import LightSwitch from './LightSwitch';
import useTheme from '../useTheme';
import './Navbar.css';

const links = [
  { name: 'Home', href: '/', section: 'home' },
  { name: 'Services', href: '/#services', section: 'services' },
  { name: 'Work', href: '/work', section: 'selected-work' },
  { name: 'Poster Studio', href: '/#work', section: 'work' },
  { name: 'Our process', href: '/#process', section: 'process', mobileOnly: true },
  { name: 'Client stories', href: '/#testimonials', section: 'testimonials', mobileOnly: true },
  { name: 'FAQ', href: '/#faq', section: 'faq', mobileOnly: true },
  { name: 'About', href: '/about', section: 'about' },
  { name: 'Contact', href: '/#contact', section: 'contact' },
];
const desktopLinks = links.filter(link => !link.mobileOnly);
const servicePaths = ['/branding', '/web-development', '/marketing', '/advertising'];

function useSection(pathname) {
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState('home');

  useEffect(() => {
    // Sections can move when a panel expands or a lazy route finishes loading.
    function update() {
      setScrolled(window.scrollY > 50);
      if (pathname !== '/') return;
      const line = Math.max(104, window.innerHeight * 0.3);
      const active = links.find(({ section }) => {
        const bounds = document.getElementById(section)?.getBoundingClientRect();
        return bounds && bounds.top <= line && bounds.bottom > line;
      });
      setSection(active?.section ?? null);
    }
    const resize = new ResizeObserver(update);
    resize.observe(document.querySelector('main'));
    const frame = requestAnimationFrame(update);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [pathname]);

  if (pathname === '/work') return { scrolled, current: 'selected-work' };
  const route = servicePaths.includes(pathname) ? 'services' : pathname.slice(1);
  return { scrolled, current: pathname === '/' ? section : route };
}

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { pathname, key } = useLocation();
  const { scrolled, current } = useSection(pathname);
  const [menuKey, setMenuKey] = useState(null);
  const isOpen = menuKey === key;
  const toggle = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const desktop = window.matchMedia('(min-width: 48rem)');
    const close = () => setMenuKey(null);
    const onKey = event => {
      if (event.key === 'Escape') close();
    };
    const background = document.querySelectorAll('main:not([inert]), footer:not([inert])');
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    background.forEach(node => { node.inert = true; });
    desktop.addEventListener('change', close);
    window.addEventListener('keydown', onKey);
    window.addEventListener('popstate', close);
    const trigger = toggle.current;
    return () => {
      desktop.removeEventListener('change', close);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('popstate', close);
      document.body.style.overflow = previous;
      background.forEach(node => { node.inert = false; });
      if (!desktop.matches) trigger.focus({ preventScroll: true });
    };
  }, [isOpen]);

  return (
    <nav aria-label="Main" className={`site-nav fixed top-0 left-0 w-full z-50 motion-safe:transition-all duration-300 ${scrolled || isOpen ? 'bg-[var(--color-bg-primary)]/90 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="nav-brand">
          <BrandLogo onClick={() => setMenuKey(null)} />
          <AnimatePresence>
            {!scrolled && !isOpen && pathname === '/' && (
              <Motion.div
                key="light-switch"
                className="cord-anchor"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.24 }}
              >
                <LightSwitch theme={theme} toggleTheme={toggleTheme} />
              </Motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="hidden md:flex gap-3 lg:gap-8 items-center ml-auto">
          {desktopLinks.map(({ name, href, section }) => (
            <Link key={section} to={href} aria-current={current === section ? 'location' : undefined}
              className="studio-nav relative group text-sm font-medium">
              {name}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[var(--color-brand-orange)] motion-safe:transition-all duration-300 group-hover:w-full" />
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
        <button
          ref={toggle}
          type="button"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-controls="site-menu"
          aria-expanded={isOpen}
          className="md:hidden size-11 grid place-items-center cursor-pointer"
          onClick={() => setMenuKey(isOpen ? null : key)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <div id="site-menu" className="md:hidden" hidden={!isOpen}>
        <div aria-hidden="true" className="menu-shade" onClick={() => setMenuKey(null)} />
        <div className="menu-sheet" data-lenis-prevent="">
          {links.map(({ name, href, section }, index) => (
            <Link key={section} to={href} aria-current={current === section ? 'location' : undefined}
              onClick={() => setMenuKey(null)}>
              <small aria-hidden="true">0{index + 1}</small>
              {name}
              <ArrowUpRight size={21} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
