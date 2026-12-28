import { createFileRoute } from '@tanstack/react-router';
import Motion from '../components/motion';
import { Contact, Footer, Header, MoreClients, Name, Result, Shot, Values } from '../components/parts';
import { clients, head, services, steps, team } from '../content';

export const Route = createFileRoute('/')({
  head: () => head('Nexus Solution: AI and software company in Mbombela', 'Nexus Solution is an AI and software company. We build custom software, AI automation and our own SaaS products.', ''),
  component: Home,
});

// A phone on its side is too short for the road, so it gets the plain page. The animated layout is set before the first paint, so nothing flashes. If the scripts fail, the plain page comes back.
const first = `{const d=document.documentElement;if(!matchMedia('(prefers-reduced-motion: reduce), (max-height: 480px)').matches){d.classList.add('go');addEventListener('load',()=>setTimeout(()=>d.classList.contains('up')||d.classList.remove('go'),5000))}}`;

const company = {
  '@context': 'https://schema.org', '@type': 'Organization', name: 'Nexus Solution', url: 'https://nexussolution.cloud', email: 'support@nexussolution.cloud',
  address: { '@type': 'PostalAddress', addressLocality: 'Mbombela', addressRegion: 'Mpumalanga', addressCountry: 'ZA' },
};

function Home() {
  return <>
<script dangerouslySetInnerHTML={{ __html: first }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(company) }} />
<canvas id="road" aria-hidden="true"></canvas>
<Header />
<main id="main">

<section className="ride clear"><div className="pin"><div className="head"><h1>We build the systems businesses run on.</h1><div><p className="big">Nexus Solution is an AI and software company. We build custom software, AI automation and our own SaaS products.</p><a className="btn" href="#contact">Book a discovery call</a></div></div>
<div className="ask"><h2 id="ask">Where are you stuck?</h2><ul aria-labelledby="ask">
<li><button type="button" className="sg" data-k="0" data-need="Information is scattered"><svg className="arw" viewBox="0 0 48 48" aria-hidden="true"><path d="M36 43V27a9 9 0 0 0-9-9H9M19 7 8 18l11 11" /></svg><span>Information is scattered</span></button></li>
<li><button type="button" className="sg" data-k="0" data-need="Processes can't keep up"><svg className="arw" viewBox="0 0 48 48" aria-hidden="true"><path d="M36 43V27a9 9 0 0 0-9-9H9M19 7 8 18l11 11" /></svg><span>Processes can't keep up</span></button></li>
<li><button type="button" className="sg" data-k="1" data-need="Too much manual admin"><svg className="arw" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 43V7M10 20 24 6l14 14" /></svg><span>Too much manual admin</span></button></li>
<li><button type="button" className="sg" data-k="2" data-need="We need more customers"><svg className="arw" viewBox="0 0 48 48" aria-hidden="true"><path d="M12 43V27a9 9 0 0 1 9-9h18M29 7l11 11-11 11" /></svg><span>We need more customers</span></button></li></ul></div></div>
<div id="services"></div>
<div className="three">
{services.map(s => <article className="stop" tabIndex={-1} key={s.slug}><h2><span className="nm">{s.name}</span>{s.title}</h2><p>{s.text}</p><a className="more" href={`/services/${s.slug}`}>More about {s.name}</a><img src={`/assets/${s.image}`} alt={s.alt} width="1600" height="800" loading="lazy" /></article>)}
<div className="stops" role="group" aria-label="Go to a service"><span>Use one, or combine them.</span></div></div></section>

<section className="work lit" id="work"><div className="pin"><h2>Systems at work</h2>
{clients.map(c => <article className="lock" style={{ '--c': c.colour }} key={c.slug}><div className="L1"><Shot client={c} /></div><div className="mid" data-logo={c.logo}><Result of={c.results[0]} /></div>
<div className="L2"><div className="say"><h3><a href={`/work/${c.slug}`}>{c.name}</a></h3><p>{c.text}</p></div><ul>{c.results.slice(1).map(r => <li key={r[1]}><Result of={r} /></li>)}</ul></div></article>)}
<ul className="pick" aria-label="Clients"></ul></div></section>

<MoreClients />

<section className="cge" id="contractors"><div className="duo"><h2>The Contractor Growth Engine</h2><p className="big">Four parts in one system that turns enquiries into booked jobs. Built for premium contractors.</p></div>
<div className="merge"><svg aria-hidden="true"></svg><ul><li>Paid ads</li><li>AI Smart Website</li><li>AI lead follow-up</li><li>Database reactivation</li></ul><div className="sg">Booked jobs</div></div>
<div className="duo low"><ul className="pills"><li className="pill">Once-off setup fee</li><li className="pill">Then pay per lead</li><li className="pill">You own the system</li></ul><div><a className="btn alt" href="/contractor-growth-engine">See the Growth Engine</a></div></div></section>

<section className="drive clear" id="process"><div className="pin"><h2>How a project runs</h2><ol className="sgs">
{steps.map(([name, text], i) => <li className="sg" key={name}><span className="num">0{i + 1}</span><h3>{name}</h3><p>{text}</p></li>)}</ol><div className="stops" role="group" aria-label="Go to a step"></div></div></section>

<section className="story" id="about"><h2>From marketing agency to AI and software company</h2><div className="trip"><svg aria-hidden="true"></svg><ol>
<li><h3>We began as a marketing agency</h3><p>Nexus Solution was started a few years back by Nkosana Mpinga and MJ Mokoena.</p></li><li><h3>The problem was the systems</h3><p>What held most businesses back wasn't a lack of customers. It was manual admin, scattered information and processes that couldn't keep up.</p></li><li><h3>So we moved into building</h3><p>First automations and CRMs, then custom software and AI agents, and now our own SaaS products.</p></li><li><h3>Today we run the technology</h3><p>We design, build and run the technology businesses operate on. Our marketing roots live on as a separate service, for businesses that want more customers.</p></li></ol></div></section>

<Values />

<section className="team"><div className="hd"><h2>The people behind the systems</h2></div><ul className="cred">{team.map(([name, role]) => <li key={name}><Name>{name}</Name><p>{role}</p></li>)}</ul></section>

<Contact />
</main>
<Footer />
<Motion />
  </>;
}
