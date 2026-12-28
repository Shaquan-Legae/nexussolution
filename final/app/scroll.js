/* Scroll loop, menu and form. */
export default (() => {
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const mix = (a, b, t) => a + (b - a) * t;
  const soft = t => t * t * (3 - 2 * t);
  const part = (p, a, b) => soft(clamp((p - a) / (b - a)));   // 0 to 1 while p crosses a..b
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* One loop drives everything tied to the scroll. It follows with a short lag and stops once all have settled. */
  const acts = [];
  let raf = 0, last = 0;
  const goal = a => a.pinned
    ? clamp((scrollY - a.top) / a.len)
    : clamp((scrollY + innerHeight - a.top) / a.len);
  const measure = () => acts.forEach(a => {
    const r = a.el.getBoundingClientRect();
    a.top = r.top + scrollY;
    a.len = Math.max(1, a.pinned ? r.height - innerHeight : r.height + innerHeight);
  });
  const frame = now => {
    const k = last ? Math.min(4, (now - last) / 16.7) : 1; raf = 0;   // after a rest the first step is a normal one, not a jump
    let busy = false;
    for (const a of acts) {
      const d = goal(a) - a.p;
      if (a.fresh || Math.abs(d) * a.len < .5) { if (a.fresh || d) { a.p += d; a.fresh = false; a.draw(a.p); } }
      else { a.p += d * (1 - Math.pow(1 - .14, k)); a.draw(a.p); busy = true; }
    }
    last = busy ? now : 0;
    if (busy) kick();
  };
  const kick = () => { if (!raf) { raf = requestAnimationFrame(frame); } };
  const add = (el, draw, pinned) => { acts.push({ el, draw, pinned, p: 0, fresh: true }); measure(); kick(); };
  addEventListener('scroll', kick, { passive: true });
  new ResizeObserver(() => { measure(); acts.forEach(a => a.fresh = true); kick(); }).observe(document.body);

  /* pin(el, draw): el is tall with a sticky child, p runs 0 to 1 while it is stuck.
     pass(el, draw): p runs 0 to 1 while el crosses the window. */
  const pin = (el, draw) => add(el, draw, true), pass = (el, draw) => add(el, draw, false);
  const pinAt = (el, p) => { const r = el.getBoundingClientRect(); scrollTo({ top: r.top + scrollY + p * (r.height - innerHeight), behavior: calm ? 'auto' : 'smooth' }); };

  // Runs fn once, when el is well inside the window.
  const once = (el, fn, at = .35) => new IntersectionObserver((e, o) => e.some(x => x.isIntersecting) && (o.disconnect(), fn()), { threshold: at }).observe(el);

  // Wraps each word so it can move on its own. The text stays readable as a sentence.
  const words = el => {
    let i = 0;
    const walk = n => [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const f = document.createDocumentFragment();
        c.data.split(/(\s+)/).forEach(t => { if (!t.trim()) return f.append(t); const s = document.createElement('span'); s.className = 'w'; s.style.setProperty('--i', i++); s.textContent = t; f.append(s); });
        c.replaceWith(f);
      } else walk(c);
    });
    walk(el); return $$('.w', el);
  };

  /* Menu: the header links move into a dialog on small screens. */
  const nav = $('.top nav');
  if (nav) {
    const open = Object.assign(document.createElement('button'), { className: 'mb', type: 'button', textContent: 'Menu' });
    const menu = Object.assign(document.createElement('dialog'), { className: 'menu', innerHTML: '<form method="dialog"><button class="mb">Close</button></form>' });
    menu.setAttribute('aria-label', 'Menu');
    menu.append($('ul', nav).cloneNode(true), $('.top > .btn').cloneNode(true));
    nav.after(open); document.body.append(menu); root.classList.add('has-menu');
    open.onclick = () => menu.showModal();
    menu.onclick = e => e.target.closest('a') && menu.close();

    const links = $$('a', nav), spots = links.map(a => $(a.hash)).filter(Boolean);
    const mark = id => links.forEach(a => a.hash === '#' + id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) mark(e.target.id); else if (links.some(a => a.ariaCurrent && a.hash === '#' + e.target.id)) mark(''); }), { rootMargin: '-45% 0px -54%' });
    spots.forEach(s => { s.tabIndex = -1; seen.observe(s); });
  }

  /* Form: errors show after a field was used, in text and to screen readers. */
  const form = $('.call');
  if (form) {
    const say = Object.assign(document.createElement('p'), { className: 'vh' }); say.setAttribute('aria-live', 'polite'); document.body.append(say);
    const sync = (el, aloud) => {
      if (!el.dataset?.error) return;
      const bad = el.matches(':user-invalid');
      if (aloud && bad && el.ariaInvalid !== 'true') setTimeout(() => say.textContent = $('#' + el.dataset.error).textContent, 500);
      el.setAttribute('aria-invalid', bad);
      bad ? el.setAttribute('aria-describedby', el.dataset.error) : el.removeAttribute('aria-describedby');
    };
    form.noValidate = true;
    $$('[data-error]', form).forEach(el => sync(el));
    form.addEventListener('blur', e => sync(e.target, true), true);
    form.addEventListener('input', e => sync(e.target));
    form.addEventListener('submit', e => {
      e.preventDefault();
      const bad = $$('[data-error]', form).filter(el => { sync(el); return !el.checkValidity(); })[0];
      if (bad) return bad.focus();
      // shortcut: the visitor's own email app sends the enquiry, replace with a server action once an inbox service or CRM is chosen
      const { need, name, tel } = Object.fromEntries(new FormData(form));
      location.href = `mailto:support@nexussolution.cloud?subject=${encodeURIComponent('Discovery call: ' + name)}&body=${encodeURIComponent(`Name: ${name}\nPhone: ${tel}\nWhere we are stuck: ${need}`)}`;
      $('.note', form).textContent = 'Your email app is opening. Press send there and we will phone you to set a time.';
      form.dispatchEvent(new CustomEvent('sent', { bubbles: true }));
    });
  }
  return { calm, clamp, mix, soft, part, $, $$, pin, pass, pinAt, once, words, kick };
})();
