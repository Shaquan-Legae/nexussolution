import { createFileRoute } from '@tanstack/react-router';
import { head, team } from '../content';
import { Directors, Name, Page, Talk, Values } from '../components/parts';

export const Route = createFileRoute('/about')({
  head: () => head('About | Nexus Solution', 'Nexus Solution started as a marketing agency in Mbombela and became an AI and software company. Meet the team behind the systems.', '/about'),
  component: About,
});

function About() {
  return <Page menu="/about" className="about">
    <section className="hero solo"><div><h1>From marketing agency to AI and software company</h1></div></section>
    <section className="list"><h2>Our story</h2><div className="prose">
      <p>Nexus Solution was started a few years back by Nkosana Mpinga and MJ Mokoena. We began as a marketing agency, but quickly saw that what held most businesses back wasn&apos;t a lack of customers. It was the systems behind them: manual admin, scattered information and processes that couldn&apos;t keep up.</p>
      <p>So we moved into building: first automations and CRMs, then custom software and AI agents, and now our own SaaS products. Today we design, build and run the technology businesses operate on. Our marketing roots live on as a separate service.</p>
      <p>We are based in Mbombela, Mpumalanga, and have built systems for more than five industries.</p></div></section>
    <Values />
    <section className="sect"><h2>The people behind the systems</h2><Directors /><ul className="crew">{team.slice(2).map(([name, role]) => <li key={name}><Name>{name}</Name><p>{role}</p></li>)}</ul></section>
    <Talk />
  </Page>;
}
