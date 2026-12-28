'use client';
import { useEffect } from 'react';

// Starts after hydration, because home.js moves parts of the page around.
// shortcut: home.js runs once per page load, give it a cleanup before linking to this page with next/link
export default function Motion() {
  useEffect(() => { import('./home').catch(() => document.documentElement.classList.remove('go')); }, []);
  return null;
}
