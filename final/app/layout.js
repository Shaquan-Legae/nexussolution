import './globals.css';

export const metadata = {
  metadataBase: new URL('https://nexussolution.cloud'),
  title: { default: 'Nexus Solution: AI and software company in Mbombela', template: '%s | Nexus Solution' },
  description: 'Nexus Solution is an AI and software company. We build custom software, AI automation and our own SaaS products.',
};
export const viewport = { themeColor: '#111111', colorScheme: 'dark' };

// The home page sets a class on <html> before React starts, so React is told not to compare it.
export default function Layout({ children }) {
  return <html lang="en-ZA" suppressHydrationWarning><body id="top">{children}</body></html>;
}
