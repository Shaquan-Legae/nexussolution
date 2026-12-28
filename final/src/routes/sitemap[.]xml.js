import { createFileRoute } from '@tanstack/react-router';
import { clients, services, site } from '../content';

const paths = ['', '/services', ...services.map(s => `/services/${s.slug}`), '/work', ...clients.map(c => `/work/${c.slug}`), '/contractor-growth-engine', '/about', '/contact', '/privacy'];

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: () => new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(p => `<url><loc>${site}${p}</loc></url>`).join('\n')}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } }),
    },
  },
});
