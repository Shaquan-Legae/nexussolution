import { Fragment } from 'react';
import { email, nav, steps } from '../content';
import Motion from './motion';

const Logo = () => <a className="logo" href="/"><svg viewBox="0 0 182 182" aria-hidden="true"><path d="M64 0H182V117H123V59H64Z" /><path d="M0 64H59V123H118V181H0Z" /></svg><span>Nexus<span className="sol">Solution</span></span></a>;

// page: the menu item this page belongs to
export const Header = ({ page }) => <><a className="skip" href="#main">Skip to content</a>
<header className="top"><Logo />
<nav aria-label="Main"><ul>{nav.map(([href, name]) => <li key={href}><a href={href} aria-current={page === href ? 'page' : undefined}>{name}</a></li>)}</ul></nav><button className="mb" type="button">Menu</button>
<a className="btn" href="/contact">Book a discovery call</a></header></>;

export const Footer = () => <footer><div className="ft"><div><Logo /><p>Mbombela, Mpumalanga, South Africa</p></div>
<nav aria-label="Footer"><h2>Explore</h2><ul className="fl">{nav.map(([href, name]) => <li key={href}><a href={href}>{name}</a></li>)}<li><a href="/contact">Contact</a></li>
<li className="em"><a href={`mailto:${email}`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6.5h18v11H3zM3.5 7l8.5 6 8.5-6" /></svg>Email us</a></li></ul></nav></div>
<div className="fb"><p>© 2026 Nexus Solution</p><span><a href="/privacy">Privacy</a><a href="#top">Back to top</a></span></div></footer>;

export const Tick = () => <svg className="i" viewBox="0 0 24 24" aria-hidden="true"><path d="m4 12.5 5 5L20 6.5" /></svg>;
export const Result = ({ of: [figure, label] }) => <>{figure ? <b className="fig">{figure}</b> : <Tick />}{label}</>;
export const Shot = ({ client: c, eager }) => <div className={c.phone ? 'win ph' : 'win'}><img src={`/assets/${c.shot[0]}`} alt={c.alt} width={c.shot[1]} height={c.shot[2]} loading={eager ? undefined : 'lazy'} /></div>;

export const Values = () => <section className="stand"><h2>What we stand for</h2><ul className="steps">
<li><div><h3>Speed</h3><svg className="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4.5 13.5H12L11 22l8.5-11.5H12L13 2Z" /></svg></div><p>We move fast and never leave clients waiting.</p></li>
<li><div><h3>Going further</h3><svg className="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1ZM12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2ZM9 12H4s.6-3 2-4c1.600-1.100 5 0 5 0M12 15v5s3-.6 4-2c1.100-1.600 0-5 0-5" /></svg></div><p>We lead with value and deliver more than we promised.</p></li>
<li><div><h3>Long-term partnerships</h3><svg className="i" viewBox="0 0 24 24" aria-hidden="true"><path d="m11 17 2 2a1.400 1.400 0 0 0 3-3M14 14l2.500 2.500a1.400 1.400 0 0 0 3-3l-3.900-3.900a3 3 0 0 0-4.200 0l-.9.9a1.400 1.400 0 0 1-3-3l2.800-2.800a5.800 5.800 0 0 1 7-.9l.5.3a2 2 0 0 0 1.400.2L21 4M21 3l1 11h-2M3 3 2 14l6.500 6.500a1.400 1.400 0 0 0 3-3M3 4h8" /></svg></div><p>We don't build and disappear. We support, maintain and improve what we build.</p></li></ul></section>;

export const MoreClients = () => <section className="rest"><h2>More of our clients and partners</h2><ul className="also"><li><img src="/assets/logo-goldenpalms.jpg" alt="Golden Palms Beach Resort" width="428" height="178" loading="lazy" /></li><li><img src="/assets/logo-lethuhambo.jpg" alt="Lethuhambo Transport" width="386" height="228" loading="lazy" /></li><li><img src="/assets/logo-cupboardcentre.jpg" alt="Cupboard Centre" width="471" height="119" loading="lazy" /></li><li><img src="/assets/logo-powergenie.jpg" alt="The Power Genie" width="263" height="231" loading="lazy" /></li></ul></section>;

export const Directors = () => <div className="who"><div><img src="/assets/nkosana.jpg" alt="Nkosana Mpinga" width="496" height="514" loading="lazy" /><p><b>Nkosana Mpinga</b>Director, clients and marketing<br /><a href="tel:+27722281905">+27 72 228 1905</a></p></div><div><img src="/assets/mj.jpg" alt="Moketsi Jayson (MJ) Mokoena" width="496" height="514" loading="lazy" /><p><b>MJ Mokoena</b>Director, operations and technical<br /><a href="tel:+27791114746">+27 79 111 4746</a></p></div></div>;

export const Contact = ({ title: Title = 'h2' }) => <section className="end clear" id="contact"><div className="lft"><Title className="h2">Let's build together.</Title>
<Directors /></div>
<div className="last"><form className="call sg"><div className="fd"><label htmlFor="f-need">Where are you stuck?</label><select id="f-need" name="need"><option>Too much manual admin</option><option>Information is scattered</option><option>Processes can't keep up</option><option>We need more customers</option><option>Something else</option></select></div>
<div className="fd"><label htmlFor="f-name">Your name</label><input id="f-name" name="name" autoComplete="name" enterKeyHint="next" maxLength={100} required pattern=".*\S.*" data-error="e-name" /><p className="er" id="e-name">Please fill in your name.</p></div>
<div className="fd"><label htmlFor="f-tel">Phone number</label><input id="f-tel" name="tel" type="tel" autoComplete="tel" enterKeyHint="send" required pattern="\s*\+?([\s\(\)\-]*[0-9]){9,15}\s*" data-error="e-tel" /><p className="er" id="e-tel">Please fill in a phone number we can call, like 072 228 1905.</p></div>
<button className="btn">Book a discovery call</button><p className="note" role="status">We will phone you to set a time.</p><p className="fine">We use your details only to reply. <a href="/privacy">Privacy notice</a></p></form><div className="feet" aria-hidden="true"><i></i><i></i></div></div></section>;

/* Parts of the inner pages */

export const Bill = ({ service: s, eager }) => <figure className="bill"><span className="nm" aria-hidden="true">{s.name}</span><img src={`/assets/${s.image}`} alt={s.alt} width="1600" height="800" loading={eager ? undefined : 'lazy'} /><div className="feet" aria-hidden="true"><i /><i /><i /><i /></div></figure>;

// Each letter pours out on its own: --i is its place in the name, --t the same from 0 to 1. Screen readers get the whole name.
export const Name = ({ children: name }) => {
  let i = 0;
  return <b><span className="vh">{name}</span><span aria-hidden="true">{name.split(' ').map((word, k) => <Fragment key={k}>{k > 0 && ' '}<span className="wd">{[...word].map(c => { const n = i++; return <i key={n} style={{ '--i': n + k, '--t': +(n / name.length).toFixed(2) }}>{c}</i>; })}</span></Fragment>)}</span></b>;
};

export const Cases = ({ of }) => <ul className="cases">{of.map(c => <li key={c.slug}><a href={`/work/${c.slug}`}><div className="panel" style={{ '--c': c.colour }}><Shot client={c} /></div><div className="cap"><h3>{c.name}</h3><p>{c.text}</p><div className="top1"><Result of={c.results[0]} /></div></div></a></li>)}</ul>;

export const Steps = () => <section className="how"><h2>How a project runs</h2><ol>{steps.map(([name, text], i) => <li key={name}><span className="num">0{i + 1}</span><div><h3>{name}</h3><p>{text}</p></div></li>)}</ol></section>;

export const Talk = ({ title = "Let's build together." }) => <section className="talk"><h2>{title}</h2><a className="btn" href="/contact">Book a discovery call</a></section>;

export const Page = ({ menu, className = '', children }) => <><Header page={menu} /><main id="main" className={`page ${className}`}>{children}</main><Footer /><Motion home={false} /></>;
