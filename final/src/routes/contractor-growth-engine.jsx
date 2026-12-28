import { createFileRoute } from '@tanstack/react-router';
import { head, clients } from '../content';
import { Cases, Page, Talk } from '../components/parts';

export const Route = createFileRoute('/contractor-growth-engine')({
  head: () => head('Contractor Growth Engine | Nexus Solution', 'An AI Smart Website, AI lead follow-up, database reactivation and paid ads in one system that turns enquiries into booked jobs. Built for premium contractors.', '/contractor-growth-engine'),
  component: GrowthEngine,
});

const parts = [
  ['Paid ads', 'Ads on Google and Meta put you in front of people who need the work done.'],
  ['AI Smart Website', 'A website built to turn those visitors into enquiries.'],
  ['AI lead follow-up', 'Every new enquiry gets an answer and a next step, so fewer go cold.'],
  ['Database reactivation', 'We contact the past clients and old enquiries you already have.'],
];
const terms = [
  ['Once-off setup fee', 'You pay once to have the system built and connected.'],
  ['Then pay per lead', 'After setup, you pay for the leads the system brings in.'],
  ['You own the system', 'The website and the setup belong to you.'],
];

function GrowthEngine() {
  return <Page menu="/contractor-growth-engine">
    <section className="hero solo"><div><h1>The Contractor Growth Engine</h1><p className="big">Four parts in one system that turns enquiries into booked jobs. Built for premium contractors.</p><a className="btn" href="/contact">Book a discovery call</a></div></section>
    <section className="list"><h2>Four parts, one system</h2><ol>{parts.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}</ol></section>
    <section className="sect"><h2>Contractors who use it</h2><Cases of={clients.filter(c => c.work?.includes('Contractor Growth Engine'))} /></section>
    <section className="list"><h2>How you pay</h2><ul>{terms.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}</ul></section>
    <Talk title="Ready for more booked jobs?" />
  </Page>;
}
