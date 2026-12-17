import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

const root = document.documentElement;
// Avoid full-viewport snapshots and circular clip animations on touch devices.
const simpleSwitch = window.matchMedia('(pointer: coarse), (max-width: 820px), (prefers-reduced-motion: reduce)');
const system = window.matchMedia('(prefers-color-scheme: light)');

function applyTheme(theme) {
  const light = theme === 'light';
  root.classList.toggle('light', light);
  document.querySelector('meta[name="theme-color"]').content = light ? '#fff0df' : '#050505';
}

export default function useTheme() {
  const [theme, setTheme] = useState(() => root.classList.contains('light') ? 'light' : 'dark');

  useEffect(() => {
    function sync() {
      let saved;
      try { saved = localStorage.getItem('theme'); } catch { return; }
      const next = ['light', 'dark'].includes(saved) ? saved : system.matches ? 'light' : 'dark';
      applyTheme(next);
      setTheme(next);
    }
    const storage = event => {
      if (event.key === 'theme' || event.key === null) sync();
    };
    system.addEventListener('change', sync);
    window.addEventListener('storage', storage);
    return () => {
      system.removeEventListener('change', sync);
      window.removeEventListener('storage', storage);
    };
  }, []);

  function toggleTheme(event) {
    const next = theme === 'dark' ? 'light' : 'dark';
    const update = () => {
      applyTheme(next);
      setTheme(next);
      try { localStorage.setItem('theme', next); } catch { /* Session-only in restricted browsers. */ }
    };
    if (!document.startViewTransition || simpleSwitch.matches) {
      update();
      return;
    }
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    root.style.setProperty('--switch-x', left + width / 2 + 'px');
    root.style.setProperty('--switch-y', top + height / 2 + 'px');
    document.startViewTransition(() => flushSync(update));
  }

  return { theme, toggleTheme };
}
