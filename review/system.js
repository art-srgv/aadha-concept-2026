(() => {
  'use strict';
  const doc = document;
  const live = doc.getElementById('live');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const say = msg => {
    if (!live) return;
    live.textContent = '';
    setTimeout(() => { live.textContent = msg; }, 60);
  };
  const isMac = /Mac|iPhone|iPad/.test((navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '');
  doc.querySelectorAll('[data-copy]').forEach(b => {
    const src = doc.getElementById(b.dataset.copy);
    const label = b.querySelector('[data-copy-l]');
    let timer = 0;
    b.addEventListener('click', async () => {
      if (!src || !label) return;
      let ok = false;
      try {
        await navigator.clipboard.writeText(src.textContent);
        ok = true;
      } catch (e) {
        const r = doc.createRange();
        r.selectNodeContents(src);
        const s = getSelection();
        s.removeAllRanges();
        s.addRange(r);
      }
      label.textContent = ok ? 'Copied' : 'Selected';
      say(ok ? 'The tokens are copied' : `The tokens are selected, copy them with ${isMac ? 'Command C' : 'Control C'}`);
      clearTimeout(timer);
      timer = setTimeout(() => { label.textContent = 'Copy'; }, 2000);
    });
  });
  doc.addEventListener('click', e => {
    const t = e.target instanceof Element ? e.target : null;
    if (!t) return;
    if (t.closest('a[href="#"]')) e.preventDefault();
    if (!t.closest('.ds-content')) return;
    const tog = t.closest('button[aria-pressed], button[role="switch"]');
    if (!tog || tog.getAttribute('aria-disabled') === 'true') return;
    const attr = tog.hasAttribute('aria-pressed') ? 'aria-pressed' : 'aria-checked';
    tog.setAttribute(attr, String(tog.getAttribute(attr) !== 'true'));
  });
  const boxes = [...doc.querySelectorAll('.ds-wide-box, .ds-codebox__pre')];
  const fadeBox = box => {
    const scrolls = box.scrollWidth > box.clientWidth + 1;
    box.classList.toggle('has-more', scrolls && box.scrollLeft + box.clientWidth < box.scrollWidth - 1);
    if (scrolls) box.setAttribute('tabindex', '0'); else box.removeAttribute('tabindex');
  };
  boxes.forEach(box => box.addEventListener('scroll', () => fadeBox(box), { passive: true }));
  const rows = [...doc.querySelectorAll('.ds-filters')];
  const fadeRow = sc => {
    sc.classList.toggle('has-more', sc.scrollWidth - sc.clientWidth - sc.scrollLeft > 2);
    sc.classList.toggle('has-less', sc.scrollLeft > 2);
  };
  rows.forEach(sc => sc.addEventListener('scroll', () => fadeRow(sc), { passive: true }));
  const index = doc.querySelector('[data-index]');
  const row = index ? index.querySelector('ol') : null;
  const links = index ? [...index.querySelectorAll('a[href^="#"]')] : [];
  const secs = links.map(a => doc.getElementById(a.hash.slice(1))).filter(Boolean);
  const header = doc.querySelector('.top');
  const narrow = matchMedia('(max-width: 1279px)');
  const fade = () => {
    if (!row) return;
    const more = narrow.matches && row.scrollLeft + row.clientWidth < row.scrollWidth - 1;
    row.classList.toggle('has-more', more);
  };
  let cur = '';
  const setCur = id => {
    if (id === cur) return;
    cur = id;
    let on = null;
    links.forEach(a => {
      const is = a.hash.slice(1) === id;
      if (is) { a.setAttribute('aria-current', 'true'); on = a; } else a.removeAttribute('aria-current');
    });
    if (on && narrow.matches && row) {
      const li = on.parentElement;
      const pad = parseFloat(getComputedStyle(row).paddingLeft) || 0;
      row.scrollTo({ left: Math.max(0, li.offsetLeft - pad), behavior: reduced.matches ? 'auto' : 'smooth' });
    }
  };
  const pick = () => {
    if (!secs.length) return;
    const edge = narrow.matches ? index.getBoundingClientRect().bottom : (header ? header.getBoundingClientRect().bottom : 0);
    const line = edge + 32;
    let id = secs[0].id;
    for (const s of secs) if (s.getBoundingClientRect().top <= line) id = s.id;
    setCur(id);
  };
  let queued = false;
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; pick(); fade(); boxes.forEach(fadeBox); rows.forEach(fadeRow); });
  };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  addEventListener('load', queue);
  if (row) row.addEventListener('scroll', fade, { passive: true });
  narrow.addEventListener('change', () => { cur = ''; queue(); });
  queue();
})();
