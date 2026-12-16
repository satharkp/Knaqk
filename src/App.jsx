import { lazy, Suspense, useEffect, useRef } from 'react';
import { useLenis } from 'lenis/react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import useTheme from './useTheme';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

const Portfolio = lazy(() => import('./components/Portfolio'));
const About = lazy(() => import('./pages/About'));
const Marketing = lazy(() => import('./pages/Marketing'));
const WebDevelopment = lazy(() => import('./pages/WebDevelopment'));
const Branding = lazy(() => import('./pages/Branding'));
const Advertising = lazy(() => import('./pages/Advertising'));

const App = () => {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="relative bg-[var(--color-bg-primary)] min-h-screen text-[var(--color-text-primary)] font-inter selection:bg-[var(--color-brand-orange)] selection:text-black">
      <ScrollProgress />

      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/marketing" element={<PageWrapper><Marketing /></PageWrapper>} />
            <Route path="/advertising" element={<PageWrapper><Advertising /></PageWrapper>} />
            <Route path="/branding" element={<PageWrapper><Branding /></PageWrapper>} />
            <Route path="/web-development" element={<PageWrapper><WebDevelopment /></PageWrapper>} />
            <Route path="/work" element={<PageWrapper><Portfolio /></PageWrapper>} />
            <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
            <Route path="*" element={<PageWrapper><NotFound /></PageWrapper>} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
};

const PageWrapper = ({ children }) => {
  const { hash, key, pathname } = useLocation();

  const lenis = useLenis();
  const previousKey = useRef(null);

  useEffect(() => {
    if (!lenis) return;
    // Wait for menu locks and route layout to settle before measuring anchors.
    let cancelled = false;
    const frame = requestAnimationFrame(async () => {
      const target = hash && document.getElementById(hash.slice(1));
      // A direct section link can arrive while the brand fonts still change line breaks.
      if (target && previousKey.current === null && document.fonts.status === 'loading') {
        const start = window.scrollY;
        await document.fonts.ready;
        if (cancelled || Math.abs(window.scrollY - start) > 1) return;
      }
      lenis.resize();
      const returningHome = pathname === '/' && previousKey.current !== null;
      previousKey.current = key;
      lenis.scrollTo(target || 0, {
        immediate: (!target && !returningHome) || lenis.prefersReducedMotion,
        duration: 1.18,
        easing: t => 1 - (1 - t) ** 4,
      });
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [hash, key, pathname, lenis]);

  return (
    <Motion.div
      initial={pathname === '/' ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <Suspense fallback={<div className="min-h-screen grid place-items-center text-[var(--color-text-primary)]" role="status">Loading…</div>}>
        {children}
      </Suspense>
    </Motion.div>
  );
};

export default App;
