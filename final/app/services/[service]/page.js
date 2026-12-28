import { clients, services } from '../../content';
import { Bill, Cases, Page, Talk } from '../../parts';

export const dynamicParams = false;
export const generateStaticParams = () => services.map(s => ({ service: s.slug }));
const find = async params => { const { service } = await params; return services.find(s => s.slug === service); };

export async function generateMetadata({ params }) {
  const s = await find(params);
  return { title: `${s.name}: ${s.title}`, description: s.text, alternates: { canonical: `/services/${s.slug}` } };
}

export default async function Service({ params }) {
  const s = await find(params);
  return <Page menu="/services">
    <section className="hero"><div><a className="kick" href="/services">All services</a><h1>{s.title}</h1><p className="big">{s.text}</p><a className="btn" href="/contact">Book a discovery call</a></div><Bill service={s} eager /></section>
    <section className="list"><h2>{s.list}</h2><ul>{s.items.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}</ul></section>
    <section className="sect"><h2>See it at work</h2><Cases of={s.work.map(w => clients.find(c => c.slug === w))} /></section>
    <Talk />
  </Page>;
}
