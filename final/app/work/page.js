import { clients } from '../content';
import { Cases, MoreClients, Page, Talk } from '../parts';

export const metadata = { title: 'Work', description: 'Systems, websites and growth work that Nexus Solution has built for its clients, with their results.', alternates: { canonical: '/work' } };

export default function Work() {
  return <Page menu="/work">
    <section className="hero solo"><div><h1>Systems our clients run on</h1><p className="big">Real clients, and what the work did for them.</p></div></section>
    <section className="sect show"><h2 className="vh">Client work</h2><Cases of={clients} /></section>
    <MoreClients />
    <Talk />
  </Page>;
}
