import './globals.css';

export const metadata = {
  title: 'Nexus Solution: AI and software company in Mbombela',
  description: 'Nexus Solution is an AI and software company. We build custom software, AI automation and our own SaaS products.',
};
export const viewport = { themeColor: '#111111', colorScheme: 'dark' };

// The animated layout is set before the first paint, so nothing flashes. If the scripts fail, the plain page comes back.
const first = `{const d=document.documentElement;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('go');addEventListener('load',()=>setTimeout(()=>d.classList.contains('up')||d.classList.remove('go'),5000))}}`;

export default function Layout({ children }) {
  return (
    <html lang="en-ZA" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: first }} /></head>
      <body id="top">{children}</body>
    </html>
  );
}
