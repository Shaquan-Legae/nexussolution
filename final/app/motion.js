'use client';
import { useEffect } from 'react';

// Starts after hydration, because the scripts move parts of the page around.
// shortcut: they run once per page load, so pages link with <a>. Give home.js a cleanup before using next/link
export default function Motion({ home = true }) {
  useEffect(() => { (home ? import('./home').then(m => m.default()) : import('./scroll').then(m => m.default.kick())).catch(() => document.documentElement.classList.remove('go')); }, [home]);
  return null;
}
