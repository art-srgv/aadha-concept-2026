(() => {
  'use strict';
  const doc = document;
  const html = doc.documentElement;
  const $ = (s, r = doc) => r.querySelector(s);
  const $$ = (s, r = doc) => [...r.querySelectorAll(s)];
  const PHONE = matchMedia('(max-width: 767px)');
  const NARROW = matchMedia('(max-width: 1023px)');   
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const sheets = () => (PHONE.matches && window.AadhaShell ? window.AadhaShell.sheet : null);
  const el = (tag, cls, text) => {
    const e = doc.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  const money = v => '$' + Math.round(v).toLocaleString('en-US');
  const fold = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  const verb = n => (n === 1 ? 'matches' : 'match');
  const showingOf = n => (n === 0 ? 'Showing 0 of 0' : n === 1 ? 'Showing 1 of 1' : `Showing 1-${n} of ${n}`);
  const live = $('#live');
  const say = msg => {
    if (!live) return;
    live.textContent = '';
    setTimeout(() => { live.textContent = msg; }, 60);
  };
  doc.addEventListener('click', e => {
    if (e.target instanceof Element && e.target.closest('a[href="#"]')) e.preventDefault();
  });
  const retry = img => {
    const src = img.getAttribute('src');
    if (!src || img.dataset.retried) return;
    img.dataset.retried = '1';
    setTimeout(() => { img.src = src + (src.includes('?') ? '&' : '?') + 'retry=1'; }, 120);
  };
  doc.addEventListener('error', e => { if (e.target instanceof HTMLImageElement) retry(e.target); }, true);
  $$('img').forEach(img => { if (img.complete && !img.naturalWidth) retry(img); });
  const probe = $('.top .iconbtn use');
  const painted = () => { try { const b = probe.getBBox(); return b.width > 0 && b.height > 0; } catch (e) { return false; } };
  let iconTries = 0;
  const checkIcons = () => {
    if (!probe || painted() || iconTries >= 3) return;
    iconTries++;
    $$('use').forEach(u => {
      const h = u.getAttribute('href');
      const [file, id] = h.split('#');
      const base = file.replace(/[?&]r=\d+$/, '');
      const again = iconTries > 1 ? `${base}${base.includes('?') ? '&' : '?'}r=${iconTries}#${id}` : h;
      u.setAttribute('href', '');
      u.setAttribute('href', again);
    });
    setTimeout(checkIcons, 400);
  };
  if (doc.readyState === 'complete') setTimeout(checkIcons, 300);
  else addEventListener('load', () => setTimeout(checkIcons, 300), { once: true });
  const fitLine = p => {
    if (!p.clientWidth) return;
    const extra = $('[data-fit]', p);
    if (!extra) return;
    extra.classList.remove('is-off');
    p.classList.remove('is-short');
    const cs = getComputedStyle(p);
    const tall = cs.whiteSpace !== 'nowrap' && p.scrollHeight > 2 * parseFloat(cs.lineHeight) + 0.5;
    if (p.scrollWidth > p.clientWidth + 0.5 || tall) {
      extra.classList.add('is-off');
      if ($('.bk-alt', p)) p.classList.add('is-short');
    }
  };
  const onFit = [];
  const fitAll = () => { $$('[data-line]').forEach(fitLine); onFit.forEach(f => f()); };
  let fitQueued = false;
  const queueFit = () => {
    if (fitQueued) return;
    fitQueued = true;
    requestAnimationFrame(() => { fitQueued = false; fitAll(); });
  };
  addEventListener('resize', queueFit);
  if (doc.fonts) {
    Promise.all(['400 14px Figtree', '600 16px Figtree'].map(f => doc.fonts.load(f).catch(() => 0))).then(fitAll);
    doc.fonts.ready.then(fitAll);
    doc.fonts.addEventListener('loadingdone', queueFit);
  }
  if (doc.readyState === 'complete') fitAll();
  else addEventListener('load', fitAll, { once: true });
  fitAll();
  const isOff = t => t.getAttribute('aria-disabled') === 'true';
  const isOn = t => t.getAttribute('aria-selected') === 'true';
  const segment = (list, onSelect) => {
    const tabs = $$('[role="tab"]', list);
    const sync = () => tabs.forEach(t => { t.tabIndex = isOn(t) ? 0 : -1; });
    const select = (t, opts = {}) => {
      tabs.forEach(b => b.setAttribute('aria-selected', b === t ? 'true' : 'false'));
      sync();
      const panel = doc.getElementById(t.getAttribute('aria-controls') || '');
      if (panel) panel.setAttribute('aria-labelledby', t.id);
      if (opts.focus) t.focus();
      if (onSelect && !opts.silent) onSelect(t);
    };
    tabs.forEach(t => {
      t.addEventListener('click', () => { if (!isOff(t) && !isOn(t)) select(t); });
      t.addEventListener('keydown', e => {
        const on = tabs.filter(b => !isOff(b));
        if (!on.length) return;
        const at = on.indexOf(t);
        let to;
        if (e.key === 'ArrowRight') to = on[(at + 1) % on.length];
        else if (e.key === 'ArrowLeft') to = at < 0 ? on[on.length - 1] : on[(at - 1 + on.length) % on.length];
        else if (e.key === 'Home') to = on[0];
        else if (e.key === 'End') to = on[on.length - 1];
        else return;
        e.preventDefault();
        if (to && to !== t) select(to, { focus: true });
      });
    });
    const setOff = (t, off) => { t.setAttribute('aria-disabled', off ? 'true' : 'false'); };
    sync();
    return { tabs, select, setOff, current: () => tabs.find(isOn) };
  };
  const edgeFade = sc => {
    const upd = () => sc.classList.toggle('has-more', sc.scrollWidth - sc.clientWidth - sc.scrollLeft > 2);
    sc.addEventListener('scroll', upd, { passive: true });
    const ro = 'ResizeObserver' in window ? new ResizeObserver(upd) : null;
    if (ro) { ro.observe(sc); [...sc.children].forEach(c => ro.observe(c)); }
    upd();
    return () => { sc.removeEventListener('scroll', upd); if (ro) ro.disconnect(); sc.classList.remove('has-more'); };
  };
  $$('.bk-seg').forEach(edgeFade);
  if ($('[data-bookings]')) bookings();
  if ($('[data-tables]')) tables();
  function bookings() {
    const TODAY = Date.UTC(2026, 11, 2);
    const DAY = 864e5;
    const YEAR = 2026;
    const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const date = s => (s ? Date.parse(`${s}T00:00:00Z`) : NaN);
    const rows = $$('tr[data-row]');
    const groups = $$('[data-group]');
    const tool = $('.bk-tool');
    const q = $('[data-q]');
    const qx = $('[data-q-x]');
    const empty = $('[data-empty]');
    const emptyT = $('[data-empty-t]');
    const emptyP = $('[data-empty-p]');
    const emptyB = $('[data-empty-b]');
    const totals = $('[data-totals]');
    const totN = $('[data-tot-n]');
    const totSub = $('[data-tot-sub]');
    const totSums = $('[data-tot-sums]');
    const totCp = $('[data-tot-cp]');
    const totYp = $('[data-tot-yp]');
    const totMg = $('[data-tot-mg]');
    const pager = $('[data-pager]');
    const showing = $('[data-showing]');
    const state = { tab: 'all', q: '', by: 'Anyone', from: undefined, to: undefined, when: 'any', sort: 'needs' };
    const STATES = /^(needs|created|travelling|when|sort|empty|search=.*)$/;
    const readHash = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch (e) { return null; } };
    let applying = false;
    const leaveHash = only => {
      if (applying) return;
      const h = readHash();
      if (!h || !STATES.test(h) || (only !== undefined && h !== only)) return;
      history.replaceState(null, '', location.pathname + location.search);
    };
    const inTab = (r, tab) => tab === 'all' || r.dataset.tabs.split(' ').includes(tab);
    const hitsQ = r => !state.q || fold(`${r.dataset.name} ${r.dataset.refs}`).includes(state.q);
    const WHEN = {
      any: () => true,
      month: r => { const b = new Date(date(r.dataset.booked)); const t = new Date(TODAY); return b.getUTCFullYear() === t.getUTCFullYear() && b.getUTCMonth() === t.getUTCMonth(); },
      next7: r => { const d = date(r.dataset.start); return d >= TODAY && d <= TODAY + 7 * DAY; },
      in: r => date(r.dataset.start) === TODAY,
      house: r => date(r.dataset.start) <= TODAY && date(r.dataset.end) > TODAY,
      out: r => date(r.dataset.end) === TODAY,
    };
    const WHEN_SAID = { month: 'booked this month', next7: 'departing in the next 7 days', in: 'checking in today', house: 'in house today', out: 'checking out today' };
    const hitsFilters = r => {
      if (state.by !== 'Anyone' && r.dataset.by !== state.by) return false;
      if (state.from !== undefined && date(r.dataset.end) < state.from) return false;
      if (state.to !== undefined && date(r.dataset.start) > state.to) return false;
      return WHEN[state.when](r);
    };
    const passes = r => hitsQ(r) && hitsFilters(r);
    const filtersOn = () => [
      state.by !== 'Anyone' && 'by',
      (state.from !== undefined || state.to !== undefined) && 'dates',
      state.when !== 'any' && 'when',
    ].filter(Boolean);
    const byOrder = (a, b) => +a.dataset.order - +b.dataset.order;
    const late = v => (Number.isNaN(v) ? Infinity : v);
    const SORTS = {
      needs: byOrder,
      booked: (a, b) => (date(b.dataset.booked) - date(a.dataset.booked)) || byOrder(a, b),
      travel: (a, b) => (date(a.dataset.start) - date(b.dataset.start)) || byOrder(a, b),
      deadline: (a, b) => {
        const x = late(date(a.dataset.due)), y = late(date(b.dataset.due));
        return (x === y ? 0 : x < y ? -1 : 1) || byOrder(a, b);
      },
    };
    const setEmpty = (t, p, b, act) => {
      emptyT.textContent = t;
      emptyP.textContent = p;
      emptyB.textContent = b;
      emptyB.dataset.do = act;
    };
    const explainEmpty = pass => {
      const words = q.value.trim();
      const on = filtersOn();
      const qAll = state.q ? rows.filter(hitsQ) : [];
      const qHere = qAll.filter(r => inTab(r, state.tab));
      const qHits = qHere.length || qAll.length;
      const inAll = qHere.length ? '' : ' in All';
      const toAll = qHere.length ? '' : '-all';
      if (pass.length && state.tab !== 'all') {
        const tab = seg.current().firstChild.textContent.trim();
        setEmpty(words ? `Nothing in ${tab} matches “${words}”` : `Nothing in ${tab} for these filters`,
          `${plural(pass.length, 'booking', 'bookings')} in All ${verb(pass.length)}.`, 'Show all', 'all');
      } else if (state.q && qHits && on.length) {
        if (on.length === 1 && on[0] === 'when') {
          setEmpty(`No bookings ${WHEN_SAID[state.when]} match “${words}”`,
            `${plural(qHits, 'booking', 'bookings')}${inAll} ${verb(qHits)} at any time.`, 'Show any time', `when${toAll}`);
        } else {
          setEmpty(`No bookings match “${words}” with these filters`,
            `${plural(qHits, 'booking', 'bookings')}${inAll} ${verb(qHits)} without them.`, 'Clear filters', `filters${toAll}`);
        }
      } else if (state.q) {
        setEmpty(`No bookings match “${words}”`, 'Check the spelling, or clear the filters.', 'Clear search', 'search');
      } else {
        const tip = on.length > 1 ? 'Try other filters, or clear them.'
          : on[0] === 'by' ? 'Try someone else, or clear the filters.'
          : on[0] === 'dates' ? 'Try other dates, or clear the filters.'
          : 'Try another time, or clear the filters.';
        setEmpty('No bookings match these filters', tip, 'Clear filters', 'filters');
      }
    };
    let lastSaid = '';
    const render = (announce = false, lead = '') => {
      const pass = rows.filter(passes);
      seg.tabs.forEach(t => {
        const k = t.dataset.tab;
        const n = pass.filter(r => inTab(r, k)).length;
        $('[data-n]', t).textContent = n;
        seg.setOff(t, n === 0);
      });
      seg.tabs.forEach(t => { if (!isOn(t)) t.tabIndex = -1; });
      const vis = pass.filter(r => inTab(r, state.tab));
      rows.forEach(r => { r.hidden = !vis.includes(r); });
      groups.forEach(g => {
        const body = $('tbody', g);
        const mine = $$('tr[data-row]', body).sort(SORTS[state.sort]);
        body.append(...mine);
        const n = mine.filter(r => !r.hidden).length;
        $('[data-gn]', g).textContent = n;
        $('.bk-gcount .vh', g).textContent = n === 1 ? ' trip' : ' trips';
        g.hidden = n === 0;
      });
      const none = vis.length === 0;
      empty.hidden = !none;
      if (none) explainEmpty(pass);
      totals.hidden = none;
      pager.classList.toggle('is-off', none);
      const liveRows = vis.filter(r => r.dataset.live === '1');
      const gone = vis.length - liveRows.length;
      const sum = k => liveRows.reduce((s, r) => s + +r.dataset[k], 0);
      if (liveRows.length || none) {
        totN.textContent = plural(liveRows.length, 'live trip', 'live trips');
        totSub.textContent = 'Cancelled trips are left out';
        totSub.hidden = !gone;
        totSums.hidden = false;
      } else {
        totN.textContent = plural(gone, 'cancelled trip', 'cancelled trips');
        totSub.textContent = 'Nothing to pay or collect';
        totSub.hidden = false;
        totSums.hidden = true;
      }
      totCp.textContent = money(sum('cp'));
      totYp.textContent = money(sum('yp'));
      totMg.textContent = money(sum('mg'));
      showing.textContent = showingOf(vis.length);
      queueFit();
      if (announce) {
        const base = none ? emptyT.textContent : plural(vis.length, 'booking', 'bookings');
        const msg = lead ? `${lead}: ${base}` : base;
        if (msg !== lastSaid) { lastSaid = msg; say(msg); }
      }
    };
    const segList = $('[data-tabs]');
    const revealTab = smooth => {
      if (!NARROW.matches) return;
      const t = seg.current();
      if (!t) return;
      const L = segList.getBoundingClientRect();
      const R = t.getBoundingClientRect();
      if (R.left >= L.left + 3.5 && R.right <= L.right - 3.5) return;
      segList.scrollTo({ left: Math.max(0, R.left - L.left + segList.scrollLeft - 4), behavior: smooth && !reduced.matches ? 'smooth' : 'auto' });
    };
    const seg = segment(segList, t => {
      leaveHash();
      state.tab = t.dataset.tab;
      render(true);
      revealTab(true);
    });
    const showAllTab = () => {
      seg.select(seg.tabs.find(t => t.dataset.tab === 'all'), { silent: true });
      state.tab = 'all';
      revealTab(true);
    };
    const fws = $$('.bk-fw', tool);
    const sBox = $('.bk-search', tool);
    const ruler = document.createElement('canvas').getContext('2d');
    const searchNeed = () => {
      const cs = getComputedStyle(q);
      ruler.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      return Math.ceil(ruler.measureText(q.placeholder).width) + (sBox.offsetWidth - q.clientWidth) + 6;
    };
    const fitTool = () => {
      const need = searchNeed() + fws.reduce((s, f) => s + f.offsetWidth + 8, 0);
      tool.classList.toggle('is-wrap', need > tool.clientWidth);
    };
    onFit.push(fitTool);
    let typing = 0;
    const setQuery = v => {
      q.value = v;
      state.q = fold(v.trim());
      qx.hidden = !v;
      render(false);
    };
    q.addEventListener('input', () => {
      leaveHash();
      state.q = fold(q.value.trim());
      qx.hidden = !q.value;
      render(false);
      clearTimeout(typing);
      typing = setTimeout(() => render(true), 500);
    });
    q.addEventListener('keydown', e => { if (e.key === 'Escape' && q.value) { e.preventDefault(); leaveHash(); setQuery(''); } });
    qx.addEventListener('click', () => { leaveHash(); setQuery(''); q.focus(); say('Search cleared'); });
    emptyB.addEventListener('click', () => {
      leaveHash();
      const act = emptyB.dataset.do;
      if (act === 'search') { setQuery(''); q.focus(); say('Search cleared'); return; }
      const [what, all] = act.split('-');
      if (what === 'when') pickWhen('any', true);
      else if (what === 'filters') clearFilters();
      if (what === 'all' || all) showAllTab();
      render(true, what === 'all' ? 'All' : what === 'when' ? 'Any time' : 'Filters cleared');
      q.focus();
    });
    let open = null;
    const openMenu = (m, focusEl) => {
      if (open && open !== m) closeMenu(false);
      m.pop.inert = false;
      m.pop.hidden = false;
      m.btn.setAttribute('aria-expanded', 'true');
      open = m;
      if (m.onOpen) m.onOpen();
      const sh = sheets();
      if (sh && m.pop.classList.contains('sheet')) {
        sh.open(m.pop, {
          opener: m.btn,
          focus: focusEl && !focusEl.matches('input') ? focusEl : undefined,
          onClose: () => { if (open === m) closeMenu(false); },
        });
      } else if (focusEl) focusEl.focus({ preventScroll: true });
    };
    const closeMenu = (back = true) => {
      if (!open) return;
      const m = open;
      open = null;
      leaveHash(m.hash);
      const sh = window.AadhaShell && window.AadhaShell.sheet;
      if (sh && sh.isOpen(m.pop)) sh.close(m.pop, { returnFocus: false });
      if (back) m.btn.focus({ preventScroll: true });
      m.pop.hidden = true;
      m.pop.inert = true;
      m.btn.setAttribute('aria-expanded', 'false');
    };
    doc.addEventListener('pointerdown', e => {
      if (!open || sheets() || open.pop.contains(e.target) || open.btn.contains(e.target)) return;
      const m = open;
      closeMenu(false);
      setTimeout(() => {
        const a = doc.activeElement;
        if (!a || a === doc.body || a === html) m.btn.focus({ preventScroll: true });
      }, 0);
    });
    doc.addEventListener('keydown', e => {
      if (e.key === 'Escape' && open) { e.preventDefault(); closeMenu(true); }
    });
    const listbox = (ul, keyEl, onPick) => {
      const all = $$('[role="option"]', ul);
      const shown = () => all.filter(o => !o.hidden);
      let active = null;
      const setActive = (o, kb) => {
        active = o;
        all.forEach(x => x.classList.toggle('is-active', x === o));
        ul.classList.toggle('is-kb', !!kb);
        if (o) keyEl.setAttribute('aria-activedescendant', o.id);
        else keyEl.removeAttribute('aria-activedescendant');
      };
      const pick = o => {
        all.forEach(x => x.setAttribute('aria-selected', x === o ? 'true' : 'false'));
        onPick(o);
      };
      const reset = kb => setActive(all.find(o => o.getAttribute('aria-selected') === 'true') || shown()[0] || null, kb);
      keyEl.addEventListener('keydown', e => {
        const s = shown();
        if (!s.length) return;
        const at = s.indexOf(active);
        const isList = keyEl === ul;
        if (e.key === 'ArrowDown') { e.preventDefault(); setActive(s[(at + 1) % s.length], true); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(s[(at - 1 + s.length) % s.length], true); }
        else if (isList && e.key === 'Home') { e.preventDefault(); setActive(s[0], true); }
        else if (isList && e.key === 'End') { e.preventDefault(); setActive(s[s.length - 1], true); }
        else if (e.key === 'Enter' || (isList && e.key === ' ')) { if (active) { e.preventDefault(); pick(active); } }
        else if (e.key === 'Tab' && !sheets()) closeMenu(false);
      });
      ul.addEventListener('mousedown', e => e.preventDefault());
      all.forEach(o => {
        o.addEventListener('click', () => pick(o));
        o.addEventListener('mousemove', () => { if (active !== o) setActive(o, false); });
      });
      return { all, shown, setActive, reset, pick };
    };
    const menuOf = key => {
      const pop = $(`[data-menu="${key}"]`);
      const btn = $(`[aria-controls="${pop.id}"]`);
      const m = { key, pop, btn, value: $('[data-v]', btn), hash: key === 'travel' ? 'travelling' : key };
      pop.inert = true;
      pop.addEventListener('focusout', e => {
        const to = e.relatedTarget;
        if (open === m && to && !pop.contains(to) && to !== btn) closeMenu(false);
      });
      return m;
    };
    const label = (m, v) => { m.value.textContent = v; fitTool(); };
    const mCreated = menuOf('created');
    const findIn = $('[data-find]', mCreated.pop);
    const nores = $('[data-nores]', mCreated.pop);
    const lbCreated = listbox($('[data-list]', mCreated.pop), findIn, o => {
      leaveHash();
      state.by = o.dataset.v;
      label(mCreated, o.dataset.v);
      closeMenu(true);
      render(true, `Created by ${o.dataset.v}`);
    });
    const filterPeople = () => {
      const t = fold(findIn.value.trim());
      lbCreated.all.forEach(o => { o.hidden = !!t && !fold(o.textContent).includes(t); });
      const s = lbCreated.shown();
      nores.hidden = s.length > 0;
      const cur = lbCreated.all.find(o => o.classList.contains('is-active'));
      lbCreated.setActive(s.includes(cur) ? cur : s[0] || null, false);
    };
    findIn.addEventListener('input', filterPeople);
    mCreated.onOpen = () => { findIn.value = ''; filterPeople(); lbCreated.reset(false); };
    const openCreated = () => openMenu(mCreated, findIn);
    mCreated.btn.addEventListener('click', () => { if (open === mCreated) closeMenu(true); else openCreated(); });
    const pickCreated = v => {
      lbCreated.all.forEach(o => o.setAttribute('aria-selected', o.dataset.v === v ? 'true' : 'false'));
      state.by = v;
      label(mCreated, v);
    };
    const mTravel = menuOf('travel');
    const from = $('[data-from]', mTravel.pop);
    const to = $('[data-to]', mTravel.pop);
    const dErr = $('[data-date-err]', mTravel.pop);
    const MI = Object.fromEntries(MON.map((m, i) => [m.toLowerCase(), i]));
    const mk = (y, m, d) => {
      const t = Date.UTC(y, m, d);
      const x = new Date(t);
      return x.getUTCMonth() === m && x.getUTCDate() === d ? t : null;
    };
    const yr = y => (y < 100 ? 2000 + y : y);
    const parseDay = raw => {
      const s = raw.toLowerCase().replace(/,/g, ' ').replace(/\s+/g, ' ').trim();
      let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
      if (m) return mk(+m[1], +m[2] - 1, +m[3]);
      m = s.match(/^(\d{1,2})[./ -](\d{1,2})[./ -](\d{2}|\d{4})$/);
      if (m) return mk(yr(+m[3]), +m[2] - 1, +m[1]);
      m = s.match(/^(\d{1,2}) ?([a-z]{3})[a-z]*\.?(?: (\d{2}|\d{4}))?$/);
      if (m && m[2] in MI) {
        if (m[3]) return mk(yr(+m[3]), MI[m[2]], +m[1]);
        const t = mk(YEAR, MI[m[2]], +m[1]);
        return t !== null && t < TODAY ? mk(YEAR + 1, MI[m[2]], +m[1]) : t;
      }
      return null;
    };
    const day = t => { const d = new Date(t); return { d: d.getUTCDate(), m: d.getUTCMonth(), y: d.getUTCFullYear() }; };
    const iso = t => new Date(t).toISOString().slice(0, 10);
    const readField = i => {
      const v = i.value.trim();
      if (!v) return { empty: true };
      const t = parseDay(v);
      return t === null ? { bad: true } : { t };
    };
    const showErr = () => {
      const bad = [from, to].filter(i => i.getAttribute('aria-invalid') === 'true');
      dErr.hidden = !bad.length;
      [from, to].forEach(i => i.setAttribute('aria-describedby', bad.includes(i) ? 'date-h date-err' : 'date-h'));
    };
    const check = i => {
      const r = readField(i);
      i.setAttribute('aria-invalid', r.bad ? 'true' : 'false');
      if (r.t !== undefined) { const x = day(r.t); i.value = `${x.d} ${MON[x.m]} ${x.y}`; }
      showErr();
      return r;
    };
    const dd = (x, withYear) => `${x.d} ${MON[x.m]}${withYear ? ` ${x.y}` : ''}`;
    const rangeLabel = (a, b) => {
      if (a === undefined && b === undefined) return 'Any dates';
      if (b === undefined) { const x = day(a); return `From ${dd(x, x.y !== YEAR)}`; }
      if (a === undefined) { const y = day(b); return `Until ${dd(y, y.y !== YEAR)}`; }
      const x = day(a), y = day(b);
      if (a === b) return dd(x, x.y !== YEAR);
      if (x.y === y.y && x.m === y.m) return `${x.d}-${y.d} ${MON[y.m]}${y.y !== YEAR ? ` ${y.y}` : ''}`;
      if (x.y === y.y) return `${dd(x)} to ${dd(y, y.y !== YEAR)}`;
      return `${dd(x, x.y !== YEAR)} to ${dd(y, true)}`;
    };
    const applyDates = () => {
      const a = check(from), b = check(to);
      if (a.bad || b.bad) {
        (a.bad ? from : to).focus();
        say('That date could not be read. Type a date like 22 Dec 2026.');
        return;
      }
      let x = a.t, y = b.t;
      if (x !== undefined && y !== undefined && y < x) {
        [x, y] = [y, x];
        from.value = `${day(x).d} ${MON[day(x).m]} ${day(x).y}`;
        to.value = `${day(y).d} ${MON[day(y).m]} ${day(y).y}`;
      }
      leaveHash();
      state.from = x;
      state.to = y;
      label(mTravel, rangeLabel(x, y));
      closeMenu(true);
      render(true, `Travelling ${mTravel.value.textContent}`);
    };
    [from, to].forEach(i => {
      i.addEventListener('blur', () => check(i));
      i.addEventListener('input', () => { i.setAttribute('aria-invalid', 'false'); showErr(); });
      i.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); applyDates(); } });
    });
    $$('.bk-date__f', mTravel.pop).forEach(f => {
      const text = $('input[type="text"]', f);
      const nat = $('[data-native]', f);
      const pickBtn = $('[data-pick]', f);
      f.addEventListener('mousedown', e => { if (e.target === f) { e.preventDefault(); text.focus(); } });
      pickBtn.addEventListener('click', () => {
        const r = readField(text);
        nat.value = r.t !== undefined ? iso(r.t) : '';
        try { nat.showPicker(); } catch (e) { text.focus(); }
      });
      nat.addEventListener('change', () => {
        if (!nat.value) return;
        text.value = nat.value;
        check(text);
        text.focus();
      });
    });
    $('[data-dates-apply]', mTravel.pop).addEventListener('click', applyDates);
    const clearDates = () => {
      from.value = '';
      to.value = '';
      from.setAttribute('aria-invalid', 'false');
      to.setAttribute('aria-invalid', 'false');
      showErr();
      state.from = undefined;
      state.to = undefined;
      label(mTravel, 'Any dates');
    };
    $('[data-dates-clear]', mTravel.pop).addEventListener('click', () => {
      leaveHash();
      clearDates();
      from.focus();
      render(true, 'Travel dates cleared');
    });
    const openTravel = () => openMenu(mTravel, from);
    mTravel.btn.addEventListener('click', () => { if (open === mTravel) closeMenu(true); else openTravel(); });
    const mWhen = menuOf('when');
    const ulWhen = $('[data-list]', mWhen.pop);
    const whenLabel = o => o.dataset.short || o.dataset.v;
    const lbWhen = listbox(ulWhen, ulWhen, o => {
      leaveHash();
      state.when = o.dataset.k;
      label(mWhen, whenLabel(o));
      closeMenu(true);
      render(true, o.dataset.v);
    });
    const pickWhen = (k, silent) => {
      const o = lbWhen.all.find(x => x.dataset.k === k);
      lbWhen.all.forEach(x => x.setAttribute('aria-selected', x === o ? 'true' : 'false'));
      state.when = k;
      label(mWhen, whenLabel(o));
      if (!silent) render(true);
    };
    const openWhen = kb => { openMenu(mWhen, ulWhen); lbWhen.reset(kb); };
    mWhen.btn.addEventListener('click', e => { if (open === mWhen) closeMenu(true); else openWhen(e.detail === 0); });
    const clearFilters = () => {
      pickCreated('Anyone');
      clearDates();
      pickWhen('any', true);
    };
    const mSort = menuOf('sort');
    const ulSort = $('[data-list]', mSort.pop);
    const lbSort = listbox(ulSort, ulSort, o => {
      leaveHash();
      state.sort = o.dataset.k;
      label(mSort, o.dataset.v);
      closeMenu(true);
      render(false);
      say(`Sorted: ${o.dataset.v.toLowerCase()}`);
    });
    const openSort = kb => { openMenu(mSort, ulSort); lbSort.reset(kb); };
    mSort.btn.addEventListener('click', e => { if (open === mSort) closeMenu(true); else openSort(e.detail === 0); });
    [[mCreated, openCreated], [mTravel, openTravel], [mWhen, openWhen], [mSort, openSort]].forEach(([m, fn]) => {
      m.btn.addEventListener('keydown', e => {
        if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && open !== m) { e.preventDefault(); fn(true); }
      });
    });
    const phone = { built: false, undo: [] };
    let uid = 0;
    const buildPhone = () => {
      const shell = window.AadhaShell;
      if (phone.built || !PHONE.matches || !shell) return;
      phone.built = true;
      const undo = phone.undo;
      const attrs = (node, map) => {
        const before = Object.keys(map).map(k => [k, node.getAttribute(k)]);
        Object.entries(map).forEach(([k, v]) => node.setAttribute(k, v));
        undo.push(() => before.forEach(([k, v]) => (v === null ? node.removeAttribute(k) : node.setAttribute(k, v))));
      };
      const classes = (node, ...cls) => { node.classList.add(...cls); undo.push(() => node.classList.remove(...cls, 'is-open')); };
      const row = el('div', 'bk-frow');
      sBox.after(row);
      row.append(...fws);
      const stopFade = edgeFade(row);
      undo.push(() => { stopFade(); tool.append(...fws); row.remove(); });
      [mCreated, mTravel, mWhen, mSort].forEach(m => {
        const head = el('div', 'sheet__head');
        const grab = el('span', 'sheet__grab');
        grab.setAttribute('aria-hidden', 'true');
        const x = el('button', 'sheet__x');
        x.type = 'button';
        x.setAttribute('data-sheet-close', '');
        x.setAttribute('aria-label', 'Close');
        x.append(shell.icon('i-close'));
        const t = el('h2', 'sheet__title', $('.bk-fbtn__l', m.btn).textContent.trim());
        t.id = `bk-sheet-${++uid}`;
        head.append(grab, x, t);
        m.pop.prepend(head);
        undo.push(() => head.remove());
        classes(m.pop, 'sheet', 'sheet--bottom');
        attrs(m.pop, { role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': t.id });
        attrs(m.btn, { 'aria-haspopup': 'dialog' });
      });
      classes($('.bk-menu__foot', mTravel.pop), 'sheet__foot');
      queueFit();
      revealTab(false);
    };
    const teardownPhone = () => {
      if (!phone.built) return;
      closeMenu(false);
      if (window.AadhaShell) window.AadhaShell.sheet.closeAll();
      phone.undo.reverse().forEach(f => f());
      phone.undo = [];
      phone.built = false;
      segList.scrollLeft = 0;
      revealTab(false);
      queueFit();
    };
    PHONE.addEventListener('change', () => (PHONE.matches ? buildPhone() : teardownPhone()));
    const reset = () => {
      closeMenu(false);
      setQuery('');
      clearFilters();
      lbSort.all.forEach(o => o.setAttribute('aria-selected', o.dataset.k === 'needs' ? 'true' : 'false'));
      label(mSort, 'Needs me first');
      state.sort = 'needs';
      showAllTab();
      render(false);
    };
    const applyHash = first => {
      const h = readHash();
      if (!h || !STATES.test(h)) return;
      applying = true;
      try {
        if (!first) reset();
        if (h === 'needs') {
          seg.select(seg.tabs.find(x => x.dataset.tab === 'needs'), { silent: true });
          state.tab = 'needs';
          render(false);
          revealTab(false);
        } else if (h === 'created') openCreated();
        else if (h === 'travelling') openTravel();
        else if (h === 'when') openWhen(false);
        else if (h === 'sort') openSort(false);
        else if (h === 'empty') setQuery('zzz');
        else if (h.startsWith('search=')) setQuery(h.slice(7));
      } finally {
        applying = false;
      }
    };
    addEventListener('hashchange', () => applyHash(false));
    render(false);
    fitTool();
    buildPhone();
    applyHash(true);
  }
  function tables() {
    const scrollers = $$('.bk-ex .bk-group, .bk-ex .bk-card');
    const scrollUndo = [];
    const syncScrollers = () => {
      scrollUndo.splice(0).reverse().forEach(f => f());
      if (!NARROW.matches) return;
      scrollers.forEach(sc => {
        const set = (k, v) => {
          const was = sc.getAttribute(k);
          sc.setAttribute(k, v);
          scrollUndo.push(() => (was === null ? sc.removeAttribute(k) : sc.setAttribute(k, was)));
        };
        set('tabindex', '0');
        if (!sc.hasAttribute('role')) {
          const h = $('.bk-h3', sc.closest('.bk-ex'));
          set('role', 'region');
          if (h) set('aria-label', h.textContent.trim());
        }
      });
    };
    syncScrollers();
    NARROW.addEventListener('change', syncScrollers);
    const qRoot = $('[data-quotes]');
    if (qRoot) {
      const qRows = $$('tr[data-row]', qRoot);
      const qCount = $('[data-gn]', qRoot);
      const qShowing = $('[data-showing]', qRoot);
      segment($('[role="tablist"]', qRoot), t => {
        const k = t.dataset.tab;
        let n = 0;
        qRows.forEach(r => { const on = r.dataset.tabs.split(' ').includes(k); r.hidden = !on; if (on) n++; });
        qCount.textContent = n;
        qShowing.textContent = showingOf(n);
        queueFit();
        say(plural(n, 'quotation', 'quotations'));
      });
    }
    const aRoot = $('[data-acct]');
    if (aRoot) {
      const aRows = $$('tr[data-row]', aRoot);
      const tickAll = $('[data-tick-all]', aRoot);
      const ticks = $$('[data-tick]', aRoot);
      const bulk = $('[data-bulk]', aRoot);
      const bulkT = $('[data-bulk-t]', aRoot);
      const aShowing = $('[data-showing]', aRoot);
      const update = () => {
        const shown = ticks.filter(t => !t.closest('tr').hidden);
        const on = shown.filter(t => t.checked);
        tickAll.checked = on.length > 0 && on.length === shown.length;
        tickAll.indeterminate = on.length > 0 && on.length < shown.length;
        ticks.forEach(t => t.closest('tr').classList.toggle('is-on', t.checked));
        bulk.hidden = !on.length;
        const sum = on.reduce((s, t) => s + +t.closest('tr').dataset.amount, 0);
        bulkT.textContent = `${on.length} selected, ${money(sum)}`;
        return { n: on.length, sum };
      };
      const leaveTicked = () => { if (location.hash === '#ticked') history.replaceState(null, '', location.pathname + location.search); };
      ticks.forEach(t => t.addEventListener('change', () => {
        leaveTicked();
        const r = update();
        say(r.n ? `${r.n} selected, ${money(r.sum)}` : 'Nothing selected');
      }));
      tickAll.addEventListener('change', () => {
        leaveTicked();
        const shown = ticks.filter(t => !t.closest('tr').hidden);
        const to = tickAll.checked;
        shown.forEach(t => { t.checked = to; });
        const r = update();
        say(r.n ? `${r.n} selected, ${money(r.sum)}` : 'Nothing selected');
      });
      $('[data-bulk-clear]', aRoot).addEventListener('click', () => {
        leaveTicked();
        ticks.forEach(t => { t.checked = false; });
        update();
        tickAll.focus();
        say('Nothing selected');
      });
      segment($('[role="tablist"]', aRoot), t => {
        leaveTicked();
        const k = t.dataset.tab;
        aRows.forEach(r => {
          const on = k === 'all' || r.dataset.tabs.split(' ').includes(k);
          r.hidden = !on;
          if (!on) $('[data-tick]', r).checked = false;
        });
        update();
        const n = aRows.filter(r => !r.hidden).length;
        aShowing.textContent = showingOf(n);
        say(plural(n, 'trip', 'trips'));
      });
      update();
      const tickHash = () => {
        if (location.hash !== '#ticked') return;
        ticks.forEach(t => { t.checked = t.closest('tr').dataset.tabs === 'now'; });
        update();
      };
      addEventListener('hashchange', tickHash);
      tickHash();
    }
    $$('[data-period]').forEach(list => segment(list, t => say(`${t.textContent.trim()}: no quotes or bookings`)));
  }
})();
