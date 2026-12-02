(() => {
  'use strict';
  const html = document.documentElement;
  document.addEventListener('click', e => {
    if (e.target instanceof Element && e.target.closest('a[href="#"]')) e.preventDefault();
  });
  const anyUse = document.querySelector('.add use, .ic use');
  const SPRITE = anyUse ? anyUse.getAttribute('href').split('#')[0] : '';
  const isOff = btn => btn.getAttribute('aria-disabled') === 'true';
  const setOff = (btn, off) => {
    btn.setAttribute('aria-disabled', off ? 'true' : 'false');
    if (!off) btn.tabIndex = 0;
    else if (document.activeElement !== btn) btn.tabIndex = -1;
  };
  document.addEventListener('focusout', e => {
    const t = e.target;
    if (t instanceof HTMLElement && t.matches('.rbtn, .sbtn') && isOff(t)) t.tabIndex = -1;
  });
  const track = document.getElementById('trips');
  const slider = track && (() => {
    const bands = [...track.querySelectorAll(':scope > .trip')];
    const prev = document.querySelector('[data-sl-prev]');
    const next = document.querySelector('[data-sl-next]');
    const cur = document.querySelector('[data-sl-cur]');
    const live = document.querySelector('[data-sl-live]');
    const last = bands.length - 1;
    let index = 0;
    let pending = null;          
    let settleTimer = 0;
    const step = () => (bands.length > 1 ? bands[1].offsetLeft - bands[0].offsetLeft : track.clientWidth);
    const maxLeft = () => Math.max(0, track.scrollWidth - track.clientWidth);
    const fromScroll = () => (track.scrollLeft >= maxLeft() - 2 ? last
      : Math.max(0, Math.min(last, Math.round(track.scrollLeft / step()))));
    const show = i => {
      cur.textContent = String(i + 1);
      setOff(prev, i === 0);
      setOff(next, i === last);
    };
    const sync = () => { if (pending === null) { index = fromScroll(); show(index); } };
    const settle = () => { pending = null; sync(); };
    const go = (i, instant) => {
      const to = Math.max(0, Math.min(last, i));
      const left = Math.min(to * step(), maxLeft());
      show(to);
      if (Math.abs(track.scrollLeft - left) < 1) { index = to; pending = null; return; }
      pending = to;
      if (instant) {
        track.style.scrollBehavior = 'auto';
        track.scrollLeft = left;
        track.style.scrollBehavior = '';
      } else {
        track.scrollTo({ left });
      }
    };
    const move = d => {
      const from = pending === null ? index : pending;
      const to = Math.max(0, Math.min(last, from + d));
      if (to === from) return;
      go(to);
      const name = bands[to].querySelector('.trip__t a');
      if (live) live.textContent = `Package ${to + 1} of ${bands.length}: ${name ? name.textContent : ''}`;
    };
    prev.addEventListener('click', () => { if (!isOff(prev)) move(-1); });
    next.addEventListener('click', () => { if (!isOff(next)) move(1); });
    track.addEventListener('keydown', e => {
      if (e.target !== track || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); move(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); }
    });
    track.addEventListener('scroll', () => {
      clearTimeout(settleTimer);
      settleTimer = setTimeout(settle, 150);
      if (pending === null) requestAnimationFrame(sync);
    }, { passive: true });
    track.addEventListener('scrollend', () => { clearTimeout(settleTimer); settle(); });
    if ('ResizeObserver' in window) new ResizeObserver(() => { if (pending === null) sync(); }).observe(track);
    show(0);
    return { go };
  })();
  const applyTrip = () => {
    const m = /^#trip=(\d+)$/.exec(location.hash);
    if (!m || !slider) return false;
    slider.go(Number(m[1]) - 1, true);
    track.closest('section').scrollIntoView({ block: 'start' });
    return true;
  };
  const panel = document.getElementById('xp-panel');
  const scrim = document.querySelector('.scrim');
  const xp = panel && scrim && (() => {
    const $ = k => panel.querySelector(`[data-p="${k}"]`);
    const days = [...panel.querySelectorAll('[role="radio"]')];
    const minus = panel.querySelector('[data-step="-1"]');
    const plus = panel.querySelector('[data-step="1"]');
    const addBtn = panel.querySelector('[data-add]');
    const removeBtn = panel.querySelector('[data-remove]');
    const live = document.getElementById('live');
    const qtab = document.querySelector('.qtab');
    const badge = qtab && qtab.querySelector('.qtab__n');
    const outside = [...document.querySelectorAll('body > .top, body > .qtab, body > main, body > .foot, body > .askai')];
    const PARTY = 2;        
    const FIRST_DAY = 1;    
    const added = new Map(); 
    let card = null;
    let opener = null;
    let openedAt = 0;
    let closedAt = -Infinity;
    let chain = false;       
    let day = FIRST_DAY;
    let adults = PARTY;
    const nameOf = c => c.querySelector('.ex__t a').textContent.trim();
    const dayText = i => `${days[i].querySelector('span').textContent} ${days[i].querySelector('b').textContent}`;
    const people = n => `${n} ${n === 1 ? 'adult' : 'adults'}`;
    const forAdults = (forTwo, n) => Math.ceil((forTwo * n) / PARTY);
    const money = v => '$' + v.toLocaleString('en-US');
    const render = () => {
      $('count').textContent = String(adults);
      $('countl').textContent = adults === 1 ? ' adult' : ' adults';
      $('for').textContent = `Customer pays for ${people(adults)}`;
      $('amt').textContent = money(forAdults(Number(card.dataset.price), adults));
      $('mg').textContent = money(forAdults(Number(card.dataset.margin), adults));
      setOff(minus, adults <= 1);
      setOff(plus, adults >= PARTY);
      days.forEach((b, i) => {
        b.setAttribute('aria-checked', i === day ? 'true' : 'false');
        b.tabIndex = i === day ? 0 : -1;
      });
    };
    const open = (c, btn) => {
      card = c;
      opener = btn;
      openedAt = performance.now();
      const saved = added.get(c.dataset.xp);
      day = saved ? saved.day : FIRST_DAY;
      adults = saved ? saved.adults : PARTY;
      $('img').src = c.dataset.thumb;
      $('meta').textContent = c.querySelector('.ex__m').textContent;
      $('name').textContent = nameOf(c);
      $('op').textContent = c.querySelector('.ex__op').textContent;
      $('add').textContent = saved ? 'Update quotation' : 'Add to quotation';
      $('addic').setAttribute('href', `${SPRITE}#${saved ? 'i-check' : 'i-plus'}`);
      removeBtn.hidden = !saved;
      render();
      outside.forEach(el => { el.inert = true; });
      html.style.setProperty('--sbw', `${Math.max(0, innerWidth - html.clientWidth)}px`);
      html.classList.add('is-locked');
      scrim.classList.add('is-open');
      panel.classList.add('is-open');
      days[day].focus({ preventScroll: true });
    };
    const close = () => {
      if (!card) return;
      panel.classList.remove('is-open');
      scrim.classList.remove('is-open');
      outside.forEach(el => { el.inert = false; });
      html.classList.remove('is-locked');
      const back = opener;
      card = null;
      opener = null;
      chain = false;
      closedAt = performance.now();
      if (back) back.focus();
      if (/^#add=/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
    };
    const SVG = 'http://www.w3.org/2000/svg';
    const mark = (c, entry) => {
      const on = Boolean(entry);
      const b = c.querySelector('.add');
      const t = nameOf(c);
      b.classList.toggle('is-added', on);
      b.querySelector('use').setAttribute('href', `${SPRITE}#${on ? 'i-check' : 'i-plus'}`);
      b.setAttribute('aria-label', on ? `${t}, added to the quotation. Change day or guests` : `Add ${t} to the quotation`);
      let line = c.querySelector('.ex__in');
      if (!on) { if (line) line.remove(); return; }
      if (!line) {
        line = document.createElement('p');
        line.className = 'ex__in';
        const icon = document.createElementNS(SVG, 'svg');
        icon.setAttribute('class', 'ic ic-16');
        icon.setAttribute('aria-hidden', 'true');
        const use = document.createElementNS(SVG, 'use');
        use.setAttribute('href', `${SPRITE}#i-check`);
        icon.append(use);
        line.append(icon, document.createElement('span'));
        c.querySelector('.ex__op').after(line);
      }
      line.lastElementChild.textContent = `In quotation: ${dayText(entry.day)}, ${people(entry.adults)}`;
    };
    const count = () => {
      const n = added.size;
      if (badge) { badge.hidden = n === 0; badge.textContent = String(n); }
      if (qtab) qtab.setAttribute('aria-label', n ? `Open quotation, ${n} ${n === 1 ? 'item' : 'items'} added` : 'Open quotation');
    };
    const say = msg => {
      if (!live) return;
      live.textContent = '';
      setTimeout(() => { live.textContent = msg; }, 60);
    };
    addBtn.addEventListener('click', () => {
      if (!card) return;
      const c = card;
      const t = nameOf(c);
      const had = added.has(c.dataset.xp);
      added.set(c.dataset.xp, { day, adults });
      mark(c, added.get(c.dataset.xp));
      count();
      close();
      say(had ? `${t} updated in the quotation` : `${t} added to the quotation`);
    });
    removeBtn.addEventListener('click', () => {
      if (!card) return;
      const c = card;
      const t = nameOf(c);
      added.delete(c.dataset.xp);
      mark(c, null);
      count();
      close();
      say(`${t} removed from the quotation`);
    });
    days.forEach((b, i) => {
      b.addEventListener('click', () => { day = i; render(); });
      b.addEventListener('keydown', e => {
        const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        let to = -1;
        if (d !== undefined) to = (i + d + days.length) % days.length;
        else if (e.key === 'Home') to = 0;
        else if (e.key === 'End') to = days.length - 1;
        if (to < 0) return;
        e.preventDefault();
        day = to;
        render();
        days[to].focus();
      });
    });
    [minus, plus].forEach(b => b.addEventListener('click', () => {
      if (isOff(b)) return;
      adults = Math.max(1, Math.min(PARTY, adults + Number(b.dataset.step)));
      render();
    }));
    document.querySelectorAll('.ex .add').forEach(b => b.addEventListener('click', e => {
      open(b.closest('.ex'), b);
      chain = e.detail > 0;  
    }));
    panel.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', close));
    const GESTURE_MS = 500;
    const early = () => card !== null && performance.now() - openedAt < GESTURE_MS;
    let gesture = false;     
    document.addEventListener('mousedown', e => {
      if (e.detail === 1) chain = false;
      gesture = early() || (card !== null && chain && e.detail > 1);
      if (gesture) { e.preventDefault(); return; }
      if (card === null && performance.now() - closedAt < GESTURE_MS && (e.target === scrim || panel.contains(e.target))) {
        e.preventDefault();
      }
    }, true);
    document.addEventListener('click', e => {
      if (e.detail === 0) return;
      const swallow = gesture || early();
      gesture = false;
      if (!swallow) return;
      e.preventDefault();
      e.stopImmediatePropagation();
    }, true);
    scrim.addEventListener('click', e => {
      if (e.detail > 1 || performance.now() - openedAt < 350) return;
      close();
    });
    document.addEventListener('keydown', e => {
      if (!card) return;
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab') return;
      const f = [...panel.querySelectorAll('button, [href], [tabindex]')]
        .filter(el => el.tabIndex >= 0 && !el.hidden && !el.disabled && el.getClientRects().length);
      if (!f.length) return;
      const first = f[0];
      const lastEl = f[f.length - 1];
      const a = document.activeElement;
      if (!panel.contains(a)) { e.preventDefault(); (e.shiftKey ? lastEl : first).focus(); }
      else if (e.shiftKey && a === first) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && a === lastEl) { e.preventDefault(); first.focus(); }
    });
    const fromHash = () => {
      const m = /^#add=([a-z]+)$/.exec(location.hash);
      const c = m && document.querySelector(`.ex[data-xp="${m[1]}"]`);
      if (!c) return false;
      open(c, c.querySelector('.add'));
      return true;
    };
    return { fromHash };
  })();
  const applyHash = () => { if (!(xp && xp.fromHash())) applyTrip(); };
  addEventListener('hashchange', applyHash);
  if (document.readyState === 'complete') applyHash();
  else addEventListener('load', applyHash, { once: true });
})();
