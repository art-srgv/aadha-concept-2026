(() => {
  'use strict';
  const doc = document;
  const html = doc.documentElement;
  const mq = matchMedia('(max-width: 767px)');
  const mqMenu = matchMedia('(max-width: 1120px)');   
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const NS = 'http://www.w3.org/2000/svg';
  const anyUse = doc.querySelector('svg use');
  const SPRITE = `${anyUse ? anyUse.getAttribute('href').split('#')[0].split('?')[0] : 'shared/icons.svg'}?v=5`;
  const icon = (id, size) => {
    const s = doc.createElementNS(NS, 'svg');
    s.setAttribute('class', size ? `ic ic-${size}` : 'ic');
    s.setAttribute('aria-hidden', 'true');
    const u = doc.createElementNS(NS, 'use');
    u.setAttribute('href', `${SPRITE}#${id}`);
    s.append(u);
    return s;
  };
  const el = (tag, cls, text) => {
    const e = doc.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  const hide = e => { e.setAttribute('aria-hidden', 'true'); return e; };
  let uid = 0;
  const idFor = (e, base) => { if (!e.id) e.id = `${base}-${++uid}`; return e.id; };
  const stack = [];          
  let inerted = [];          
  const KEEP = 'script, style, template, link, meta, [aria-live], [role="status"], [role="alert"]';
  const canPop = typeof HTMLElement !== 'undefined' && typeof HTMLElement.prototype.showPopover === 'function';
  const top = () => (stack.length ? stack[stack.length - 1].el : null);
  const isOpen = e => stack.some(s => s.el === e);
  const applyInert = () => {
    inerted.forEach(e => { e.inert = false; });
    inerted = [];
    const t = top();
    if (!t) return;
    for (let n = t; n.parentElement && n !== doc.body; n = n.parentElement) {
      for (const s of n.parentElement.children) {
        if (s === n || s.inert || s.matches(KEEP)) continue;
        s.inert = true;
        inerted.push(s);
      }
    }
  };
  const focusables = root => [...root.querySelectorAll('a[href], button, input, select, textarea, summary, [tabindex]')]
    .filter(x => x.tabIndex >= 0 && !x.disabled && !x.closest('[inert]') && x.getClientRects().length
      && getComputedStyle(x).visibility !== 'hidden');
  const lock = () => {
    html.style.setProperty('--sbw', `${Math.max(0, innerWidth - html.clientWidth)}px`);
    html.classList.add('has-sheet');
  };
  const intoTopLayer = e => {
    clearTimeout(e._sheetTimer);
    if (!canPop) return;
    if (!e.hasAttribute('popover')) e.setAttribute('popover', 'manual');
    try { if (!e.matches(':popover-open')) e.showPopover(); } catch (err) {  }
  };
  const outOfTopLayer = e => {
    clearTimeout(e._sheetTimer);
    e._sheetTimer = setTimeout(() => {
      if (e.classList.contains('is-open')) return;
      if (canPop) { try { if (e.matches(':popover-open')) e.hidePopover(); } catch (err) {  } }
      e.removeAttribute('popover');
      e.style.zIndex = '';
    }, reduced.matches ? 0 : 260);
  };
  const setExpanded = (opener, v) => {
    if (opener && opener.hasAttribute && opener.hasAttribute('aria-expanded')) opener.setAttribute('aria-expanded', v);
  };
  const open = (e, opts = {}) => {
    if (!e || isOpen(e)) return;
    const entry = { el: e, opener: opts.opener || doc.activeElement, onClose: opts.onClose || null };
    stack.push(entry);
    if (stack.length === 1) lock();
    e.style.zIndex = String(60 + stack.length);   
    intoTopLayer(e);
    void e.offsetWidth;                           
    e.classList.add('is-open');
    applyInert();
    setExpanded(entry.opener, 'true');
    const f = opts.focus || e.querySelector('[data-sheet-focus]') || e.querySelector('.sheet__x') || focusables(e)[0];
    if (f) f.focus({ preventScroll: true });
    e.dispatchEvent(new CustomEvent('sheet:open', { bubbles: true }));
  };
  const close = (e, opts = {}) => {
    const i = stack.findIndex(s => s.el === e);
    if (i < 0) return;
    while (stack.length > i + 1) close(top(), { returnFocus: false });
    const [entry] = stack.splice(i, 1);
    e.classList.remove('is-open');
    outOfTopLayer(e);
    applyInert();
    if (!stack.length) html.classList.remove('has-sheet');
    setExpanded(entry.opener, 'false');
    if (entry.onClose) entry.onClose();
    if (opts.returnFocus !== false && entry.opener && entry.opener.isConnected && entry.opener.focus) {
      entry.opener.focus({ preventScroll: true });
    }
  };
  const closeAll = () => { while (stack.length) close(top(), { returnFocus: false }); };
  doc.addEventListener('keydown', ev => {
    const t = top();
    if (!t || ev.defaultPrevented) return;
    if (ev.key === 'Escape') { ev.preventDefault(); close(t); return; }
    if (ev.key !== 'Tab') return;
    const f = focusables(t);
    if (!f.length) { ev.preventDefault(); return; }
    const first = f[0];
    const last = f[f.length - 1];
    const a = doc.activeElement;
    if (!t.contains(a) || !f.includes(a)) { ev.preventDefault(); (ev.shiftKey ? last : first).focus(); }
    else if (ev.shiftKey && a === first) { ev.preventDefault(); last.focus(); }
    else if (!ev.shiftKey && a === last) { ev.preventDefault(); first.focus(); }
  });
  doc.addEventListener('click', ev => {
    const t = top();
    if (!t) return;
    const x = ev.target instanceof Element ? ev.target.closest('[data-sheet-close]') : null;
    if (x && t.contains(x)) { ev.preventDefault(); close(t); return; }
    if (ev.target instanceof Node && !t.contains(ev.target)) {
      ev.preventDefault();
      ev.stopPropagation();
      close(t);
    }
  }, true);
  const make = ({ kind = 'bottom', title = '', label = '', id = '', cls = '' }) => {
    const s = el('div', `sheet sheet--${kind}${cls ? ` ${cls}` : ''}`);
    if (id) s.id = id;
    s.setAttribute('role', 'dialog');
    s.setAttribute('aria-modal', 'true');
    const head = el('div', 'sheet__head');
    if (kind === 'bottom') head.append(hide(el('span', 'sheet__grab')));
    const x = el('button', 'sheet__x');
    x.type = 'button';
    x.setAttribute('data-sheet-close', '');
    x.setAttribute('aria-label', 'Close');
    x.append(icon('i-close'));
    head.append(x);
    if (title) {
      const t = el('h2', 'sheet__title', title);
      s.setAttribute('aria-labelledby', idFor(t, 'sheet-t'));
      head.append(t);
    } else if (label) s.setAttribute('aria-label', label);
    s.append(head);
    return s;
  };
  const api = {
    phone: mq,
    isPhone: () => mq.matches,
    sprite: SPRITE,
    icon,
    sheet: { open, close, closeAll, isOpen, top, make },
  };
  window.AadhaShell = api;
  const header = doc.querySelector('header.top');
  const parts = {};
  const buildMenu = () => {
    if (!header || parts.menu) return;
    const row = header.querySelector('.top__in') || header;
    const burger = el('button', 'burger menu-only');
    burger.type = 'button';
    burger.setAttribute('aria-label', 'Menu');
    burger.setAttribute('aria-haspopup', 'dialog');
    burger.setAttribute('aria-expanded', 'false');
    burger.append(icon('i-menu'));
    row.prepend(burger);
    const menu = make({ kind: 'left', label: 'Menu', id: 'menu-sheet', cls: 'msheet menu-only' });
    burger.setAttribute('aria-controls', menu.id);
    const logo = header.querySelector('.logo');
    if (logo) {
      const l = logo.cloneNode(true);
      l.classList.add('msheet__logo');
      menu.querySelector('.sheet__head').append(l);
    }
    const body = el('div', 'msheet__body');
    const nav = header.querySelector('.nav');
    if (nav) {
      const list = el('nav', 'msheet__nav');
      list.setAttribute('aria-label', nav.getAttribute('aria-label') || 'Main');
      nav.querySelectorAll('a').forEach(a => {
        const i = el('a', 'msheet__i', a.textContent.trim());
        i.href = a.getAttribute('href') || '#';
        if (a.classList.contains('on') || a.getAttribute('aria-current')) {
          i.classList.add('on');
          i.setAttribute('aria-current', a.getAttribute('aria-current') || 'page');
          i.setAttribute('data-sheet-focus', '');
        }
        list.append(i);
      });
      body.append(list);
    }
    const acc = el('div', 'msheet__acc');
    const msg = header.querySelector('.iconbtn');
    if (msg) {
      const m = el('a', 'msheet__i msheet__i--ic');
      m.href = msg.getAttribute('href') || '#';
      const n = msg.querySelector('.count');
      m.setAttribute('aria-label', msg.getAttribute('aria-label') || 'Messages');
      m.append(icon('i-mail', 18), el('span', 'msheet__l', (msg.getAttribute('aria-label') || 'Messages').split(',')[0]));
      if (n) m.append(hide(el('span', 'count', n.textContent.trim())));
      acc.append(m);
    }
    const me = header.querySelector('.me');
    if (me) {
      const a = el('a', 'msheet__me');
      a.href = me.getAttribute('href') || '#';
      const ava = me.querySelector('.ava');
      const txt = el('span', 'msheet__who');
      const b = me.querySelector('.me__txt b');
      const sm = me.querySelector('.me__txt small');
      if (b) txt.append(el('b', '', b.textContent.trim()));
      if (sm) txt.append(el('small', '', sm.textContent.trim()));
      a.append(hide(el('span', 'ava', ava ? ava.textContent.trim() : '')), txt);
      acc.append(a);
    }
    const ai = doc.querySelector('.askai');
    if (ai) {
      const b = el('button', 'msheet__i msheet__i--ic');
      b.type = 'button';
      b.append(icon('i-spark', 18), el('span', 'msheet__l', ai.getAttribute('aria-label') || 'Ask AI'));
      b.addEventListener('click', () => { close(menu, { returnFocus: false }); ai.click(); burger.focus({ preventScroll: true }); });
      acc.append(b);
    }
    if (acc.children.length) body.append(acc);
    menu.append(body);
    doc.body.append(menu);
    burger.addEventListener('click', () => (isOpen(menu) ? close(menu) : open(menu, { opener: burger })));
    menu.addEventListener('click', e => {
      if (e.target instanceof Element && e.target.closest('a[href]') && isOpen(menu)) close(menu);
    });
    html.classList.add('has-menu');
    parts.menu = { burger, menu, undo: () => {
      close(menu, { returnFocus: false });
      burger.remove();
      menu.remove();
      html.classList.remove('has-menu');
    } };
  };
  const buildSearch = () => {
    const form = doc.querySelector('form.search:not([data-shell-skip])');
    if (!form || parts.search) return;
    const sheet = make({ kind: 'full', title: 'Search', id: 'search-sheet', cls: 'ssheet' });
    const clear = el('button', 'sheet__act', 'Clear');
    clear.type = 'button';
    const shead = sheet.querySelector('.sheet__head');
    shead.classList.add('phone-only');
    shead.append(clear);
    const sum = el('button', 'ssum phone-only');
    sum.type = 'button';
    sum.setAttribute('aria-haspopup', 'dialog');
    sum.setAttribute('aria-expanded', 'false');
    sum.setAttribute('aria-controls', sheet.id);
    const sumV = el('span', 'ssum__v');
    const sumTxt = el('span', 'ssum__txt');
    sumTxt.append(el('span', 'ssum__t', 'Where to?'), sumV);
    sum.append(icon('i-search'), sumTxt);
    form.before(sum, sheet);
    sheet.append(form);
    const go = form.querySelector('.go');
    const foot = el('div', 'sheet__foot');
    if (go) { go.before(foot); foot.append(go); }
    const fields = () => [...form.querySelectorAll('.f')];
    const txt = (f, s) => { const n = f && f.querySelector(s); return n ? n.textContent.replace(/\s+/g, ' ').trim() : ''; };
    const span = (a, b) => {
      const da = a.replace(/\s*'\d+$/, '').split(' ');
      const db = b.replace(/\s*'\d+$/, '').split(' ');
      if (da.length < 2 || db.length < 2) return [a, b].filter(Boolean).join('-');
      return da[1] === db[1] ? `${da[0]}-${db[0]} ${db[1]}` : `${da[0]} ${da[1]}-${db[0]} ${db[1]}`;
    };
    const summary = () => {
      const f = fields();
      if (f.length < 5) return f.map(x => txt(x, '.f__v')).filter(Boolean).join(', ');
      const party = txt(f[3], '.f__v').split(' · ').filter(p => p !== '1 room');
      const kids = txt(f[3], '.f__h').split(' · ')[0];
      if (/^\d/.test(kids)) party.push(kids);
      return [txt(f[0], '.f__v'), span(txt(f[1], '.f__v'), txt(f[2], '.f__v')), ...party, txt(f[4], '.f__v')].filter(Boolean).join(', ');
    };
    const tabs = () => [...form.querySelectorAll('[role="tab"]')];
    const snapshot = () => fields().map(f => `${txt(f, '.f__v')}|${txt(f, '.f__h')}`).join('/')
      + `/${(tabs().find(t => t.getAttribute('aria-selected') === 'true') || {}).id || ''}`;
    const initial = snapshot();
    const DOT = '·';
    const fit = () => {
      if (!isOpen(sheet)) return;
      fields().forEach(f => {
        const v = f.querySelector('.f__v');
        const h = f.querySelector('.f__h');
        if (!v || !h) return;
        const dots = v.textContent.includes(DOT) && h.textContent.includes(DOT);
        f.classList.remove('is-stack');
        const cut = v.scrollWidth > v.clientWidth + 0.5 || h.scrollWidth > h.clientWidth + 0.5;
        f.classList.toggle('is-stack', dots || cut);
      });
    };
    let frame = 0;
    const render = () => {
      frame = 0;
      const v = summary();
      if (sumV.textContent !== v) sumV.textContent = v;
      clear.setAttribute('aria-disabled', snapshot() === initial ? 'true' : 'false');
      fit();
    };
    const watch = new MutationObserver(() => { if (!frame) frame = requestAnimationFrame(render); });
    watch.observe(form, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['aria-selected'] });
    render();
    sheet.addEventListener('sheet:open', fit);
    const onResize = () => { if (isOpen(sheet)) fit(); };
    addEventListener('resize', onResize);
    clear.addEventListener('click', () => {
      if (clear.getAttribute('aria-disabled') === 'true') return;
      form.dispatchEvent(new CustomEvent('search:clear', { bubbles: true }));
      const t = tabs();
      if (t[0] && t[0].getAttribute('aria-selected') !== 'true') t[0].click();
      render();
    });
    sum.addEventListener('click', () => open(sheet, { opener: sum }));
    const onSubmit = () => { if (isOpen(sheet)) close(sheet, { returnFocus: false }); };
    form.addEventListener('submit', onSubmit, true);
    parts.search = { sheet, sum, form, undo: () => {
      close(sheet, { returnFocus: false });
      watch.disconnect();
      removeEventListener('resize', onResize);
      fields().forEach(f => f.classList.remove('is-stack'));
      form.removeEventListener('submit', onSubmit, true);
      if (go) foot.before(go);
      foot.remove();
      sheet.before(form);
      sum.remove();
      sheet.remove();
    } };
  };
  const buildFooter = () => {
    if (parts.foot) return;
    const undo = [];
    [...doc.querySelectorAll('.foot .foot__col')].forEach(col => {
      const t = col.querySelector('.foot__t');
      const list = col.querySelector('.foot__links');
      if (!t || !list) return;
      const label = t.textContent.trim();
      const b = el('button', 'foot__tb');
      b.type = 'button';
      b.setAttribute('aria-expanded', 'false');
      b.setAttribute('aria-controls', idFor(list, 'foot-l'));
      const chev = icon('i-down', 18);
      chev.classList.add('phone-only');
      b.append(el('span', '', label), chev);
      t.replaceChildren(b);
      b.addEventListener('click', () => {
        const on = !col.classList.contains('is-open');
        col.classList.toggle('is-open', on);
        b.setAttribute('aria-expanded', on ? 'true' : 'false');
      });
      undo.push(() => { t.textContent = label; col.classList.remove('is-open'); });
    });
    parts.foot = { undo: () => undo.forEach(f => f()) };
  };
  const applyHash = () => {
    const h = location.hash;
    let want = null;
    if (h === '#menu' && mqMenu.matches && parts.menu) want = [parts.menu.menu, parts.menu.burger];
    else if (h === '#search' && mq.matches && parts.search) want = [parts.search.sheet, parts.search.sum];
    if (!want || top() === want[0]) return;
    closeAll();
    open(want[0], { opener: want[1], onClose: () => { if (location.hash === h) history.replaceState(null, '', location.pathname + location.search); } });
  };
  const undoPart = k => { if (parts[k]) { parts[k].undo(); delete parts[k]; } };
  const sync = () => {
    if (mqMenu.matches) buildMenu();
    if (mq.matches) {
      buildSearch();
      buildFooter();
      html.classList.add('has-shell');
    } else {
      undoPart('search');
      undoPart('foot');
      html.classList.remove('has-shell');
    }
    if (!mqMenu.matches) {
      closeAll();
      undoPart('menu');
    }
  };
  sync();
  const onChange = () => { sync(); applyHash(); };
  mq.addEventListener('change', onChange);
  mqMenu.addEventListener('change', onChange);
  addEventListener('hashchange', applyHash);
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', applyHash, { once: true });
  else applyHash();
})();
