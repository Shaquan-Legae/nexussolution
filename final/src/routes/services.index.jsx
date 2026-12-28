import { createFileRoute } from '@tanstack/react-router';
import { head, services } from '../content';
import { Bill, Page, Steps, Talk } from '../components/parts';

export const Route = createFileRoute('/services/')({
  head: () => head('Services | Nexus Solution', 'Custom software, AI automation, and marketing and sales systems for businesses in Mbombela, Nelspruit and beyond.', '/services'),
  component: Services,
});

function Services() {
  return <Page menu="/services">
    <section className="hero solo"><div><h1>Three services. Use one, or combine them.</h1><p className="big">Software to run the business, AI to take work off your team, and marketing to bring in customers.</p></div></section>
    <section className="roads">{services.map((s, i) => <article key={s.slug}><div><h2>{s.title}</h2><p className="big">{s.text}</p><a className="more" href={`/services/${s.slug}`}>More about {s.name}</a></div><Bill service={s} eager={!i} /></article>)}</section>
    <Steps />
    <Talk title="Not sure which one you need?" />
  </Page>;
}
