import { createFileRoute, notFound } from '@tanstack/react-router';
import { head, clients, services } from '../content';
import { Bill, Cases, Page, Talk } from '../components/parts';

const find = slug => services.find(s => s.slug === slug);

export const Route = createFileRoute('/services/$service')({
  loader: ({ params }) => { if (!find(params.service)) throw notFound(); },
  head: ({ params }) => { const s = find(params.service); return s ? head(`${s.name}: ${s.title} | Nexus Solution`, s.text, `/services/${s.slug}`) : {}; },
  component: Service,
});

function Service() {
  const s = find(Route.useParams().service);
  return <Page menu="/services">
    <section className="hero"><div><a className="kick" href="/services">All services</a><h1>{s.title}</h1><p className="big">{s.text}</p><a className="btn" href="/contact">Book a discovery call</a></div><Bill service={s} eager /></section>
    <section className="list"><h2>{s.list}</h2><ul>{s.items.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}</ul></section>
    <section className="sect"><h2>See it at work</h2><Cases of={s.work.map(w => clients.find(c => c.slug === w))} /></section>
    <Talk />
  </Page>;
}
