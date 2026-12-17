import { useEffect } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';
import { MotionConfig } from 'framer-motion';
import 'lenis/dist/lenis.css';

const options = {
  lerp: 0.085,
  // Use native touch momentum. Lenis still handles wheel and anchor scrolling.
  syncTouch: false,
  respectReducedMotion: true,
  prevent: node => node.matches?.('input, textarea, select, dialog, .pull-cord'),
};

function ScrollControls() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    // Let browser keyboard navigation and input focus interrupt an ongoing glide.
    const interrupt = event => {
      if (['Tab', 'Home', 'End', 'PageUp', 'PageDown', 'ArrowUp', 'ArrowDown', ' '].includes(event.key)) {
        lenis.reset();
      }
    };
    const syncLock = () => {
      if (document.body.style.overflow === 'hidden' || document.querySelector('dialog[open]')) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };
    const observer = new MutationObserver(syncLock);
    observer.observe(document.body, { attributeFilter: ['style'] });
    observer.observe(document.documentElement, { subtree: true, attributeFilter: ['open'] });
    syncLock();
    window.addEventListener('keydown', interrupt);
    return () => {
      observer.disconnect();
      window.removeEventListener('keydown', interrupt);
    };
  }, [lenis]);

  return null;
}

export default function Flow({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={options}>
        <ScrollControls />
        {children}
      </ReactLenis>
    </MotionConfig>
  );
}
