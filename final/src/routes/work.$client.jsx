import { createFileRoute, notFound } from '@tanstack/react-router';
import { head, clients, services } from '../content';
import { Page, Result, Shot, Talk } from '../components/parts';

const find = slug => clients.find(c => c.slug === slug);

export const Route = createFileRoute('/work/$client')({
  loader: ({ params }) => { if (!find(params.client)) throw notFound(); },
  head: ({ params }) => { const c = find(params.client); return c ? head(`${c.name} | Nexus Solution`, `${c.name}: ${c.text}`, `/work/${c.slug}`) : {}; },
  component: Client,
});

function Client() {
  const c = find(Route.useParams().client), next = clients[(clients.indexOf(c) + 1) % clients.length];
  return <Page menu="/work">
    <section className="hero case"><div><a className="kick" href="/work">All work</a><h1>{c.name}</h1><p className="big">{c.text}</p></div><div className="plate"><img src={`/assets/${c.logo}`} alt="" /></div></section>
    <section className="show"><div className="panel" style={{ '--c': c.colour }}><Shot client={c} eager /></div></section>
    {/* Without figures, the results are the work itself, so it is listed once. */}
    <section className="sect"><h2>{c.work ? 'The results' : 'What we did'}</h2><ul className="sums">{c.results.map(r => <li key={r[1]}><Result of={r} /></li>)}</ul></section>
    <section className="did">{c.work && <div><h2>What we built</h2><ul className="pills">{c.work.map(w => <li className="pill" key={w}>{w}</li>)}</ul></div>}
      <div><h2>Services used</h2>{c.services.map(slug => services.find(s => s.slug === slug)).map(s => <a className="more" href={`/services/${s.slug}`} key={s.slug}>{s.name}: {s.title}</a>)}</div></section>
    <section className="next"><div><p>Next client</p><a href={`/work/${next.slug}`}>{next.name}</a></div></section>
    <Talk />
  </Page>;
}
