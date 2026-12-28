import { createRootRoute, HeadContent, Outlet, Scripts } from '@tanstack/react-router';
import { Page } from '../components/parts';
import styles from '../styles.css?url';

export const Route = createRootRoute({
  head: () => ({
    // Every page sets its own title, so this one shows only when no page is found.
    meta: [{ charSet: 'utf-8' }, { name: 'viewport', content: 'width=device-width, initial-scale=1' }, { name: 'theme-color', content: '#111111' }, { name: 'color-scheme', content: 'dark' }, { title: 'Page not found | Nexus Solution' }],
    links: [{ rel: 'stylesheet', href: styles }, { rel: 'icon', type: 'image/svg+xml', href: '/icon.svg' }],
  }),
  shellComponent: Shell,
  component: Outlet,
  notFoundComponent: NotFound,
});

// The home page sets a class on <html> before React starts, so React is told not to compare it.
function Shell({ children }) {
  return <html lang="en-ZA" suppressHydrationWarning><head><HeadContent /></head><body id="top">{children}<Scripts /></body></html>;
}

function NotFound() {
  return <Page><section className="hero solo"><div><h1>This road goes nowhere</h1><p className="big">The page you want has moved or does not exist.</p><a className="btn" href="/">Go to the home page</a></div></section></Page>;
}
