import { clients, services } from './content';

export default () => ['', '/services', ...services.map(s => `/services/${s.slug}`), '/work', ...clients.map(c => `/work/${c.slug}`), '/contractor-growth-engine', '/about', '/contact', '/privacy'].map(path => ({ url: `https://nexussolution.cloud${path}` }));
