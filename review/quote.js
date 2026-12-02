(() => {
  'use strict';
  const doc = document;
  const html = doc.documentElement;
  const $ = (s, r = doc) => r.querySelector(s);
  const $$ = (s, r = doc) => [...r.querySelectorAll(s)];
  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const PHONE = matchMedia('(max-width: 767px)');
  const P = { on: false, undo: [], sheets: {}, openers: {} };
  const shellApi = () => (window.AadhaShell && window.AadhaShell.sheet ? window.AadhaShell : null);
  const anyUse = $('svg use');
  const SPRITE = anyUse ? anyUse.getAttribute('href').split('#')[0] : '';
  const NS = 'http://www.w3.org/2000/svg';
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
  const btn = (cls, text) => {
    const b = el('button', cls, text);
    b.type = 'button';
    return b;
  };
  const vh = text => el('span', 'vh', text);
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  const nwLine = parts => parts.flatMap((p, i) => (i ? [', ', el('span', 'qb-nw', p)] : [el('span', 'qb-nw', p)]));
  const retry = img => {
    const src = img.getAttribute('src');
    if (!src || img.dataset.retried) return;
    img.dataset.retried = '1';
    setTimeout(() => { img.src = src + (src.includes('?') ? '&' : '?') + 'retry=1'; }, 120);
  };
  doc.addEventListener('error', e => { if (e.target instanceof HTMLImageElement) retry(e.target); }, true);
  [...doc.images].forEach(img => { if (img.complete && !img.naturalWidth) retry(img); });
  const TRIP = {
    name: 'Silva 2', ref: 'Q-99D4YM-1', dates: 'Wed 2 to Thu 17 Dec', nights: 15,
    adults: 2, children: 0, rooms: 1, nationality: '', occasion: 'Honeymoon', tripId: '',
  };
  const FREQUENT = ['India', 'Maldives', 'United Arab Emirates', 'United Kingdom', 'Germany'];
  const COUNTRIES = ('Afghanistan|Åland Islands|Albania|Algeria|American Samoa|Andorra|Angola|Anguilla|Antarctica|' +
    'Antigua and Barbuda|Argentina|Armenia|Aruba|Australia|Austria|Azerbaijan|Bahamas|Bahrain|Bangladesh|Barbados|' +
    'Belarus|Belgium|Belize|Benin|Bermuda|Bhutan|Bolivia|Bonaire, Sint Eustatius and Saba|Bosnia and Herzegovina|' +
    'Botswana|Bouvet Island|Brazil|British Indian Ocean Territory|British Virgin Islands|Brunei|Bulgaria|Burkina Faso|' +
    'Burundi|Cabo Verde|Cambodia|Cameroon|Canada|Cayman Islands|Central African Republic|Chad|Chile|China|' +
    'Christmas Island|Cocos (Keeling) Islands|Colombia|Comoros|Congo|Cook Islands|Costa Rica|Côte d\'Ivoire|Croatia|' +
    'Cuba|Curaçao|Cyprus|Czechia|Democratic Republic of the Congo|Denmark|Djibouti|Dominica|Dominican Republic|' +
    'Ecuador|Egypt|El Salvador|Equatorial Guinea|Eritrea|Estonia|Eswatini|Ethiopia|Falkland Islands|Faroe Islands|' +
    'Fiji|Finland|France|French Guiana|French Polynesia|French Southern Territories|Gabon|Gambia|Georgia|Germany|' +
    'Ghana|Gibraltar|Greece|Greenland|Grenada|Guadeloupe|Guam|Guatemala|Guernsey|Guinea|Guinea-Bissau|Guyana|Haiti|' +
    'Heard Island and McDonald Islands|Honduras|Hong Kong|Hungary|Iceland|India|Indonesia|Iran|Iraq|Ireland|' +
    'Isle of Man|Israel|Italy|Jamaica|Japan|Jersey|Jordan|Kazakhstan|Kenya|Kiribati|Kosovo|Kuwait|Kyrgyzstan|Laos|' +
    'Latvia|Lebanon|Lesotho|Liberia|Libya|Liechtenstein|Lithuania|Luxembourg|Macao|Madagascar|Malawi|Malaysia|' +
    'Maldives|Mali|Malta|Marshall Islands|Martinique|Mauritania|Mauritius|Mayotte|Mexico|Micronesia|Moldova|Monaco|' +
    'Mongolia|Montenegro|Montserrat|Morocco|Mozambique|Myanmar|Namibia|Nauru|Nepal|Netherlands|New Caledonia|' +
    'New Zealand|Nicaragua|Niger|Nigeria|Niue|Norfolk Island|North Korea|North Macedonia|Northern Mariana Islands|' +
    'Norway|Oman|Pakistan|Palau|Palestine|Panama|Papua New Guinea|Paraguay|Peru|Philippines|Pitcairn Islands|Poland|' +
    'Portugal|Puerto Rico|Qatar|Réunion|Romania|Russia|Rwanda|Saint Barthélemy|Saint Helena|Saint Kitts and Nevis|' +
    'Saint Lucia|Saint Martin|Saint Pierre and Miquelon|Saint Vincent and the Grenadines|Samoa|San Marino|' +
    'São Tomé and Príncipe|Saudi Arabia|Senegal|Serbia|Seychelles|Sierra Leone|Singapore|Sint Maarten|Slovakia|' +
    'Slovenia|Solomon Islands|Somalia|South Africa|South Georgia and the South Sandwich Islands|South Korea|' +
    'South Sudan|Spain|Sri Lanka|Sudan|Suriname|Svalbard and Jan Mayen|Sweden|Switzerland|Syria|Taiwan|Tajikistan|' +
    'Tanzania|Thailand|Timor-Leste|Togo|Tokelau|Tonga|Trinidad and Tobago|Tunisia|Türkiye|Turkmenistan|' +
    'Turks and Caicos Islands|Tuvalu|Uganda|Ukraine|United Arab Emirates|United Kingdom|United States|' +
    'United States Minor Outlying Islands|Uruguay|US Virgin Islands|Uzbekistan|Vanuatu|Vatican City|Venezuela|' +
    'Vietnam|Wallis and Futuna|Western Sahara|Yemen|Zambia|Zimbabwe').split('|').sort((a, b) => a.localeCompare(b, 'en'));
  const MONEY = {
    arena: { a: 1080, c: 1104 }, 'arena-room': { a: 984, c: 1008 }, 'arena-tax': { a: 96, c: 96 },
    coral: { a: 4248, c: 4341 }, 'coral-room': { a: 4080, c: 4173 }, 'coral-tax': { a: 168, c: 168 },
    'coral-offer': { a: 680, c: 695 },
    't-arr': { a: 44, c: 45 }, 't-move': { a: 694, c: 709 }, 't-dep': { a: 650, c: 664 },
  };
  const HOTELS = ['arena', 'coral'];
  const LEGS = ['t-arr', 't-move', 't-dep'];
  const ACTS = {
    adaaran: { hotel: 'arena', name: 'Day Visit to Adaaran Club Rannalhi', a: 240, c: 245, time: '08:30', day: 'Fri 4', date: 'Fri 4 Dec', img: 'img/acts/adaaran.jpg', added: true, pax: { a: 2, c: 0 } },
    halfday: { hotel: 'arena', name: 'Half Day Adventure', a: 60, c: 61, time: '09:00', day: 'Thu 3', date: 'Thu 3 Dec', img: 'img/acts/half-day.jpg', added: false },
    fishing: { hotel: 'arena', name: 'Sunset Fishing Cruise with BBQ Dinner', a: 80, c: 82, time: '17:00', day: 'Sat 5', date: 'Sat 5 Dec', img: 'img/acts/fishing.jpg', added: false },
    manta: { hotel: 'coral', name: 'Manta Snorkelling at Hanifaru Bay', a: 240, c: 245, time: '08:00', day: 'Fri 11', date: 'Fri 11 Dec', img: 'img/acts/manta.jpg', added: false },
    dolphin: { hotel: 'coral', name: 'Sunset Dolphin Cruise', a: 140, c: 143, time: '17:00', day: 'Sat 12', date: 'Sat 12 Dec', img: 'img/acts/dolphin.jpg', added: false },
  };
  const HOTEL_NAME = { arena: 'Arena Beach Hotel', coral: 'Coral Lagoon Resort & Spa' };
  const Q = { role: 'owner', view: 'build', sheet: 'open', state: null, overlay: null, editing: null, onMoney: [], onParty: [], TRIP, MONEY, ACTS, HOTEL_NAME };
  const num = v => Math.abs(Math.round(v)).toLocaleString('en-US');
  const fmt = v => `${v < 0 ? '−' : ''}$${num(v)}`;
  const fmtDiff = v => (Math.round(v) === 0 ? 'Now' : `${v > 0 ? '+' : '−'}$${num(v)}`);
  const pick = m => (Q.role === 'staff' ? m.c : m.a);
  const addedIds = () => Object.keys(ACTS).filter(id => ACTS[id].added);
  const totals = () => {
    const sum = (list, k) => list.reduce((s, m) => s + m[k], 0);
    const hotels = HOTELS.map(k => MONEY[k]);
    const legs = LEGS.map(k => MONEY[k]);
    const acts = addedIds().map(id => ACTS[id]);
    const transfers = { a: sum(legs, 'a'), c: sum(legs, 'c') };
    const things = { a: sum(acts, 'a'), c: sum(acts, 'c') };
    const aadha = sum(hotels, 'a') + transfers.a + things.a;
    const cust = sum(hotels, 'c') + transfers.c + things.c;
    return { transfers, things, aadha, cust, margin: cust - aadha, acts: acts.length };
  };
  const value = (key, T = totals()) => {
    if (key === 'total') return T.cust;
    if (key === 'aadha') return T.aadha;
    if (key === 'margin') return T.margin;
    if (key === 'transfers') return pick(T.transfers);
    if (key === 'acts') return pick(T.things);
    if (key.startsWith('a-') && has(ACTS, key.slice(2))) return pick(ACTS[key.slice(2)]);
    return has(MONEY, key) ? pick(MONEY[key]) : null;
  };
  const renderCounts = (T = totals()) => {
    $$('[data-count="acts"]').forEach(n => { n.textContent = String(T.acts); });
    $$('[data-line-acts]').forEach(n => { n.textContent = plural(T.acts, 'activity', 'activities'); });
  };
  const renderMoney = () => {
    const T = totals();
    $$('[data-m]').forEach(n => {
      const v = value(n.dataset.m, T);
      if (v != null) n.textContent = fmt(v);
    });
    renderCounts(T);
    Q.onMoney.forEach(fn => fn(T));
    return T;
  };
  const setRole = role => {
    Q.role = role === 'staff' ? 'staff' : 'owner';
    html.classList.toggle('is-staff', Q.role === 'staff');
    renderMoney();
  };
  const live = $('#live');
  const say = msg => {
    if (!live) return;
    live.textContent = '';
    setTimeout(() => { live.textContent = msg; }, 60);
  };
  const toastBox = $('[data-toasts]');
  const toast = (text, opts = {}) => {
    const t = el('div', 'qb-toast');
    t.append(el('p', 'qb-toast__t', text));
    let timer = 0;
    let gone = false;
    const close = () => {
      if (gone) return;
      gone = true;
      clearTimeout(timer);
      t.classList.remove('is-in');
      setTimeout(() => t.remove(), reduced.matches ? 0 : 220);
    };
    const wait = ms => { clearTimeout(timer); timer = setTimeout(close, ms); };
    t.qbClose = close;
    if (opts.action) {
      const a = btn('qb-toast__a', opts.action.label);
      a.qbAct = () => { close(); opts.action.fn(); };
      a.addEventListener('click', a.qbAct);
      t.append(a);
    }
    t.addEventListener('pointerenter', () => clearTimeout(timer));
    t.addEventListener('pointerleave', () => wait(2500));
    t.addEventListener('focusin', () => clearTimeout(timer));
    t.addEventListener('focusout', () => wait(2500));
    toastBox.append(t);
    while (toastBox.children.length > 2) toastBox.firstElementChild.remove();
    if (P.on && toastBox.hasAttribute('popover')) {
      try { if (toastBox.matches(':popover-open')) toastBox.hidePopover(); toastBox.showPopover(); } catch (err) {  }
    }
    requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add('is-in')));
    wait(opts.ms || (opts.action ? 7000 : 4500));
    return close;
  };
  const onSheetToast = e => P.on && html.classList.contains('has-sheet') && e.target instanceof Element && e.target.closest('.qb-toast');
  ['pointerdown', 'mousedown'].forEach(type => addEventListener(type, e => {
    if (onSheetToast(e)) e.preventDefault();
  }, true));
  addEventListener('click', e => {
    const t = onSheetToast(e);
    if (!t) return;
    e.stopPropagation();
    e.preventDefault();
    const a = e.target.closest('.qb-toast__a');
    if (a && a.qbAct) a.qbAct();
    else if (t.qbClose) t.qbClose();
  }, true);
  const isOff = b => b.getAttribute('aria-disabled') === 'true';
  const setOff = (b, off) => b.setAttribute('aria-disabled', off ? 'true' : 'false');
  const away = (node, on) => node.classList.toggle('qb-away', on);
  const instantly = fn => {
    html.classList.add('qb-instant');
    fn();
    void html.offsetWidth;
    requestAnimationFrame(() => html.classList.remove('qb-instant'));
  };
  const after = (node, ms, fn) => {
    if (reduced.matches || html.classList.contains('qb-instant')) { fn(); return; }
    let done = false;
    const end = e => {
      if (done || (e && e.target !== node)) return;
      done = true;
      node.removeEventListener('transitionend', end);
      fn();
    };
    node.addEventListener('transitionend', end);
    setTimeout(end, ms + 80);
  };
  const saveEl = $('[data-save]');
  const saveIc = $('[data-save-ic]');
  const saveT = $('[data-save-t]');
  const why = $('[data-why]');
  const sendBtn = $('[data-send]');
  const setSaveIcon = id => saveIc.setAttribute('href', `${SPRITE}#${id}`);
  let saveTimer = 0;
  const saveState = {
    saved({ announce = false } = {}) {
      clearTimeout(saveTimer);
      saveEl.classList.remove('is-edit');
      setSaveIcon('i-check');
      saveT.textContent = 'Saved';
      why.textContent = '';
      why.hidden = true;
      setOff(sendBtn, false);
      Q.editing = null;
      if (announce) say('Saved');
    },
    saving() {
      saveEl.classList.remove('is-edit');
      setSaveIcon('i-clock');
      saveT.textContent = 'Saving…';
    },
    editing(chip, reason) {
      clearTimeout(saveTimer);
      saveEl.classList.add('is-edit');
      setSaveIcon('i-edit');
      saveT.textContent = chip;
      why.textContent = reason || '';
      why.hidden = !reason;
      setOff(sendBtn, true);
      Q.editing = chip;
      say(chip);
    },
  };
  const markSaved = () => {
    if (Q.editing) return;
    saveState.saving();
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => saveState.saved({ announce: true }), 700);
  };
  const sheet = $('#qb-sheet');
  const scrim = $('[data-scrim]');
  const qtab = $('[data-qtab]');
  const qtabN = $('.qtab__n', qtab);
  const setTab = mode => {
    qtab.classList.toggle('is-away', mode === 'away');
    qtabN.hidden = mode !== 'badge';
    qtab.setAttribute('aria-label', mode === 'badge' ? `Show the quotation ${TRIP.name || 'Silva 2'}` : 'Open quotation');
  };
  let sheetMode = 'open';
  let sheetSeq = 0;
  let keptY = 0;
  const fixAt = y => {
    sheet.style.setProperty('--qb-y', `${-y}px`);
    sheet.style.setProperty('--qb-clip', `${y}px`);
  };
  const setSheet = (mode, { instant = false } = {}) => {
    if (mode === sheetMode) return;
    const run = () => {
      const from = sheetMode;
      sheetMode = mode;
      Q.sheet = mode;
      const seq = ++sheetSeq;
      if (mode === 'open') {
        fixAt(keptY);
        sheet.classList.remove('is-gone');
        sheet.inert = false;
        void sheet.offsetWidth;
        sheet.classList.remove('is-out');
        scrim.classList.add('is-open');
        setTab('away');
        after(sheet, 280, () => {
          if (seq !== sheetSeq) return;
          sheet.classList.remove('is-fixed');
          sheet.style.removeProperty('--qb-y');
          sheet.style.removeProperty('--qb-clip');
          window.scrollTo({ top: keptY, left: 0, behavior: 'instant' });
        });
      } else {
        if (from === 'open') {
          keptY = window.scrollY;
          fixAt(keptY);
          sheet.classList.add('is-fixed');
        }
        if (mode === 'off') keptY = 0;
        sheet.inert = true;
        void sheet.offsetWidth;
        sheet.classList.add('is-out');
        if (mode === 'hidden') {
          scrim.classList.remove('is-open');
          setTab('badge');
        } else setTab('away');
        after(sheet, 280, () => { if (seq === sheetSeq) sheet.classList.add('is-gone'); });
      }
    };
    if (instant) instantly(run);
    else run();
  };
  const setView = view => {
    Q.view = view;
    $$('[data-view-btn]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.viewBtn === view)));
    $$('[data-view]').forEach(v => { v.hidden = v.dataset.view !== view; });
    $('[data-steps]').hidden = view !== 'build';
    $('[data-day-links]').hidden = view !== 'day';
  };
  const smooth = () => (reduced.matches ? 'auto' : 'smooth');
  const scrollToEl = (target, { focus = true, instant = false } = {}) => {
    if (!target) return;
    target.scrollIntoView({ behavior: instant ? 'instant' : smooth(), block: 'start' });
    if (!focus) return;
    const f = target.matches('[tabindex="-1"]') ? target : $('[tabindex="-1"]', target);
    if (f) f.focus({ preventScroll: true });
  };
  doc.addEventListener('click', e => {
    if (e.target instanceof Element && e.target.closest('a[href="#"]')) e.preventDefault();
  });
  const head = $('[data-head]');
  new IntersectionObserver(([e]) => head.classList.toggle('is-stuck', !e.isIntersecting)).observe($('[data-sent]'));
  const steps = $$('[data-step]');
  const stepLinks = $$('[data-step-link]');
  const setStep = id => stepLinks.forEach(a => {
    if (a.dataset.stepLink === id) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
  const inBand = new Set();
  let spyHold = 0;
  const spy = () => {
    if (performance.now() < spyHold) return;
    const first = steps.find(s => inBand.has(s));
    if (first) setStep(first.dataset.step);
  };
  const spyIO = new IntersectionObserver(entries => {
    entries.forEach(e => (e.isIntersecting ? inBand.add(e.target) : inBand.delete(e.target)));
    spy();
  }, { rootMargin: '-137px 0px -50% 0px' });
  steps.forEach(s => spyIO.observe(s));
  const holdSpy = id => {
    setStep(id);
    spyHold = performance.now() + 900;
    setTimeout(spy, 950);
  };
  stepLinks.forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    holdSpy(a.dataset.stepLink);
    scrollToEl(doc.getElementById(`qb-${a.dataset.stepLink}`));
  }));
  $$('[data-view-btn]').forEach(b => b.addEventListener('click', () => {
    const v = b.dataset.viewBtn;
    if (v === Q.view) return;
    go(v === 'build' ? '' : v, { opener: b });
  }));
  doc.addEventListener('click', e => {
    const g = e.target instanceof Element && e.target.closest('[data-goto]');
    if (!g) return;
    e.preventDefault();
    const target = doc.getElementById(g.dataset.goto);
    if (!target) return;
    if (P.on && g.closest('.sheet')) shellApi().sheet.closeAll();
    if (Q.view !== 'build') go('');
    const step = target.closest('[data-step]');
    if (step) holdSpy(step.dataset.step);
    scrollToEl(target);
  });
  doc.addEventListener('click', e => {
    const b = e.target instanceof Element && e.target.closest('[data-go]');
    if (!b || isOff(b)) return;
    e.preventDefault();
    const more = b.closest('.qb-asheet');
    const opts = { opener: (more && more.qbOpener) || b };
    Object.entries(b.dataset).forEach(([k, v]) => { if (k !== 'go') opts[k] = v; });
    go(b.dataset.go, opts);
  });
  const TODO = {
    dates: 'Picking new dates is not part of this concept.',
    'remove-hotel': 'Removing a hotel is not part of this concept.',
    'remove-offer': 'Removing an offer is not part of this concept.',
    'add-transfer': 'Adding a transfer is not part of this concept.',
    'change-act': 'Changing the day or who goes is not part of this concept.',
    'act-details': 'Activity details are not part of this concept.',
    'full-page': 'Opening the quotation as a full page is not part of this concept.',
  };
  doc.addEventListener('click', e => {
    const b = e.target instanceof Element && e.target.closest('[data-todo]');
    if (b && has(TODO, b.dataset.todo)) toast(TODO[b.dataset.todo]);
  });
  doc.addEventListener('click', e => {
    const b = e.target instanceof Element && e.target.closest('[data-toggle]');
    if (!b) return;
    const box = doc.getElementById(b.getAttribute('aria-controls'));
    if (!box) return;
    const open = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', String(open));
    box.hidden = !open;
    const t = $('[data-toggle-t]', b);
    if (t) {
      if (!t.dataset.closedT) t.dataset.closedT = t.textContent;
      t.textContent = open ? (t.dataset.openT || 'Hide') : t.dataset.closedT;
    }
  });
  $('[data-hide]').addEventListener('click', () => {
    setSheet('hidden');
    qtab.focus();
  });
  $('[data-close]').addEventListener('click', () => go('panel'));
  $$('[data-diet]').forEach(box => {
    const sel = $('[data-diet-sel]', box);
    const add = $('[data-diet-add]', box);
    const list = $('[data-diet-list]', box);
    const mini = $('[data-mini]', box);
    const out = $('[data-v]', mini);
    const [less, more] = $$('button', mini);
    const where = $('.qb-hotel__name', box.closest('.qb-hotel')).textContent;
    const items = [];
    let n = 1;
    const party = () => TRIP.adults + TRIP.children;
    const shown = it => Math.min(it.n, party());
    const sync = () => {
      n = Math.min(Math.max(1, n), party());
      out.textContent = String(n);
      setOff(less, n <= 1);
      setOff(more, n >= party());
      setOff(add, !sel.value);
      sel.classList.toggle('is-empty', !sel.value);
    };
    const render = () => {
      list.replaceChildren(...items.map((it, i) => {
        const li = el('li');
        it.at = shown(it);
        li.append(el('span', null, `${it.diet}, ${plural(it.at, 'guest', 'guests')}`));
        const rm = btn('qb-tlink qb-tlink--quiet', 'Remove');
        rm.append(vh(`: ${it.diet} at ${where}`));
        rm.addEventListener('click', () => {
          items.splice(i, 1);
          render();
          markSaved();
          say(`${it.diet} removed`);
          sel.focus();
        });
        li.append(rm);
        return li;
      }));
    };
    sel.addEventListener('change', sync);
    Q.onParty.push(() => {
      sync();
      if (items.some(it => it.at !== shown(it))) render();
    });
    mini.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b || isOff(b)) return;
      n += Number(b.dataset.d);
      sync();
      say(plural(n, 'guest', 'guests'));
    });
    add.addEventListener('click', () => {
      if (isOff(add)) return;
      const diet = sel.value;
      const had = items.find(it => it.diet === diet);
      if (had) { if (had.n < party()) had.n = Math.min(party(), had.n + n); }
      else items.push({ diet, n });
      const said = `${diet} for ${plural(n, 'guest', 'guests')} added at ${where}`;
      sel.value = '';
      n = 1;
      sync();
      render();
      markSaved();
      say(said);
      sel.focus();
    });
    sync();
  });
  $$('[data-acts]').forEach(group => {
    const cards = $$('.qb-act[data-act]', group);
    const count = $('[data-acts-count]', group);
    const none = $('[data-nomatch]', group);
    const total = cards.length;
    const apply = () => {
      const type = ($('input[name$="-type"]:checked', group) || {}).value || 'all';
      const time = ($('input[name$="-time"]:checked', group) || {}).value || 'any';
      let n = 0;
      cards.forEach(c => {
        const ok = (type === 'all' || c.dataset.type === type) && (time === 'any' || c.dataset.time === time);
        c.hidden = !ok;
        if (ok) n += 1;
      });
      const all = plural(total, 'activity', 'activities');
      count.textContent = n === total ? all : `${n} of ${all}`;
      none.hidden = n > 0;
      return n;
    };
    group.addEventListener('change', e => {
      if (!e.target.matches('.qb-filters input')) return;
      say(apply() ? count.textContent : 'No activities here match both filters');
    });
    $('[data-showall]', group).addEventListener('click', () => {
      $$('.qb-filters input[value="all"], .qb-filters input[value="any"]', group).forEach(i => { i.checked = true; });
      apply();
      say(count.textContent);
      $('.qb-filters input:checked', group).focus();
    });
  });
  const actCard = id => $(`.qb-act[data-act="${id}"]`);
  const actPax = a => ({ a: Math.min(a.pax.a, TRIP.adults), c: Math.min(a.pax.c, TRIP.children) });
  const actCount = a => { const p = actPax(a); return p.a + p.c; };
  const actWhoParts = (a, { short = false } = {}) => {
    const p = actPax(a);
    const n = p.a + p.c;
    const all = TRIP.adults + TRIP.children;
    const who = [plural(p.a, 'adult', 'adults')].concat(p.c ? [plural(p.c, 'child', 'children')] : []);
    if (n >= all) return who;
    const of = `${n} of ${plural(all, 'guest', 'guests')}`;
    return short ? [of] : [...who, of];
  };
  const actWho = (a, o) => actWhoParts(a, o).join(', ');
  const addedParts = a => ['Added', a.day, ...actWhoParts(a, { short: true })];
  const alineParts = a => [`${a.date} at ${a.time}`, ...actWhoParts(a)];
  const renderFoot = id => {
    const a = ACTS[id];
    const foot = $('[data-act-foot]', actCard(id));
    const row = el('div', 'qb-act__btns');
    const details = btn('qb-tlink', 'See details');
    details.dataset.todo = 'act-details';
    details.append(vh(`: ${a.name}`));
    if (a.added) {
      const st = el('p', 'qb-act__added');
      const words = el('span', 'qb-act__words');
      words.append(...nwLine(addedParts(a)));
      st.append(icon('i-checkc', 16), words);
      const ch = btn('qb-btn qb-btn--36', 'Change');
      ch.dataset.todo = 'change-act';
      ch.append(vh(`: ${a.name}`));
      row.append(ch, details);
      foot.replaceChildren(st, row);
    } else {
      const add = btn('qb-btn qb-btn--36 qb-btn--ink');
      add.dataset.actAdd = id;
      add.append(icon('i-plus', 16), 'Add', vh(`: ${a.name}`));
      row.append(add, details);
      foot.replaceChildren(row);
    }
  };
  const lineFor = id => {
    const a = ACTS[id];
    const li = el('li', 'qb-card qb-aline');
    li.dataset.aline = id;
    const ph = el('span', 'qb-aline__img');
    const img = el('img');
    img.src = a.img;
    img.alt = '';
    img.width = 64;
    img.height = 48;
    img.decoding = 'async';
    ph.append(img);
    const txt = el('div', 'qb-aline__txt');
    const d = el('p', 'qb-aline__d');
    d.append(...nwLine(alineParts(a)));
    txt.append(el('p', 'qb-aline__t', a.name), d);
    const amt = el('p', 'qb-aline__amt', fmt(pick(a)));
    amt.dataset.m = `a-${id}`;
    const ch = btn('qb-btn qb-btn--36', 'Change');
    ch.dataset.todo = 'change-act';
    ch.append(vh(`: ${a.name}`));
    const rm = btn('qb-tlink qb-tlink--quiet', 'Remove');
    rm.dataset.actRemove = id;
    rm.append(vh(`: ${a.name}`));
    li.append(ph, txt, amt, ch, rm);
    return li;
  };
  const renderAdded = hotel => {
    $(`[data-added="${hotel}"]`).replaceChildren(...addedIds().filter(id => ACTS[id].hotel === hotel).map(lineFor));
  };
  const setAdded = (id, on, { keep = false } = {}) => {
    const a = ACTS[id];
    a.added = on;
    if (on && !(keep && a.pax)) a.pax = { a: TRIP.adults, c: TRIP.children };
    renderFoot(id);
    renderAdded(a.hotel);
    const T = renderMoney();
    markSaved();
    return T;
  };
  const goneRow = id => {
    const a = ACTS[id];
    const li = el('li', 'qb-gone');
    li.dataset.gone = id;
    const p = el('p', null, `${a.name} removed.`);
    const undo = btn('qb-tlink', 'Undo');
    undo.append(vh(`: put ${a.name} back`));
    li.append(p, undo);
    let timer = 0;
    const later = () => {
      clearTimeout(timer);
      timer = setTimeout(() => { if (li.isConnected && !li.contains(doc.activeElement) && !li.matches(':hover')) li.remove(); }, 5000);
    };
    li.addEventListener('focusout', e => { if (!li.contains(e.relatedTarget)) later(); });
    li.addEventListener('pointerleave', later);
    li.addEventListener('focusin', () => clearTimeout(timer));
    li.addEventListener('pointerenter', () => clearTimeout(timer));
    undo.addEventListener('click', () => {
      clearTimeout(timer);
      setAdded(id, true, { keep: true });
      say(`${a.name} is back on the quotation`);
      const ch = $(`[data-aline="${id}"] .qb-btn`);
      if (ch) ch.focus({ preventScroll: true });
    });
    return li;
  };
  doc.addEventListener('click', e => {
    if (!(e.target instanceof Element)) return;
    const add = e.target.closest('[data-act-add]');
    if (add) {
      const id = add.dataset.actAdd;
      const T = setAdded(id, true);
      const next = $('.qb-act__btns .qb-btn', actCard(id));
      if (next) next.focus({ preventScroll: true });
      toast(`${ACTS[id].name} added for ${ACTS[id].date}. Customer pays ${fmt(T.cust)}.`);
      return;
    }
    const rm = e.target.closest('[data-act-remove]');
    if (rm) {
      const id = rm.dataset.actRemove;
      const list = $(`[data-added="${ACTS[id].hotel}"]`);
      const at = $$(':scope > li', list).findIndex(li => li.dataset.aline === id);
      const T = setAdded(id, false);
      const row = goneRow(id);
      list.insertBefore(row, list.children[Math.max(0, at)] || null);
      $('button', row).focus({ preventScroll: true });
      toast(`${ACTS[id].name} removed. Customer pays ${fmt(T.cust)}.`, {
        action: { label: 'Undo', fn: () => { if (!ACTS[id].added) $('button', row).click(); } },
      });
    }
  });
  const nameIn = $('[data-cname]');
  const nameOut = $('[data-name]');
  const renderDraftRow = () => {
    const li = $('[data-draft="silva2"]');
    if (!li) return;
    const label = TRIP.name || TRIP.ref;
    const name = $('.qb-draft__name', li);
    name.firstChild.textContent = TRIP.name || 'No name yet';
    name.classList.toggle('is-empty', !TRIP.name);
    $('[data-open] .vh', li).textContent = ` ${label}`;
    $('[data-draft-del] .vh', li).textContent = ` the draft ${label}`;
    $('.qb-draft__ref', li).textContent = [TRIP.tripId, TRIP.ref].filter(Boolean).join(', ');
    li.dataset.search = [TRIP.name, TRIP.tripId, TRIP.ref].filter(Boolean).join(' ').toLowerCase();
    li.dataset.label = label;
  };
  nameIn.addEventListener('input', () => {
    TRIP.name = nameIn.value.trim();
    nameOut.textContent = TRIP.name || 'No name yet';
    nameOut.classList.toggle('is-empty', !TRIP.name);
    renderDraftRow();
  });
  nameIn.addEventListener('change', markSaved);
  $('[data-tripid]').addEventListener('change', e => {
    TRIP.tripId = e.target.value.trim();
    renderDraftRow();
    markSaved();
  });
  const whenOut = $('[data-when]');
  const nwParts = (node, parts) => node.replaceChildren(...nwLine(parts));
  const renderWhen = () => {
    const who = [plural(TRIP.adults, 'adult', 'adults')];
    if (TRIP.children) who.push(plural(TRIP.children, 'child', 'children'));
    whenOut.textContent = `${TRIP.dates}, ${TRIP.nights} nights, ${who.join(', ')}`;
    $$('[data-t="silva2-when"]').forEach(n => nwParts(n, [`${TRIP.dates} 2026`, ...who, plural(TRIP.rooms, 'room', 'rooms')]));
  };
  const LIMITS = { adults: [1, 12], children: [0, 6], rooms: [1, 12] };
  const WORDS = { adults: ['adult', 'adults'], children: ['child', 'children'], rooms: ['room', 'rooms'] };
  const numGroups = $$('[data-num]');
  const renderNums = () => numGroups.forEach(g => {
    const key = g.dataset.num;
    const [lo, hi] = LIMITS[key];
    const max = key === 'rooms' ? Math.min(hi, TRIP.adults) : hi;
    const [less, more] = $$('button', g);
    $('[data-v]', g).textContent = String(TRIP[key]);
    setOff(less, TRIP[key] <= lo);
    setOff(more, TRIP[key] >= max);
  });
  numGroups.forEach(g => g.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b || isOff(b)) return;
    if (Q.nudge && Q.nudge()) return;
    const key = g.dataset.num;
    const rooms = TRIP.rooms;
    TRIP[key] += Number(b.dataset.d);
    if (TRIP.rooms > TRIP.adults) TRIP.rooms = TRIP.adults;
    renderNums();
    renderWhen();
    Q.onParty.forEach(fn => fn({ rooms: TRIP.rooms - rooms }));
    markSaved();
    say(plural(TRIP[key], ...WORDS[key]));
  }));
  const nat = $('[data-nat]');
  const natGroup = (label, names) => {
    const g = doc.createElement('optgroup');
    g.label = label;
    g.append(...names.map(n => new Option(n)));
    return g;
  };
  nat.append(natGroup('Frequent', FREQUENT), natGroup('All countries', COUNTRIES));
  const natHelp = $('[data-nat-help]');
  nat.addEventListener('change', () => {
    TRIP.nationality = nat.value;
    natHelp.replaceChildren('It sets the price.');
    markSaved();
  });
  $('[data-occ]').addEventListener('change', e => {
    TRIP.occasion = e.target.value;
    markSaved();
  });
  const delBtn = $('[data-del-btn]');
  const delAsk = $('#qb-del-ask');
  const delWord = word => {
    $('[data-del-t]').textContent = `Delete this ${word}`;
    $('[data-del-q]').textContent = `Delete this ${word}?`;
    $('[data-del-w]').textContent = word;
  };
  const askDelete = on => {
    away(delBtn, on);
    delBtn.setAttribute('aria-expanded', String(on));
    delAsk.hidden = !on;
    (on ? $('[data-del-no]') : delBtn).focus({ preventScroll: true });
  };
  delBtn.addEventListener('click', () => askDelete(true));
  $('[data-del-no]').addEventListener('click', () => askDelete(false));
  $('[data-del-yes]').addEventListener('click', () => {
    away(delBtn, false);
    delBtn.setAttribute('aria-expanded', 'false');
    delAsk.hidden = true;
    const word = $('[data-del-w]').textContent;
    if (go('panel', { deleted: 'silva2' })) toast(`${word === 'draft' ? 'Draft' : 'Quotation'} ${TRIP.name || 'Silva 2'} deleted.`);
  });
  const panel = $('[data-panel]');
  const panelTitle = $('#qb-panel-t');
  let panelOpen = false;
  const openPanel = ({ instant = false } = {}) => {
    if (panelOpen) return;
    panelOpen = true;
    const run = () => {
      panel.classList.add('is-open');
      scrim.classList.add('is-open');
      setTab('away');
    };
    if (P.on) {
      scrim.classList.add('is-open');
      setTab('away');
      panelSheet();
    } else if (instant) instantly(run);
    else run();
    qtab.inert = true;
    panelTitle.focus({ preventScroll: true });
  };
  const closePanel = ({ focusTab = false, next = null } = {}) => {
    if (!panelOpen) return;
    panelOpen = false;
    panel.classList.remove('is-open');
    const S = shellApi();
    if (S && S.sheet.isOpen(panel)) S.sheet.close(panel, { returnFocus: false });
    qtab.inert = false;
    $$('.qb-draft .qb-ask').forEach(a => a.remove());
    if (next === null && sheetMode !== 'open') {
      scrim.classList.remove('is-open');
      setTab('empty');
      if (focusTab) qtab.focus();
    }
  };
  $('[data-panel-close]').addEventListener('click', () => closePanel({ focusTab: true }));
  const newName = $('[data-new-name]');
  const newId = $('[data-new-id]');
  const startH = $('[data-start-h]');
  const startLate = on => {
    if (startH.classList.contains('is-late') === on) return;
    startH.classList.toggle('is-late', on);
    if (on) startH.prepend(icon('i-alert', 16));
    else { const ic = $('svg', startH); if (ic) ic.remove(); }
  };
  [newName, newId].forEach(i => i.addEventListener('input', () => { if (newName.value.trim() || newId.value.trim()) startLate(false); }));
  $('[data-start]').addEventListener('click', () => {
    if (!newName.value.trim() && !newId.value.trim()) {
      startLate(true);
      newName.focus();
      say(startH.textContent);
      return;
    }
    toast('Starting a new quotation is not part of this concept.');
  });
  scrim.addEventListener('click', () => { if (panelOpen) closePanel({ focusTab: true }); });
  qtab.addEventListener('click', e => {
    e.preventDefault();
    if (sheetMode === 'hidden') {
      setSheet('open');
      $('#qb-name').focus({ preventScroll: true });
    } else if (sheetMode === 'off' && !panelOpen) openPanel();
  });
  const dsearch = $('[data-dsearch]');
  const dnone = $('[data-dnone]');
  const filterDrafts = () => {
    const q = dsearch.value.trim().toLowerCase();
    const rows = $$('[data-draft]');
    let n = 0;
    rows.forEach(li => {
      const ok = !q || li.dataset.search.includes(q);
      li.hidden = !ok;
      if (ok) n += 1;
    });
    dnone.textContent = rows.length ? 'No drafts match. Try a name or a reference like Q-99D4YM-1.' : 'No drafts left. Start a new quotation above.';
    dnone.hidden = n > 0;
  };
  let dsTimer = 0;
  dsearch.addEventListener('input', () => {
    filterDrafts();
    clearTimeout(dsTimer);
    dsTimer = setTimeout(() => {
      const n = $$('[data-draft]').filter(li => !li.hidden).length;
      say(n ? plural(n, 'draft', 'drafts') : dnone.textContent);
    }, 300);
  });
  const askRow = li => {
    $$('.qb-draft .qb-ask').forEach(a => a.remove());
    const ask = el('div', 'qb-ask');
    const q = el('p', 'qb-ask__q', 'Delete this draft?');
    q.id = `qb-ask-${li.dataset.draft}`;
    ask.setAttribute('role', 'group');
    ask.setAttribute('aria-labelledby', q.id);
    ask.append(q);
    const act = el('div', 'qb-ask__act');
    const yes = btn('qb-btn qb-btn--36 qb-btn--late', 'Delete draft');
    const no = btn('qb-btn qb-btn--36', 'Keep it');
    act.append(yes, no);
    ask.append(act);
    li.append(ask);
    no.addEventListener('click', () => {
      ask.remove();
      $('[data-draft-del]', li).focus();
    });
    yes.addEventListener('click', () => {
      const name = li.dataset.label || $('.qb-draft__name', li).firstChild.textContent.trim();
      clearTimeout(dsTimer);
      li.remove();
      filterDrafts();
      panelTitle.focus({ preventScroll: true });
      toast(`Draft ${name} deleted.`);
    });
    no.focus();
  };
  $('[data-dlist]').addEventListener('click', e => {
    const open = e.target.closest('[data-open]');
    if (open) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      go('');
      $('#qb-name').focus({ preventScroll: true });
      return;
    }
    const del = e.target.closest('[data-draft-del]');
    if (del) askRow(del.closest('[data-draft]'));
  });
  const removeDraft = id => {
    const li = $(`[data-draft="${id}"]`);
    if (li) li.remove();
    filterDrafts();
  };
  doc.addEventListener('keydown', e => {
    if (panelOpen && e.key === 'Tab' && Q.trapIn) { Q.trapIn(e, panel, panelTitle); return; }
    if (e.key !== 'Escape' || e.defaultPrevented) return;
    if (panelOpen) {
      e.preventDefault();
      const rowAsk = $('.qb-draft .qb-ask');
      if (rowAsk) {
        const li = rowAsk.closest('[data-draft]');
        rowAsk.remove();
        $('[data-draft-del]', li).focus();
      } else closePanel({ focusTab: true });
      return;
    }
    if (!delAsk.hidden) {
      e.preventDefault();
      askDelete(false);
    }
  });
  const DAY_DATES = ['Wed 2', 'Thu 3', 'Fri 4', 'Sat 5', 'Sun 6', 'Mon 7', 'Tue 8', 'Wed 9', 'Thu 10', 'Fri 11', 'Sat 12', 'Sun 13', 'Mon 14', 'Tue 15', 'Wed 16', 'Thu 17'];
  const STAY = {
    arena: {
      key: 'arena', no: 1, name: 'Arena Beach Hotel', img: 'img/stays/arena.jpg',
      when: 'Wed 2 to Thu 10 Dec', nights: 8, first: 1, last: 8, all: 'All nights, Wed 2 to Thu 10',
      taxPP: 6, free: 0, f: 1008 / 984, split: null,
      meal: 'hb', rooms: [{ type: 'std', adults: 2, children: 0 }],
      order: ['std', 'sdx', 'ddi', 'sdi', 'dds', 'pds', 'psd'],
      types: {
        std: { name: 'Standard Room (No window or balcony)', short: 'Standard Room', feat: '', fits: [2, 1], rate: 93 },
        sdx: { name: 'Standard Deluxe Room with Balcony', short: 'Standard Deluxe Room', feat: 'Balcony', fits: [2, 1], rate: 99 },
        ddi: { name: 'Deluxe Double Room with Balcony and Island View', short: 'Deluxe Double Room', feat: 'Balcony', fits: [2, 1], rate: 109 },
        sdi: { name: 'Super Deluxe Room with Balcony and Island View', short: 'Super Deluxe Room', feat: 'Balcony', fits: [3, 1], rate: 122 },
        dds: { name: 'Deluxe Double Room with Balcony and Seaview', short: 'Deluxe Double Room', feat: 'Balcony', fits: [2, 1], rate: 128 },
        pds: { name: 'Premium Double Room with Balcony and Seaview', short: 'Premium Double Room', feat: 'Balcony', fits: [2, 1], rate: 141 },
        psd: { name: 'Premium Super Deluxe Room with Balcony and Seaview', short: 'Premium Super Deluxe Room', feat: 'Balcony', fits: [3, 1], rate: 161 },
      },
      mealOrder: ['bb', 'hb', 'fb'],
      meals: {
        bb: { name: 'Bed & Breakfast', d: 'Room inclusive of breakfast.', pp: 0 },
        hb: { name: 'Half Board', code: 'HB', d: 'Room inclusive of breakfast plus lunch or dinner.', pp: 15 },
        fb: { name: 'Full Board', code: 'FB', d: 'Room inclusive of breakfast, lunch and dinner.', pp: 30 },
      },
      perk: 'A honeymoon cake, bed decoration',
      extras: [['In-room coffee & tea and mineral water', 'In-room coffee & tea, 1 bottle of 500 ml mineral water']],
    },
    coral: {
      key: 'coral', no: 2, name: 'Coral Lagoon Resort & Spa', img: 'img/stays/coral.jpg',
      when: 'Thu 10 to Thu 17 Dec', nights: 7, first: 9, last: 15, all: 'All nights, Thu 10 to Thu 17',
      taxPP: 12, free: 1, offer: 'Stay 7 Pay 6', f: 4173 / 4080, offerF: 695 / 680, split: null,
      meal: 'ai', rooms: [{ type: 'bv', adults: 2, children: 0 }],
      order: ['bv'],
      types: { bv: { name: 'Beach Villa', short: 'Beach Villa', feat: '', fits: null, cap: [2, 1], rate: 680 } },
      mealOrder: ['ai'],
      meals: { ai: { name: 'All Inclusive', d: '', pp: 0, inRate: true } },
      perk: 'Bottle of sparkling wine on arrival, romantic bed decoration, sunset cocktails for two',
      extras: [],
    },
  };
  const MOVE = {
    opt: 'shared',
    then: 'then Coral Lagoon Resort & Spa shared seaplane, change at the airport',
    opts: {
      shared: { a: 694, c: 709, seat: 347, boat: 0, f: 709 / 694, t: 'Arena Beach Hotel shared speedboat', nw: '(08:00, 12:00, 16:00)', mode: 'shared speedboat', times: 'Boats at 08:00, 12:00 and 16:00, about 35 min' },
      private: { a: 906, c: 926, seat: 325, boat: 256, f: 926 / 906, t: 'Arena Beach Hotel private speedboat', nw: '', mode: 'private speedboat', times: 'About 35 min' },
    },
  };
  const LEG_RATE = { 't-arr': { seat: 22, boat: 0, f: 45 / 44 }, 't-dep': { seat: 325, boat: 0, f: 664 / 650 } };
  Object.assign(ACTS.adaaran, { dur: '8 h 30 min', min: 6 });
  Object.assign(TODO, {
    'split-one': 'Splitting the stay at Coral Lagoon Resort & Spa is not part of this concept.',
    'other-rooms': 'Other villas at Coral Lagoon Resort & Spa are not part of this concept.',
    'remove-leg': 'Removing a transfer is not part of this concept.',
    'copy-choice': 'Copying a choice is not part of this concept.',
    'empty-choice': 'Starting an empty choice is not part of this concept.',
  });
  const ppl = r => r.adults + r.children;
  const partyOf = rooms => rooms.reduce((s, r) => ({ a: s.a + r.adults, c: s.c + r.children }), { a: 0, c: 0 });
  const guestsText = (a, c) => [plural(a, 'adult', 'adults')].concat(c ? [plural(c, 'child', 'children')] : []).join(', ');
  const tripGuests = () => guestsText(TRIP.adults, TRIP.children);
  const guestParts = () => [plural(TRIP.adults, 'adult', 'adults')].concat(TRIP.children ? [plural(TRIP.children, 'child', 'children')] : []);
  const tripParty = () => TRIP.adults + TRIP.children;
  const fitsText = f => `${plural(f[0], 'adult', 'adults')}${f[1] ? ` + ${plural(f[1], 'child', 'children')}` : ''}`;
  const capOf = (h, type) => h.types[type].fits || h.types[type].cap || [9, 9];
  const capRoom = (h, r, split = h.split) => {
    const a = capOf(h, r.type);
    if (!split || !r.type2) return a;
    const b = capOf(h, r.type2);
    return [Math.min(a[0], b[0]), Math.min(a[1], b[1])];
  };
  const nightDate = (h, i) => DAY_DATES[h.first - 1 + i];
  const stayRange = (h, at, n) => `${nightDate(h, at)} to ${nightDate(h, at + n)}, ${plural(n, 'night', 'nights')}`;
  const nightRun = (h, at, n) => (n === 1 ? `${nightDate(h, at)} Dec, 1 night` : `${nightDate(h, at)} to ${nightDate(h, at + n - 1)} Dec, ${n} nights`);
  const partsOf = (h, rooms = h.rooms, split = h.split) => (split
    ? [{ at: 0, n: split.at, types: rooms.map(r => r.type) }, { at: split.at, n: h.nights - split.at, types: rooms.map(r => r.type2 || r.type) }]
    : [{ at: 0, n: h.nights, types: rooms.map(r => r.type) }]);
  const roomPrice = (h, r, type = r.type, meal = h.meal, nights = h.nights, free = h.free) => {
    const part = h.types[type].rate * (nights - free) + h.meals[meal].pp * r.adults * nights;
    const tax = h.taxPP * ppl(r) * nights;
    const rc = Math.round(part * h.f);
    return { a: part + tax, c: rc + tax, ra: part, rc, tax };
  };
  const partPrice = (h, r, parts, j, i, meal = h.meal) => roomPrice(h, r, parts[j].types[i], meal, parts[j].n, j === parts.length - 1 ? h.free : 0);
  const stayPrice = (h, rooms = h.rooms, meal = h.meal, split = h.split) => {
    const parts = partsOf(h, rooms, split);
    const ra = parts.reduce((s, pt, j) => s + rooms.reduce((x, r, i) => x + partPrice(h, r, parts, j, i, meal).ra, 0), 0);
    const tax = rooms.reduce((s, r) => s + h.taxPP * ppl(r) * h.nights, 0);
    const rc = Math.round(ra * h.f);
    return { a: ra + tax, c: rc + tax, ra, rc, tax };
  };
  const pickPart = p => (Q.role === 'staff' ? p.rc : p.ra);
  const syncStay = k => {
    const h = STAY[k];
    const p = stayPrice(h);
    MONEY[k] = { a: p.a, c: p.c };
    MONEY[`${k}-room`] = { a: p.ra, c: p.rc };
    MONEY[`${k}-tax`] = { a: p.tax, c: p.tax };
    if (h.free) {
      const last = partsOf(h).slice(-1)[0];
      const o = last.types.reduce((s, t) => s + h.types[t].rate * h.free, 0);
      MONEY[`${k}-offer`] = { a: o, c: Math.round(o * h.offerF) };
    }
  };
  const setT = (key, text) => $$(`[data-t="${key}"]`).forEach(n => { n.textContent = text; });
  const roomsWord = h => plural(h.rooms.length, 'room', 'rooms');
  const mealName = h => h.meals[h.meal].name;
  const shortOf = h => {
    const p = partyOf(h.rooms);
    return Math.max(0, tripParty() - p.a - p.c);
  };
  const roomsLine = h => {
    const uniq = list => [...new Set(list)];
    if (h.split) {
      const a = uniq(h.rooms.map(r => h.types[r.type].short));
      const b = uniq(h.rooms.map(r => h.types[r.type2 || r.type].short));
      return `${roomsWord(h)}: ${a.join(' and ')}, then ${b.join(' and ')} from ${nightDate(h, h.split.at)}`;
    }
    const names = uniq(h.rooms.map(r => (h.rooms.length > 1 ? h.types[r.type].short : h.types[r.type].name)));
    return h.rooms.length === 1 ? `1 room, ${names[0]}` : `${roomsWord(h)}: ${names.join(' and ')}`;
  };
  const roomRows = h => {
    const parts = partsOf(h);
    const rows = [];
    h.rooms.forEach((r, i) => parts.forEach((pt, j) => {
      const row = el('div', j ? 'qb-room qb-room--cont' : 'qb-room');
      row.dataset.roomRow = h.key;
      const who = el('p', 'qb-room__who');
      if (!j) who.append(el('b', null, `Room ${i + 1}`), el('span', null, guestsText(r.adults, r.children)));
      const ty = el('p', 'qb-room__type');
      ty.append(el('b', null, h.types[pt.types[i]].name), el('span', null, parts.length > 1 ? `Part ${j + 1}, ${stayRange(h, pt.at, pt.n)}` : h.all));
      if (j === parts.length - 1 && parts.length > 1 && i === h.rooms.length - 1) {
        const note = el('span', 'qb-room__note');
        note.append(icon('i-swap', 16), `Split stay, same hotel, from ${nightDate(h, pt.at)}, no transfer needed`);
        ty.append(note);
      }
      const amt = el('p', 'qb-room__amt');
      if (h.rooms.length === 1 && parts.length === 1) {
        amt.dataset.m = `${h.key}-room`;
        amt.textContent = fmt(value(`${h.key}-room`));
      } else {
        amt.dataset.rm = `${h.key}:${i}:${j}`;
        amt.textContent = fmt(pickPart(partPrice(h, r, parts, j, i)));
      }
      row.append(who, ty, amt);
      rows.push(row);
    }));
    return rows;
  };
  const renderStay = k => {
    const h = STAY[k];
    const p = partyOf(h.rooms);
    const placed = ppl({ adults: p.a, children: p.c });
    const short = placed < tripParty();
    setT(`${k}-meal`, mealName(h));
    setT(`${k}-party`, `${roomsWord(h)} for ${guestsText(p.a, p.c)}`);
    setT(`${k}-placed`, `${placed} of ${plural(tripParty(), 'guest', 'guests')} placed`);
    const li = $(`[data-placed="${k}"]`);
    if (li) {
      li.classList.toggle('is-short', short);
      $('use', li).setAttribute('href', `${SPRITE}#${short ? 'i-alert' : 'i-check'}`);
    }
    setT(`${k}-inrooms`, roomsWord(h));
    setT(`${k}-inmeal`, `${h.nights} nights, ${mealName(h)}${h.split ? `, split from ${nightDate(h, h.split.at)}` : ''}`);
    if (k === 'arena') setT('arena-line', `${h.nights} nights, ${mealName(h)}`);
    const card = doc.getElementById(`qb-hotel-${k}`);
    const old = $$(`[data-room-row="${k}"]`, card);
    if (old.length) {
      old[0].before(...roomRows(h));
      old.forEach(n => n.remove());
    }
  };
  const renderPerks = () => {
    const hm = TRIP.occasion === 'Honeymoon';
    $$('[data-honeymoon]').forEach(r => { r.hidden = !hm; });
    setT('arena-insum', `Green Tax included, ${plural(hm ? 2 : 1, 'free extra', 'free extras')}`);
    setT('coral-insum', hm ? 'Green Tax included, 1 free extra' : 'Green Tax included');
  };
  $('[data-occ]').addEventListener('change', renderPerks);
  const renderMove = () => {
    const o = MOVE.opts[MOVE.opt];
    const n = $('[data-t="move-1"]');
    const nw = el('span', 'qb-nw', o.nw);
    n.replaceChildren(o.t, ...(o.nw ? [' ', nw] : []));
  };
  const legPrice = rate => {
    const a = rate.boat + rate.seat * tripParty();
    return { a, c: Math.round(a * rate.f) };
  };
  const priceLegs = () => {
    Object.keys(LEG_RATE).forEach(k => { MONEY[k] = legPrice(LEG_RATE[k]); });
    Object.values(MOVE.opts).forEach(o => Object.assign(o, legPrice(o)));
    const o = MOVE.opts[MOVE.opt];
    MONEY['t-move'] = { a: o.a, c: o.c };
    setT('legs-for', `for ${tripGuests()}`);
  };
  const fitParty = (h, dRooms = 0) => {
    for (let n = 0; n < dRooms; n += 1) {
      const from = h.rooms.reduce((m, r) => (r.adults > m.adults ? r : m), h.rooms[0]);
      const room = { type: h.rooms[0].type, adults: 0, children: 0 };
      if (h.split) room.type2 = h.rooms[0].type2 || h.rooms[0].type;
      if (from.adults > 1) { from.adults -= 1; room.adults = 1; }
      h.rooms.push(room);
    }
    for (let n = 0; n > dRooms && h.rooms.length > 1; n -= 1) h.rooms.pop();
    const got = partyOf(h.rooms);
    let a = TRIP.adults - got.a;
    let c = TRIP.children - got.c;
    for (let i = h.rooms.length - 1; i >= 0 && (a < 0 || c < 0); i -= 1) {
      const r = h.rooms[i];
      while (a < 0 && r.adults > 1) { r.adults -= 1; a += 1; }
      while (c < 0 && r.children > 0) { r.children -= 1; c += 1; }
    }
    while (a < 0 && h.rooms.length > 1) {
      const gone = h.rooms.pop();
      a += gone.adults;
      c += gone.children;
    }
    h.rooms.forEach(r => { if (a > 0 && r.adults === 0) { r.adults = 1; a -= 1; } });
    h.rooms.forEach(r => { const f = capRoom(h, r); while (a > 0 && r.adults < f[0]) { r.adults += 1; a -= 1; } });
    h.rooms.forEach(r => { const f = capRoom(h, r); while (c > 0 && r.adults > 0 && r.children < f[1]) { r.children += 1; c -= 1; } });
    if (h.rooms.length > 1) h.rooms = h.rooms.filter((r, i) => i === 0 || r.adults > 0);
  };
  Q.onParty.push(({ rooms: dRooms = 0 } = {}) => {
    HOTELS.forEach(k => {
      fitParty(STAY[k], dRooms);
      syncStay(k);
      renderStay(k);
    });
    priceLegs();
    renderMoney();
  });
  const EDIT_WORDS = {
    rooms: ['Rooms being edited, not saved yet', 'Save or cancel the room changes first.'],
    meal: ['Meal plan being changed, not saved yet', 'Save or cancel the meal plan first.'],
    leg: ['A boat being changed, not saved yet', 'Use or cancel the boat change first.'],
    choice: ['A choice being added, not saved yet', 'Pick how to start the choice, or cancel.'],
    ask: ['A request to Aadha being written, not saved yet', ''],
    adding: ['Adding a hotel, not saved yet', ''],
  };
  const Edit = { cur: null, closing: false };
  const startEdit = (kind, o) => {
    Edit.cur = { kind, ...o };
    o.card.classList.add('qb-ed');
    saveState.editing(...EDIT_WORDS[kind]);
    return Edit.cur;
  };
  const endEdit = () => {
    const e = Edit.cur;
    if (!e) return;
    Edit.cur = null;
    e.card.classList.remove('qb-ed');
    e.teardown();
    saveState.saved();
    const back = [e.opener, e.fallback].find(n => n && n.isConnected && n.getClientRects().length && !n.closest('.qb-away'));
    if (back) back.focus({ preventScroll: true });
  };
  const closeEdit = () => {
    Edit.closing = true;
    try { go(''); } finally { Edit.closing = false; }
  };
  const nudge = () => {
    const e = Edit.cur;
    if (!e) return false;
    const f = e.foot;
    const r = f.getBoundingClientRect();
    if (r.top < 152 || r.bottom > innerHeight) window.scrollBy({ top: r.bottom - innerHeight + 24, behavior: smooth() });
    f.classList.remove('is-nudge');
    void f.offsetWidth;
    f.classList.add('is-nudge');
    f.focus({ preventScroll: true });
    say(EDIT_WORDS[e.kind][1] || EDIT_WORDS[e.kind][0]);
    return true;
  };
  const reveal = (node, { instant = false, block = 'start' } = {}) => {
    const r = node.getBoundingClientRect();
    if (r.top >= 152 && r.top <= innerHeight - 240) return;
    node.scrollIntoView({ behavior: instant ? 'instant' : smooth(), block });
  };
  const revealIn = (sc, node, { instant = false } = {}) => {
    if (!sc || !node) return;
    const head = $(':scope > .sheet__head', sc);
    const foot = $(':scope > .qb-efoot, :scope > .sheet__foot', sc);
    const top = (head ? head.offsetHeight : 0) + 8;
    const bottom = sc.clientHeight - (foot ? foot.offsetHeight : 0) - 8;
    const r = node.getBoundingClientRect();
    const y = r.top - sc.getBoundingClientRect().top - sc.clientTop;
    let d = 0;
    if (y < top || r.height > bottom - top) d = y - top;
    else if (y + r.height > bottom) d = y + r.height - bottom;
    if (Math.abs(d) > 1) sc.scrollBy({ top: d, behavior: instant ? 'instant' : smooth() });
  };
  const keepFocus = (box, fn) => {
    const a = doc.activeElement;
    const fk = a && box.contains(a) && a.dataset ? a.dataset.fk : null;
    fn();
    if (fk) {
      const n = $(`[data-fk="${fk}"]`, box);
      if (n) n.focus({ preventScroll: true });
    }
  };
  const editHost = (title, sub) => {
    if (!P.on) return null;
    const S = shellApi();
    const s = phoneSheet({ kind: 'bottom', title, sub, cls: 'qb-esheet' });
    doc.body.append(s);
    let done = false;
    return {
      el: s,
      open: opener => S.sheet.open(s, { opener, onClose: () => { if (!done && Edit.cur && !Edit.closing) closeEdit(); } }),
      close: () => {
        done = true;
        if (S.sheet.isOpen(s)) S.sheet.close(s, { returnFocus: false });
        setTimeout(() => s.remove(), 400);
      },
    };
  };
  const footBar = (label, lead, ...actions) => {
    const foot = el('div', 'qb-efoot');
    foot.tabIndex = -1;
    foot.setAttribute('role', 'group');
    foot.setAttribute('aria-label', label);
    const act = el('div', 'qb-efoot__act');
    const cancel = btn('qb-btn', 'Cancel');
    cancel.addEventListener('click', closeEdit);
    act.append(cancel, ...actions);
    foot.append(lead, act);
    return foot;
  };
  const editFoot = ({ label, status, lead, save, onSave }) => {
    const left = lead || el('p', 'qb-efoot__st', status);
    const ok = btn('qb-btn qb-btn--ink', save);
    setOff(ok, true);
    ok.addEventListener('click', () => {
      if (isOff(ok)) { say(lead ? 'Pick another option first' : left.textContent); return; }
      onSave();
    });
    return { foot: footBar(label, left, ok), status: lead ? null : left, ok };
  };
  const stepper = ({ label, labelledby, value: v, min, max, fk, less, more }) => {
    const g = el('div', 'qb-num');
    g.setAttribute('role', 'group');
    if (labelledby) g.setAttribute('aria-labelledby', labelledby);
    else g.setAttribute('aria-label', label);
    g.dataset.stp = fk;
    const a = btn('qb-nbtn');
    a.setAttribute('aria-label', less);
    a.dataset.d = '-1';
    a.dataset.fk = `${fk}-`;
    a.append(icon('i-minus', 16));
    setOff(a, v <= min);
    const b = btn('qb-nbtn');
    b.setAttribute('aria-label', more);
    b.dataset.d = '1';
    b.dataset.fk = `${fk}+`;
    b.append(icon('i-plus', 16));
    setOff(b, v >= max);
    g.append(a, el('span', 'qb-num__v', String(v)), b);
    return g;
  };
  const radioRow = ({ name, value: v, checked, title, sub, amt, diff, now, fk, data = {} }) => {
    const row = el('label', 'qb-radio');
    const inp = el('input');
    inp.type = 'radio';
    inp.name = name;
    inp.value = v;
    inp.checked = checked;
    inp.dataset.fk = fk;
    Object.assign(inp.dataset, data);
    const tx = el('span', 'qb-radio__txt');
    tx.append(el('span', 'qb-radio__t', title));
    if (sub) tx.append(el('span', 'qb-radio__s', sub));
    const am = el('span', 'qb-radio__amt');
    am.append(el('b', null, amt), el('span', now ? 'is-now' : null, diff));
    row.append(inp, tx, am);
    return row;
  };
  const radioGroup = (labelledby, rows) => {
    const g = el('div', 'qb-rgrp');
    g.setAttribute('role', 'radiogroup');
    g.setAttribute('aria-labelledby', labelledby);
    g.append(...rows);
    return g;
  };
  const chipGroup = (name, labelledby, items, checked, fkPre) => {
    const g = el('div', 'qb-chips');
    g.setAttribute('role', 'radiogroup');
    g.setAttribute('aria-labelledby', labelledby);
    items.forEach(([v, w]) => {
      const lab = el('label', 'qb-chip');
      const inp = el('input');
      inp.type = 'radio';
      inp.name = name;
      inp.value = v;
      inp.checked = checked === v;
      if (fkPre) inp.dataset.fk = `${fkPre}${v}`;
      lab.append(inp, el('span', null, w));
      g.append(lab);
    });
    return g;
  };
  const hotelEdit = (kind, k, opts = {}) => {
    const h = STAY[k];
    const card = doc.getElementById(`qb-hotel-${k}`);
    const head = $('.qb-hotel__head', card);
    const keep = n => n === head || (kind === 'meal' && n.matches('.qb-room'));
    const host = editHost(kind === 'rooms' ? 'Edit rooms' : 'Change meal plan', h.name);
    const made = host ? [] : [...card.children].filter(n => !keep(n));
    made.forEach(n => away(n, true));
    const party = { a: TRIP.adults, c: TRIP.children };
    const placedNow = partyOf(h.rooms);
    const draft = {
      rooms: h.rooms.map(r => ({ ...r })), meal: h.meal, list: '',
      split: h.split ? { ...h.split } : null, splitOpen: !!h.split || !!opts.split, entry: opts.split ? 'split' : 'rooms',
    };
    const body = el('div', 'qb-edit');
    const tId = `qb-ed-${k}-t`;
    const isRooms = kind === 'rooms';
    const F = editFoot({
      label: isRooms ? `Rooms at ${h.name}: save or cancel` : `Meal plan at ${h.name}: save or cancel`,
      status: isRooms ? 'Nothing changed yet.' : 'Pick a meal plan. It is used for every room here.',
      save: isRooms ? 'Save rooms' : 'Save meal plan',
      onSave: () => (isRooms ? saveRooms() : saveMeal()),
    });
    const box = host ? host.el : card;
    box.append(body, F.foot);
    const listKey = (i, p2) => (p2 ? `${i}:2` : `${i}`);
    const parseList = key => { const [i, p] = String(key).split(':'); return [Number(i), p === '2']; };
    const parts = () => partsOf(h, draft.rooms, draft.split);
    const wasType = (i, p2) => {
      const was = h.rooms[i] || h.rooms[0];
      return p2 && h.split ? (was.type2 || was.type) : was.type;
    };
    const roomsStatus = () => {
      const got = partyOf(draft.rooms);
      const want = party.a + party.c;
      if (got.a + got.c < want) return [`${got.a + got.c} of ${plural(want, 'guest', 'guests')} placed. Place everyone before you save.`, false];
      const changes = [];
      if (draft.rooms.length !== h.rooms.length) changes.push(plural(draft.rooms.length, 'room', 'rooms'));
      draft.rooms.forEach((r, i) => { if (r.type !== wasType(i, false)) changes.push(h.types[r.type].short); });
      const more = got.a + got.c - (placedNow.a + placedNow.c);
      if (more > 0) changes.push(`${plural(more, 'guest', 'guests')} placed`);
      else if (draft.rooms.length === h.rooms.length && draft.rooms.some((r, i) => r.adults !== h.rooms[i].adults || r.children !== h.rooms[i].children)) changes.push('guests moved');
      const sd = draft.split;
      const ss = h.split;
      if (sd) {
        const moved = draft.rooms.filter((r, i) => (r.type2 || r.type) !== wasType(i, true));
        if (!ss || ss.at !== sd.at || moved.length) changes.push([`split from ${nightDate(h, sd.at)}`, ...new Set(moved.map(r => h.types[r.type2 || r.type].short))].join(', '));
      } else if (ss) changes.push('no split');
      if (draft.list !== '' && !changes.length) {
        const [i] = parseList(draft.list);
        return [`Pick a room for Room ${i + 1}, or close the list.`, false];
      }
      if (!changes.length) return [draft.splitOpen && !sd ? 'Pick the night to split from.' : 'Nothing changed yet.', false];
      const d = pick(stayPrice(h, draft.rooms, h.meal, sd)) - pick(stayPrice(h));
      return [`${plural(changes.length, 'change', 'changes')}: ${changes.join(', ')}, ${d ? fmtDiff(d) : 'same price'}`, true];
    };
    const mealStatus = () => {
      if (draft.meal === h.meal) return ['Pick a meal plan. It is used for every room here.', false];
      const d = pick(stayPrice(h, h.rooms, draft.meal)) - pick(stayPrice(h));
      return [`1 change: ${h.meals[draft.meal].name}, ${fmtDiff(d)}`, true];
    };
    const roomList = (r, i, p2, nId) => {
      const ps = parts();
      const j = p2 ? 1 : 0;
      const box = el('div', 'qb-rbox qb-rlist');
      box.id = `${nId}${p2 ? 'b' : ''}-list`;
      const part = ps.length > 1 ? `, part ${j + 1}` : '';
      const hd = el('p', 'qb-rlist__h', `Room ${i + 1}${part}, ${guestsText(r.adults, r.children)}, ${plural(ps[j].n, 'night', 'nights')}, ${h.meals[h.meal].name}. Price for this room, and the difference from now.`);
      hd.id = `${box.id}-h`;
      const nowType = wasType(i, p2);
      const free = j === ps.length - 1 ? h.free : 0;
      const now = pick(roomPrice(h, r, nowType, h.meal, ps[j].n, free));
      const cur = p2 ? (r.type2 || r.type) : r.type;
      const rows = h.order.map(t => {
        const ty = h.types[t];
        const p = pick(roomPrice(h, r, t, h.meal, ps[j].n, free));
        const fit = ty.fits ? `fits ${fitsText(ty.fits)}` : '';
        const sub = ty.feat ? `${ty.feat}${fit ? `, ${fit}` : ''}` : fit.replace(/^f/, 'F');
        return radioRow({ name: `qb-room-${k}-${i}${p2 ? 'b' : ''}`, value: t, checked: cur === t, title: ty.name, sub, amt: fmt(p), diff: t === nowType ? 'Now' : fmtDiff(p - now), now: t === nowType, fk: `rad${i}${p2 ? 'b' : ''}-${t}`, data: { room: String(i), part: p2 ? '2' : '1' } });
      });
      const foot = el('div', 'qb-rlist__foot');
      const close = btn('qb-tlink', 'Close list');
      close.dataset.closeList = listKey(i, p2);
      close.dataset.fk = `close${i}${p2 ? 'b' : ''}`;
      close.append(vh(` of rooms for Room ${i + 1}${part}`));
      foot.append(close);
      box.append(hd, radioGroup(hd.id, rows), foot);
      return box;
    };
    const roomBox = (r, i, p2, nId, splitBtn) => {
      const ps = parts();
      const j = p2 ? 1 : 0;
      const t = p2 ? (r.type2 || r.type) : r.type;
      const ty = h.types[t];
      const box = el('div', 'qb-rbox');
      const top = el('div', 'qb-rbox__top');
      const tx = el('div');
      tx.append(el('p', 'qb-rbox__name', ty.name), el('p', 'qb-rbox__fits', ty.fits ? `Fits ${fitsText(ty.fits)}` : `${plural(ps[j].n, 'night', 'nights')}, ${h.meals[h.meal].name}`));
      top.append(tx, el('p', 'qb-rbox__amt', fmt(pick(roomPrice(h, r, t, h.meal, ps[j].n, j === ps.length - 1 ? h.free : 0)))));
      const act = el('div', 'qb-rbox__act');
      const key = listKey(i, p2);
      const ch = btn('qb-btn qb-btn--36');
      ch.append('Change room', vh(` for Room ${i + 1}${ps.length > 1 ? `, part ${j + 1}` : ''}`), icon('i-down', 16));
      ch.dataset.fk = `list${key}`;
      if (h.order.length > 1) {
        ch.dataset.list = key;
        ch.setAttribute('aria-expanded', String(draft.list === key));
        ch.setAttribute('aria-controls', `${nId}${p2 ? 'b' : ''}-list`);
      } else ch.dataset.todo = 'other-rooms';
      act.append(ch);
      if (splitBtn) {
        const sp = btn('qb-btn qb-btn--36');
        sp.append(icon('i-swap', 16), 'Split stay, change room type', vh(` for Room ${i + 1}`));
        sp.dataset.splitOpen = '';
        sp.dataset.fk = `split${i}`;
        act.append(sp);
      }
      box.append(top, act);
      return box;
    };
    const roomBlock = (r, i) => {
      const wrap = el('div', 'qb-redit');
      const nId = `qb-ed-${k}-r${i}`;
      const who = el('div', 'qb-redit__who');
      const n = el('p', 'qb-redit__n', `Room ${i + 1}`);
      n.id = nId;
      who.append(n, el('p', 'qb-redit__g', guestsText(r.adults, r.children)));
      const got = partyOf(draft.rooms);
      const cap = capRoom(h, r, draft.split);
      const maxA = Math.min(cap[0], r.adults + party.a - got.a);
      const maxC = Math.min(cap[1], r.children + party.c - got.c);
      const st = (word, key, v, min, max, one) => {
        const row = el('div', 'qb-redit__st');
        const lab = el('span', null, word);
        lab.id = `${nId}-${key}`;
        row.append(lab, stepper({ labelledby: `${nId} ${lab.id}`, value: v, min, max, fk: `r${i}${key}`, less: `One ${one} fewer in Room ${i + 1}`, more: `One ${one} more in Room ${i + 1}` }));
        return row;
      };
      who.append(st('Adults', 'a', r.adults, 1, maxA, 'adult'), st('Children', 'c', r.children, 0, maxC, 'child'));
      const ps = parts();
      let boxes;
      if (ps.length > 1) {
        boxes = el('div', 'qb-parts');
        const part = j => {
          const d = el('div', 'qb-part');
          d.append(el('p', 'qb-part__l', j ? `Part 2, split from ${nightDate(h, ps[j].at)}` : 'Part 1'), el('p', 'qb-part__d', stayRange(h, ps[j].at, ps[j].n)), roomBox(r, i, j === 1, nId, false));
          return d;
        };
        boxes.append(part(0), icon('i-arrow', 16), part(1));
      } else boxes = roomBox(r, i, false, nId, !draft.splitOpen);
      wrap.append(who, boxes);
      if (draft.list !== '') {
        const [li, p2] = parseList(draft.list);
        if (li === i) wrap.append(roomList(r, i, p2, nId));
      }
      return wrap;
    };
    const splitTail = () => {
      if (!draft.splitOpen) {
        const more = el('div', 'qb-edit__more');
        const sp = btn('qb-btn qb-btn--36');
        sp.append(icon('i-swap', 16), 'Split stay, same hotel');
        sp.dataset.splitOpen = '';
        sp.dataset.fk = 'split';
        more.append(sp);
        return more;
      }
      const sec = el('div', 'qb-split');
      const t = el('p', 'qb-edit__t', 'Split stay, same hotel');
      t.id = `qb-ed-${k}-split-t`;
      const hp = el('p', 'qb-edit__h', 'They change rooms on the night you pick and stay at the same hotel: no transfer needed.');
      hp.id = `${t.id}-h`;
      const row = el('div', 'qb-split__row');
      const lab = el('span', 'qb-split__l', 'Split from');
      lab.id = `${t.id}-l`;
      const nights = [];
      for (let at = 1; at < h.nights; at += 1) nights.push([String(at), nightDate(h, at)]);
      const chips = chipGroup(`qb-split-${k}`, `${t.id} ${lab.id}`, [['', 'No split'], ...nights], draft.split ? String(draft.split.at) : '', 'split-at-');
      chips.setAttribute('aria-describedby', hp.id);
      row.append(lab, chips);
      sec.append(t, hp, row);
      return sec;
    };
    const renderRooms = () => {
      const cr = el('div', 'qb-rcount');
      const txt = el('div');
      const t = el('h4', 'qb-edit__t', 'Rooms at this hotel');
      t.id = tId;
      t.tabIndex = -1;
      t.dataset.fk = 'title';
      const help = el('p', 'qb-edit__h', '+ adds a room and shares the guests out. − takes the last room away and moves its guests into the others.');
      help.id = `${tId}-h`;
      txt.append(t, help);
      const most = Math.max(...draft.rooms.map(r => r.adults));
      cr.append(txt, stepper({ labelledby: tId, value: draft.rooms.length, min: 1, max: most > 1 ? draft.rooms.length + 1 : draft.rooms.length, fk: 'rooms', less: 'One room fewer', more: 'One room more' }));
      body.replaceChildren(cr, ...draft.rooms.map(roomBlock), splitTail());
    };
    const renderMeal = () => {
      const t = el('h4', 'qb-edit__t', `Meal plan at ${h.name}`);
      t.id = tId;
      t.tabIndex = -1;
      t.dataset.fk = 'title';
      if (host) t.classList.add('vh');
      const box = el('div', 'qb-rbox qb-rbox--list');
      const hd = el('p', 'qb-rlist__h qb-rlist__h--q', `Price for ${h.rooms.length > 1 ? `all ${h.rooms.length} rooms` : '1 room'}, ${h.nights} nights`);
      hd.id = `${tId}-lh`;
      const now = pick(stayPrice(h));
      const rows = h.mealOrder.map(m => {
        const p = pick(stayPrice(h, h.rooms, m));
        return radioRow({ name: `qb-meal-${k}`, value: m, checked: draft.meal === m, title: h.meals[m].name, sub: h.meals[m].d, amt: fmt(p), diff: m === h.meal ? 'Now' : fmtDiff(p - now), now: m === h.meal, fk: `meal-${m}` });
      });
      box.append(hd, radioGroup(t.id, rows));
      body.replaceChildren(t, el('p', 'qb-edit__h', 'One meal plan for every room at this hotel.'), box);
    };
    const render = () => keepFocus(box, () => {
      if (isRooms) renderRooms();
      else renderMeal();
      const [text, ok] = isRooms ? roomsStatus() : mealStatus();
      F.status.textContent = text;
      setOff(F.ok, !ok);
    });
    const syncName = () => { if (isRooms) rename(draft.list !== '' ? 'rooms-list' : draft.entry); };
    const setList = key => {
      draft.list = key;
      syncName();
    };
    const openSplit = () => {
      if (h.order.length < 2) { toast(TODO['split-one']); return; }
      draft.splitOpen = true;
      draft.entry = 'split';
      syncName();
      render();
      const c = $(`input[name="qb-split-${k}"]:checked`, body);
      if (c) c.focus({ preventScroll: true });
      if (host) revealIn(host.el, $('.qb-split', body));
      else reveal($('.qb-split', body), { block: 'nearest' });
      say('Split stay, same hotel. Pick the night to split from.');
    };
    const step = (key, d) => {
      if (key === 'rooms') {
        if (d > 0) {
          const from = draft.rooms.reduce((m, r) => (r.adults > m.adults ? r : m), draft.rooms[0]);
          if (from.adults < 2) return;
          from.adults -= 1;
          const room = { type: draft.rooms[0].type, adults: 1, children: 0 };
          if (draft.split) room.type2 = draft.rooms[0].type2 || draft.rooms[0].type;
          draft.rooms.push(room);
        } else {
          const gone = draft.rooms.pop();
          if (draft.list !== '' && parseList(draft.list)[0] >= draft.rooms.length) setList('');
          let a = gone.adults;
          let c = gone.children;
          draft.rooms.forEach(r => {
            const cap = capRoom(h, r, draft.split);
            const ma = Math.min(a, cap[0] - r.adults);
            const mc = Math.min(c, cap[1] - r.children);
            r.adults += Math.max(0, ma);
            r.children += Math.max(0, mc);
            a -= Math.max(0, ma);
            c -= Math.max(0, mc);
          });
        }
        render();
        say(plural(draft.rooms.length, 'room', 'rooms'));
        return;
      }
      const i = Number(key.slice(1, -1));
      const r = draft.rooms[i];
      if (key.endsWith('a')) r.adults += d;
      else r.children += d;
      render();
      say(`Room ${i + 1}, ${guestsText(r.adults, r.children)}`);
    };
    body.addEventListener('click', e => {
      const b = e.target instanceof Element && e.target.closest('button');
      if (!b || isOff(b)) return;
      const g = b.closest('[data-stp]');
      if (g) { step(g.dataset.stp, Number(b.dataset.d)); return; }
      if (b.dataset.splitOpen != null) { openSplit(); return; }
      if (b.dataset.list != null) {
        const key = b.dataset.list;
        setList(draft.list === key ? '' : key);
        render();
        if (draft.list === key) {
          const [i, p2] = parseList(key);
          const name = `qb-room-${k}-${i}${p2 ? 'b' : ''}`;
          const picked = $(`input[name="${name}"]:checked`, body);
          say(`Room list open for Room ${i + 1}. ${$$(`input[name="${name}"]`, body).length} rooms.`);
          if (picked) picked.focus({ preventScroll: true });
          if (host) revealIn(host.el, $('.qb-rlist', body));
        }
        return;
      }
      if (b.dataset.closeList != null) {
        const key = b.dataset.closeList;
        setList('');
        render();
        const ch = $(`[data-fk="list${key}"]`, body);
        if (ch) ch.focus({ preventScroll: true });
        if (host && ch) revealIn(host.el, ch);
      }
    });
    body.addEventListener('change', e => {
      const inp = e.target instanceof Element && e.target.closest('input[type="radio"]');
      if (!inp) return;
      if (inp.name === `qb-split-${k}`) {
        if (inp.value) {
          draft.split = { at: Number(inp.value) };
          draft.rooms.forEach(r => { if (!r.type2) r.type2 = r.type; });
        } else {
          draft.split = null;
          draft.rooms.forEach(r => { delete r.type2; });
          if (draft.list.endsWith(':2')) setList('');
        }
      } else if (isRooms) {
        const r = draft.rooms[Number(inp.dataset.room)];
        if (inp.dataset.part === '2') r.type2 = inp.value;
        else r.type = inp.value;
      } else draft.meal = inp.value;
      render();
      say(F.status.textContent);
    });
    const saveRooms = () => {
      h.rooms = draft.rooms.map(r => (draft.split ? { type: r.type, type2: r.type2 || r.type, adults: r.adults, children: r.children } : { type: r.type, adults: r.adults, children: r.children }));
      h.split = draft.split ? { at: draft.split.at } : null;
      syncStay(k);
      closeEdit();
      renderStay(k);
      const T = renderMoney();
      markSaved();
      toast(`Rooms saved at ${h.name}. Customer pays ${fmt(T.cust)}.`);
    };
    const saveMeal = () => {
      h.meal = draft.meal;
      syncStay(k);
      closeEdit();
      renderStay(k);
      const T = renderMoney();
      markSaved();
      toast(`${mealName(h)} saved at ${h.name}. Customer pays ${fmt(T.cust)}.`);
    };
    const e = startEdit(kind, {
      card, box, host, foot: F.foot, opener: opts.opener, fallback: $('.qb-hotel__name', card), hotel: k,
      reopen: { hotelId: k },
      teardown: () => { body.remove(); F.foot.remove(); made.forEach(n => away(n, false)); if (host) host.close(); },
      refresh: render,
      openSplit: isRooms ? openSplit : null,
      esc: () => {
        if (draft.list === '') return false;
        const key = draft.list;
        setList('');
        render();
        const ch = $(`[data-fk="list${key}"]`, body);
        if (ch) ch.focus({ preventScroll: true });
        if (host && ch) revealIn(host.el, ch);
        return true;
      },
    });
    if (opts.list != null && isRooms && h.order.length > 1) draft.list = String(opts.list);
    if (host) host.open(opts.opener);
    render();
    if (!host) reveal(card, { instant: !!opts.first || !!opts.fromHash });
    const [li, lp2] = draft.list !== '' ? parseList(draft.list) : [-1, false];
    const first = (opts.split && $(`input[name="qb-split-${k}"]:checked`, body))
      || (li >= 0 && $(`input[name="qb-room-${k}-${li}${lp2 ? 'b' : ''}"]:checked`, body))
      || $(`#${tId}`, body);
    first.focus({ preventScroll: true });
    if (host && li >= 0) revealIn(host.el, $('.qb-rlist', body), { instant: true });
    else if (host && opts.split) revealIn(host.el, $('.qb-split', body), { instant: true });
    return e;
  };
  const legEdit = (opts = {}) => {
    const card = doc.getElementById('qb-leg-move');
    const host = editHost('Change transfer', 'Between hotels, Thu 10 Dec');
    const made = host ? [] : ['.qb-leg__what', '.qb-leg__end'].map(s => $(s, card)).filter(Boolean);
    made.forEach(n => away(n, true));
    let picked = MOVE.opt;
    const body = el('div', 'qb-edit qb-edit--leg');
    const t = el('h4', 'qb-edit__t', 'How do they get from Arena Beach Hotel to Coral Lagoon Resort & Spa?');
    t.id = 'qb-ed-leg-t';
    t.tabIndex = -1;
    const box = el('div', 'qb-rbox qb-rbox--list');
    body.append(t, el('p', 'qb-edit__h', `For ${tripGuests()}. Pick one.`), box);
    const lead = el('div', 'qb-efoot__lead');
    const ask = btn('qb-btn');
    ask.append(icon('i-message', 16), 'Not listed? Ask Aadha');
    const rm = btn('qb-tlink qb-tlink--late', 'Remove this boat');
    rm.dataset.todo = 'remove-leg';
    lead.append(ask, rm);
    const F = editFoot({ label: 'The boat between the hotels: use or cancel', lead, save: 'Use this', onSave: () => use() });
    const hbox = host ? host.el : card;
    hbox.append(body, F.foot);
    const render = () => keepFocus(hbox, () => {
      const cur = MOVE.opts[MOVE.opt];
      const rows = Object.keys(MOVE.opts).map(id => {
        const o = MOVE.opts[id];
        const isNow = id === MOVE.opt;
        return radioRow({ name: 'qb-move', value: id, checked: picked === id, title: `${o.t}${o.nw ? ` ${o.nw}` : ''}`, sub: MOVE.then, amt: fmt(pick(o)), diff: isNow ? 'On your quote' : fmtDiff(pick(o) - pick(cur)), now: isNow, fk: `move-${id}` });
      });
      box.replaceChildren(radioGroup(t.id, rows));
      setOff(F.ok, picked === MOVE.opt);
    });
    box.addEventListener('change', e => {
      if (!e.target.matches('input[type="radio"]')) return;
      picked = e.target.value;
      render();
      const o = MOVE.opts[picked];
      say(picked === MOVE.opt ? 'On your quote' : `${o.mode}, ${fmtDiff(pick(o) - pick(MOVE.opts[MOVE.opt]))}`);
    });
    ask.addEventListener('click', () => {
      Edit.closing = true;
      try { go('ask', { kind: 'boat', leg: 'move', opener: $('.qb-leg__end .qb-btn', card) }); } finally { Edit.closing = false; }
    });
    const use = () => {
      MOVE.opt = picked;
      const o = MOVE.opts[picked];
      MONEY['t-move'] = { a: o.a, c: o.c };
      closeEdit();
      renderMove();
      const T = renderMoney();
      markSaved();
      toast(`The move between hotels is now by ${o.mode}. Customer pays ${fmt(T.cust)}.`);
    };
    const e = startEdit('leg', {
      card, box: hbox, host, foot: F.foot, opener: opts.opener, fallback: $('.qb-leg__route', card), reopen: { leg: 'move' },
      teardown: () => { body.remove(); F.foot.remove(); made.forEach(n => away(n, false)); if (host) host.close(); },
      refresh: render,
    });
    if (host) host.open(opts.opener);
    render();
    if (!host) reveal(card, { instant: !!opts.first || !!opts.fromHash });
    t.focus({ preventScroll: true });
    return e;
  };
  const KINDS = [['activity', 'An activity'], ['boat', 'A boat or car'], ['room', 'A room or hotel'], ['other', 'Something else']];
  const KIND_WORD = Object.fromEntries(KINDS);
  const ASKED = [];
  const askedRows = () => {
    const ul = el('ul', 'qb-asked__list');
    ASKED.forEach(rq => {
      const li = el('li', 'qb-asked__row');
      const top = el('div', 'qb-asked__top');
      if (rq.kind) top.append(el('span', 'qb-tag', KIND_WORD[rq.kind]));
      top.append(el('p', 'qb-asked__text', rq.text));
      li.append(top, el('p', 'qb-asked__d', `${rq.where ? `${rq.where}. ` : ''}Sent just now.`));
      ul.append(li);
    });
    return ul;
  };
  const renderAsked = () => {
    let sec = $('[data-asked]');
    if (!ASKED.length) { if (sec) sec.remove(); return; }
    if (!sec) {
      sec = el('section', 'qb-asked');
      sec.dataset.asked = '';
      sec.setAttribute('aria-labelledby', 'qb-asked-t');
      $('[data-more-row="ask"]').after(sec);
    }
    const t = el('h3', 'qb-asked__t', 'Asked Aadha');
    t.id = 'qb-asked-t';
    sec.replaceChildren(t, el('p', 'qb-asked__h', 'Requests for anything the steps above do not have.'), askedRows());
  };
  const askWhere = (opts = {}) => {
    if (opts.hotelId && has(STAY, opts.hotelId)) return `At ${STAY[opts.hotelId].name}, ${STAY[opts.hotelId].when}`;
    if (opts.leg === 'move') return 'For the move between hotels, Thu 10 Dec';
    return '';
  };
  const blockEdit = (kind, opts = {}) => {
    const row = kind === 'adding' ? $('.qb-addrow') : $(`[data-more-row="${kind}"]`);
    const host = editHost({ choice: 'Add a choice', ask: 'Ask Aadha', adding: 'Add another hotel' }[kind]);
    if (!host) away(row, true);
    const asked = kind === 'ask' && !host ? $('[data-asked]') : null;
    if (asked) asked.hidden = true;
    const blk = el('section', 'qb-blk');
    const tId = `qb-blk-${kind}-t`;
    blk.setAttribute('aria-labelledby', tId);
    const t = el('h3', 'qb-blk__t', { choice: 'Add a choice', ask: 'Asked Aadha', adding: 'Add another hotel' }[kind]);
    t.id = tId;
    t.tabIndex = -1;
    let foot;
    if (kind === 'choice') {
      const copy = btn('qb-btn qb-btn--ink', 'Copy this choice');
      copy.dataset.todo = 'copy-choice';
      const empty = btn('qb-btn', 'Start empty');
      empty.dataset.todo = 'empty-choice';
      foot = footBar('Add a choice: pick how to start, or cancel', el('p', 'qb-efoot__st', 'Pick how to start the choice.'), empty, copy);
      blk.append(t, el('p', 'qb-blk__p', 'Each choice is its own trip: its own dates, hotels and price. Copy this choice and change what is different, or start empty with these dates.'), foot);
    } else if (kind === 'ask') {
      const where = askWhere(opts);
      const eb = el('p', 'qb-eyebrow', 'Ask Aadha');
      const q = el('p', 'qb-blk__q', 'What do you need?');
      q.id = 'qb-ask-q';
      const hp = el('p', 'qb-blk__h', 'Aadha finds it, prices it and sends it back to this quotation. Nothing is added until you approve the price.');
      hp.id = 'qb-ask-h';
      const chips = chipGroup('qb-ask-kind', q.id, KINDS, opts.kind || null);
      chips.setAttribute('aria-describedby', hp.id);
      const tl = el('label', 'vh', 'Tell Aadha what you need for this trip');
      tl.htmlFor = 'qb-ask-ta';
      const ta = el('textarea', 'qb-ta');
      ta.id = 'qb-ask-ta';
      ta.placeholder = 'Tell Aadha what you need for this trip';
      ta.setAttribute('aria-describedby', where ? 'qb-ask-where qb-ask-note' : 'qb-ask-note');
      const note = el('p', 'qb-efoot__note', 'The answer comes back here and in Messages. Anything that needs you is emailed too.');
      note.id = 'qb-ask-note';
      const send = btn('qb-btn qb-btn--ink');
      send.append(icon('i-send', 16), 'Send to Aadha');
      setOff(send, true);
      ta.addEventListener('input', () => setOff(send, !ta.value.trim()));
      send.addEventListener('click', () => {
        if (isOff(send)) { say('Tell Aadha what you need first'); ta.focus(); return; }
        const picked = $('input[name="qb-ask-kind"]:checked', blk);
        ASKED.push({ kind: picked ? picked.value : '', text: ta.value.trim(), where });
        closeEdit();
        renderAsked();
        toast('Sent to Aadha. The answer comes back here and in Messages.');
      });
      foot = footBar('The request to Aadha: send or cancel', note, send);
      const lead = el('p', 'qb-blk__p', 'Requests for anything the steps above do not have.');
      if (host) {
        eb.classList.add('vh');
        if (!ASKED.length) lead.classList.add('vh');
      }
      blk.append(t, lead);
      if (ASKED.length) blk.append(askedRows());
      blk.append(eb, q);
      if (where) {
        const w = el('p', 'qb-where');
        w.id = 'qb-ask-where';
        w.append(icon('i-pin', 16), where);
        blk.append(w);
      }
      blk.append(hp, chips, tl, ta, foot);
    } else {
      const h = STAY.coral;
      const q = el('p', 'qb-blk__q', 'Which day do they move to the new hotel?');
      q.id = 'qb-addh-q';
      const days = [];
      for (let n = 1; n < h.nights; n += 1) days.push([String(n), `${nightDate(h, n)} after ${plural(n, 'night', 'nights')}`]);
      const chips = chipGroup('qb-addh-day', q.id, days, null, 'addh-');
      const prev = el('div', 'qb-addh__prev');
      prev.hidden = true;
      const note = el('p', 'qb-efoot__note', 'Nothing changes on the quotation until you add the new hotel. The boat between the hotels is added for you.');
      const find = el('a', 'qb-btn qb-btn--ink', 'Find a hotel');
      find.href = 'stays.html#adding';
      setOff(find, true);
      find.addEventListener('click', e => {
        if (!isOff(find)) return;
        e.preventDefault();
        say('Pick the day they move first');
        const c = $('input[name="qb-addh-day"]', blk);
        if (c) c.focus();
      });
      chips.addEventListener('change', () => {
        const n = Number(($('input[name="qb-addh-day"]:checked', blk) || {}).value || 0);
        if (!n) return;
        const box = (eye, name, when, next, cls) => {
          const d = el('div', `qb-addh__box${cls ? ` ${cls}` : ''}`);
          d.append(el('p', 'qb-eyebrow', eye), el('p', 'qb-addh__n', name), el('p', 'qb-addh__d', when));
          if (next) d.append(el('p', 'qb-addh__next', next));
          return d;
        };
        const to = `${nightDate(h, n)} to Thu 17 Dec`;
        prev.replaceChildren(
          box(`Hotel ${h.no}`, h.name, `${nightDate(h, 0)} to ${nightDate(h, n)} Dec, ${plural(n, 'night', 'nights')}`),
          icon('i-arrow', 16),
          box(`Hotel ${h.no + 1}`, 'New hotel', `${to}, ${plural(h.nights - n, 'night', 'nights')}`, 'You pick it next', 'qb-addh__box--new'),
        );
        prev.hidden = false;
        find.textContent = `Find a hotel for ${to}`;
        setOff(find, false);
        if (foot.getBoundingClientRect().bottom > innerHeight) foot.scrollIntoView({ behavior: smooth(), block: 'nearest' });
        say(`${h.name} until ${nightDate(h, n)}, then the new hotel from ${to}`);
      });
      foot = footBar('Adding a hotel: find one, or cancel', note, find);
      blk.append(t, q, chips, prev, foot);
    }
    if (host) {
      if (kind !== 'ask' || !ASKED.length) t.classList.add('vh');
      host.el.append(blk, foot);
    } else row.after(blk);
    const e = startEdit(kind, {
      card: blk, box: host ? host.el : blk, host, foot, opener: opts.opener, fallback: kind === 'adding' ? row : $('button', row),
      reopen: { kind: opts.kind, hotelId: opts.hotelId, leg: opts.leg },
      teardown: () => { blk.remove(); away(row, false); if (asked && asked.isConnected) asked.hidden = false; if (host) host.close(); },
    });
    if (host) host.open(opts.opener);
    else reveal(blk, { instant: !!opts.first || !!opts.fromHash, block: 'nearest' });
    t.focus({ preventScroll: true });
    if (kind === 'ask' && opts.kind) say(`Ask Aadha: ${KIND_WORD[opts.kind]}`);
    return e;
  };
  doc.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || e.defaultPrevented || !Edit.cur || Q.overlay) return;
    if (e.target instanceof HTMLSelectElement) return;
    if (!delAsk.hidden && delAsk.contains(e.target)) return;
    e.preventDefault();
    if (Edit.cur.esc && Edit.cur.esc()) return;
    closeEdit();
  }, true);
  const dayView = $('[data-view="day"]');
  const dayLinks = $$('[data-day-link]');
  const dayNo = a => DAY_DATES.indexOf(a.day) + 1;
  const hotelOfNight = n => (n <= STAY.arena.last ? STAY.arena : STAY.coral);
  const dayEvents = n => {
    const ev = [];
    const o = MOVE.opts[MOVE.opt];
    const lc = t => t.charAt(0).toLowerCase() + t.slice(1);
    if (n === 1) {
      ev.push({ ic: 'i-plane', t: 'Arrival by shared speedboat', d: ['Velana International Airport (MLE) → Arena Beach Hotel', ['By Arena Beach Hotel', 'boats at 09:00', '13:00 and 17:00', 'about 35 min', ...guestParts()]], go: 'qb-leg-arr' });
      ev.push({ ic: 'i-bed', t: 'Check in at Arena Beach Hotel', d: [[roomsWord(STAY.arena), mealName(STAY.arena)]], go: 'qb-hotel-arena' });
    }
    if (n === 9) {
      ev.push({ ic: 'i-bed', t: 'Check out of Arena Beach Hotel', d: ['By 12:00'], go: 'qb-hotel-arena' });
      ev.push({ ic: 'i-bed', t: 'Check in at Coral Lagoon Resort & Spa', d: [[roomsWord(STAY.coral), mealName(STAY.coral)]], go: 'qb-hotel-coral' });
      ev.push({ ic: 'i-swap', t: `Between hotels, leg 1 by ${o.mode}`, d: ['Arena Beach Hotel → Velana International Airport (MLE)', ['By Arena Beach Hotel', ...lc(o.times).split(', '), ...guestParts()]], go: 'qb-leg-move' });
      ev.push({ ic: 'i-swap', t: 'Between hotels, leg 2 by seaplane', d: ['Velana International Airport (MLE) → Coral Lagoon Resort & Spa', ['Arranged by the resort', 'about 40 min', ...guestParts()]], go: 'qb-leg-move' });
    }
    HOTELS.forEach(k => {
      const h = STAY[k];
      if (!h.split || n !== h.first + h.split.at) return;
      const a = [...new Set(h.rooms.map(r => h.types[r.type].short))].join(' and ');
      const b = [...new Set(h.rooms.map(r => h.types[r.type2 || r.type].short))].join(' and ');
      ev.push({ ic: 'i-swap', t: `Room change at ${h.name}`, d: [[a === b ? a : `${a} to ${b}`, mealName(h), 'not a check-out']], go: `qb-hotel-${k}` });
    });
    if (n === 16) {
      ev.push({ ic: 'i-bed', t: 'Check out of Coral Lagoon Resort & Spa', d: ['By 12:00'], go: 'qb-hotel-coral' });
      ev.push({ ic: 'i-plane', t: 'Departure by seaplane', d: ['Coral Lagoon Resort & Spa → Velana International Airport (MLE)', ['Arranged by the resort', 'about 40 min', ...guestParts()]], fixed: true });
    }
    Object.keys(ACTS).filter(id => ACTS[id].added && dayNo(ACTS[id]) === n)
      .sort((x, y) => ACTS[x].time.localeCompare(ACTS[y].time))
      .forEach(id => {
        const a = ACTS[id];
        const covers = actCount(a);
        ev.push({ ic: 'i-sun', time: a.time, t: a.name, d: [[HOTEL_NAME[a.hotel], a.dur, ...actWhoParts(a)].filter(Boolean)], act: id, warn: a.min && covers < a.min ? `Needs at least ${a.min} passengers. This line covers ${covers}.` : '' });
      });
    return ev;
  };
  const evLine = e => {
    const row = el('div', 'qb-ev');
    if (e.time) row.append(el('p', 'qb-ev__time', e.time));
    const ic = el('span', 'qb-ev__ic');
    ic.append(icon(e.ic, 16));
    const tx = el('div', 'qb-ev__txt');
    tx.append(el('p', 'qb-ev__t', e.t), ...e.d.map(d => {
      if (!Array.isArray(d)) return el('p', 'qb-ev__d', d);
      const p = el('p', 'qb-ev__d');
      p.append(...nwLine(d));
      return p;
    }));
    if (e.warn) {
      const w = el('p', 'qb-warn');
      w.append(icon('i-alert', 16), el('span', null, e.warn));
      tx.append(w);
    }
    const end = el('div', 'qb-ev__end');
    if (e.fixed) {
      const f = el('p', 'qb-ev__fixed');
      f.append(icon('i-lock', 16), 'Fixed');
      end.append(f);
    } else {
      const b = btn('qb-tlink', 'Change');
      if (e.act) b.dataset.dayAct = e.act;
      else b.dataset.dayGo = e.go;
      b.append(vh(`: ${e.t}`));
      end.append(b);
    }
    row.append(ic, tx, end);
    return row;
  };
  const nightLine = text => {
    const p = el('p', 'qb-night');
    p.append(icon('i-moon', 16), el('span', null, text));
    return p;
  };
  const dayWhen = (no, date) => {
    const w = el('div', 'qb-dayrow__when');
    const d = el('p', 'qb-dayrow__date');
    if (Array.isArray(date)) d.append(el('span', null, date[0]), el('span', null, `to ${date[1]} Dec`));
    else d.textContent = `${date} Dec`;
    w.append(el('p', 'qb-dayrow__no', no), d);
    return w;
  };
  const dayRow = n => {
    const li = el('li', 'qb-dayrow');
    const evs = el('div', 'qb-evs');
    evs.append(...dayEvents(n).map(evLine));
    if (n <= STAY.coral.last) evs.append(nightLine(`Night ${n} at ${hotelOfNight(n).name}`));
    li.append(dayWhen(`Day ${n}`, DAY_DATES[n - 1]), evs);
    return li;
  };
  const freeRow = (a, b) => {
    const li = el('li', 'qb-dayrow');
    const one = a === b;
    const h = hotelOfNight(a);
    const evs = el('div', 'qb-evs');
    const row = el('div', 'qb-ev qb-ev--free');
    const slot = el('span', 'qb-ev__ic qb-ev__ic--free');
    slot.setAttribute('aria-hidden', 'true');
    const tx = el('div', 'qb-ev__txt');
    tx.append(el('p', 'qb-free', one ? 'Free day' : `${b - a + 1} free days`));
    const end = el('div', 'qb-ev__end');
    const add = btn('qb-btn qb-btn--36');
    add.dataset.dayActs = h.key;
    add.append(icon('i-plus', 16), 'Add an activity', vh(` at ${h.name}, ${one ? DAY_DATES[a - 1] : `${DAY_DATES[a - 1]} to ${DAY_DATES[b - 1]}`} Dec`));
    end.append(add);
    row.append(slot, tx, end);
    evs.append(row, nightLine(one ? `Night ${a} at ${h.name}` : `Nights ${a}-${b} at ${h.name}`));
    li.append(dayWhen(one ? `Day ${a}` : `Days ${a}-${b}`, one ? DAY_DATES[a - 1] : [DAY_DATES[a - 1], DAY_DATES[b - 1]]), evs);
    return li;
  };
  const dayGroup = h => {
    const sec = el('section', 'qb-dgrp');
    sec.id = `qb-day-${h.key}`;
    const nId = `qb-day-${h.key}-t`;
    sec.setAttribute('aria-labelledby', nId);
    const band = el('div', 'qb-band');
    const ph = el('span', 'qb-band__img');
    const img = el('img');
    img.src = h.img;
    img.alt = '';
    img.width = 56;
    img.height = 42;
    img.decoding = 'async';
    ph.append(img);
    const tx = el('div');
    const nm = el('h3', 'qb-band__name', h.name);
    nm.id = nId;
    nm.tabIndex = -1;
    tx.append(nm, el('p', 'qb-band__d', `Nights ${h.first}-${h.last}, ${h.when}`), el('p', 'qb-band__d', `${roomsWord(h)}, ${mealName(h)}`));
    band.append(ph, tx);
    const ol = el('ol', 'qb-days');
    const last = h.key === 'coral' ? DAY_DATES.length : h.last;
    let run = 0;
    for (let n = h.first; n <= last + 1; n += 1) {
      const free = n <= last && !dayEvents(n).length;
      if (free) { if (!run) run = n; continue; }
      if (run) { ol.append(freeRow(run, n - 1)); run = 0; }
      if (n <= last) ol.append(dayRow(n));
    }
    sec.append(band, ol);
    return sec;
  };
  const renderDay = () => {
    const head = el('div', 'qb-dhead');
    const t = el('h2', 'qb-dhead__t', 'The trip day by day');
    t.id = 'qb-day-t';
    t.tabIndex = -1;
    head.append(t, el('p', 'qb-dhead__p', 'Everything on the quotation in time order, under the hotel they sleep at. To change something, press Change: it takes you to it in Build.'));
    const more = el('div', 'qb-more qb-dmore');
    const row = el('div', 'qb-more__row');
    const ask = btn('qb-btn');
    ask.dataset.go = 'ask';
    ask.append(icon('i-message', 16), 'Ask Aadha to help');
    row.append(el('p', null, 'Stuck or something not listed?'), ask);
    more.append(row);
    dayView.replaceChildren(head, ...HOTELS.map(k => dayGroup(STAY[k])), more);
  };
  let dayIO = null;
  let dayHold = 0;
  const setDayLink = k => dayLinks.forEach(a => {
    if (a.dataset.dayLink === k) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
  const watchDays = () => {
    if (dayIO) dayIO.disconnect();
    const seen = new Set();
    const groups = $$('.qb-dgrp', dayView);
    dayIO = new IntersectionObserver(entries => {
      entries.forEach(en => (en.isIntersecting ? seen.add(en.target) : seen.delete(en.target)));
      if (performance.now() < dayHold) return;
      const first = groups.find(g => seen.has(g));
      if (first) setDayLink(first.id.replace('qb-day-', ''));
    }, { rootMargin: '-137px 0px -50% 0px' });
    groups.forEach(g => dayIO.observe(g));
    setDayLink('arena');
  };
  dayLinks.forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    const g = doc.getElementById(`qb-day-${a.dataset.dayLink}`);
    if (!g) return;
    setDayLink(a.dataset.dayLink);
    dayHold = performance.now() + 900;
    scrollToEl(g);
  }));
  const toBuild = (target, focusEl) => {
    if (!target) return;
    go('');
    const step = target.closest('[data-step]');
    if (step) holdSpy(step.dataset.step);
    target.scrollIntoView({ behavior: smooth(), block: 'start' });
    const f = focusEl || (target.matches('[tabindex="-1"]') ? target : $('[tabindex="-1"]', target));
    if (f) f.focus({ preventScroll: true });
  };
  const toActivity = id => {
    const line = $(`[data-aline="${id}"]`);
    toBuild(line || doc.getElementById(`qb-acts-${ACTS[id].hotel}`), line && $('.qb-btn', line));
  };
  dayView.addEventListener('click', e => {
    const b = e.target instanceof Element && e.target.closest('button');
    if (!b) return;
    if (b.dataset.dayGo) toBuild(doc.getElementById(b.dataset.dayGo));
    else if (b.dataset.dayAct) toActivity(b.dataset.dayAct);
    else if (b.dataset.dayActs) toBuild(doc.getElementById(`qb-acts-${b.dataset.dayActs}`));
  });
  const drawer = $('[data-drawer]');
  const dscrim = $('[data-dscrim]');
  const dBody = $('[data-drawer-body]');
  const dTitle = $('#qb-drawer-t');
  dBody.tabIndex = 0;
  dBody.setAttribute('role', 'region');
  dBody.setAttribute('aria-label', 'The breakdown, section by section');
  const bdTable = (caption, cls = 'qb-tbl') => {
    const t = el('table', cls);
    const tb = el('tbody');
    t.append(el('caption', 'vh', caption), tb);
    return { t, tb };
  };
  const bdRow = (tb, label, desc, amt, o = {}) => {
    const r = el('tr', o.total ? 'is-total' : null);
    const th = el('th');
    th.scope = 'row';
    th.append(label);
    if (o.tag) th.append(el('span', 'qb-tag', o.tag));
    if (o.sub) th.append(el('span', 'qb-tbl__sub', o.sub));
    const td = el('td', o.rate ? 'qb-tbl__rate' : null);
    if (Array.isArray(desc)) td.append(...desc);
    else td.textContent = desc;
    r.append(th, td, el('td', o.inc ? 'qb-tbl__inc' : 'qb-tbl__amt', amt));
    tb.append(r);
  };
  const bdSection = (id, title, sub) => {
    const s = el('section', 'qb-bd');
    const t = el('h3', 'qb-bd__t', title);
    t.id = `qb-bd-${id}-t`;
    s.setAttribute('aria-labelledby', t.id);
    s.append(t, el('p', 'qb-bd__d', sub));
    return s;
  };
  const bdHotel = (h, staff) => {
    const s = bdSection(h.key, h.name, `${h.when}, ${h.nights} nights`);
    const P = stayPrice(h);
    const { t, tb } = bdTable(`What is in the price at ${h.name}`);
    bdRow(tb, roomsWord(h), `${h.nights} nights, ${mealName(h)}${h.split ? `, split from ${nightDate(h, h.split.at)}` : ''}`, fmt(staff ? P.rc : P.ra));
    bdRow(tb, 'Green Tax', `$${h.taxPP} per person per night, age 2 and over`, fmt(P.tax), { tag: 'Compulsory' });
    if (h.offer) bdRow(tb, h.offer, 'Already in the price', 'Included', { tag: 'Offer', inc: true });
    if (TRIP.occasion === 'Honeymoon') bdRow(tb, 'Honeymoon benefits', h.perk, 'Included', { tag: 'Free', inc: true });
    h.extras.forEach(([l, d]) => bdRow(tb, l, nwLine(d.split(', ')), 'Included', { tag: 'Free', inc: true }));
    bdRow(tb, staff ? 'Customer price' : 'You pay Aadha', '', fmt(staff ? P.c : P.a), { total: true });
    s.append(t);
    if (staff) return s;
    const id = `qb-how-${h.key}`;
    const b = btn('qb-tlink qb-how');
    b.dataset.toggle = '';
    b.dataset.fk = id;
    b.setAttribute('aria-expanded', 'false');
    b.setAttribute('aria-controls', id);
    b.append('How this price was worked out', vh(` at ${h.name}`), icon('i-down', 16));
    const box = el('div');
    box.id = id;
    box.hidden = true;
    const w = bdTable(`How the price at ${h.name} was worked out`, 'qb-tbl qb-tbl--how');
    const meal = h.meals[h.meal];
    const adults = partyOf(h.rooms).a;
    const parts = partsOf(h);
    parts.forEach(pt => {
      const run = el('tr');
      const rth = el('th', 'qb-how__run', nightRun(h, pt.at, pt.n));
      rth.colSpan = 3;
      rth.scope = 'colgroup';
      run.append(rth);
      w.tb.append(run);
      h.rooms.forEach((r, i) => {
        const ty = h.types[pt.types[i]];
        bdRow(w.tb, `${h.rooms.length > 1 ? `Room ${i + 1}, ` : ''}${ty.short}, ${meal.inRate ? meal.name : 'base rate'}, High season`, `$${ty.rate} × ${pt.n}`, fmt(ty.rate * pt.n), { rate: true });
      });
      if (meal.pp) bdRow(w.tb, `Adult ${meal.code} supplement × ${adults}`, `$${meal.pp * adults} × ${pt.n}`, fmt(meal.pp * adults * pt.n), { rate: true });
    });
    if (h.free) bdRow(w.tb, h.offer, '', fmt(-parts.slice(-1)[0].types.reduce((x, ty) => x + h.types[ty].rate * h.free, 0)), { rate: true });
    bdRow(w.tb, 'Green Tax', '', fmt(P.tax), { rate: true });
    bdRow(w.tb, 'You pay Aadha', '', fmt(P.a), { rate: true, total: true });
    box.append(w.t);
    s.append(b, box);
    return s;
  };
  const bdTransfers = staff => {
    const s = bdSection('transfers', 'Transfers', '3 transfers');
    const o = MOVE.opts[MOVE.opt];
    const { t, tb } = bdTable('Transfers');
    bdRow(tb, 'Arrival', ['Airport → Arena Beach Hotel, ', el('span', 'qb-nw', 'shared speedboat'), ' arranged by the hotel'], fmt(pick(MONEY['t-arr'])), { sub: 'Wed 2 Dec' });
    bdRow(tb, 'Between hotels', `${o.t}${o.nw ? ` ${o.nw}` : ''}, ${MOVE.then}`, fmt(pick(MONEY['t-move'])), { sub: 'Thu 10 Dec' });
    bdRow(tb, 'Departure', 'Coral Lagoon Resort & Spa → Airport, seaplane arranged by the resort', fmt(pick(MONEY['t-dep'])), { sub: 'Thu 17 Dec' });
    bdRow(tb, staff ? 'Customer price' : 'You pay Aadha', '', fmt(pick(totals().transfers)), { total: true });
    s.append(t);
    return s;
  };
  const bdThings = staff => {
    const ids = addedIds();
    const s = bdSection('acts', 'Things to do', plural(ids.length, 'activity', 'activities'));
    const { t, tb } = bdTable('Things to do');
    if (!ids.length) bdRow(tb, 'Nothing added yet', '', '', { inc: true });
    ids.forEach(id => {
      const a = ACTS[id];
      bdRow(tb, a.name, nwLine(alineParts(a)), fmt(pick(a)));
    });
    bdRow(tb, staff ? 'Customer price' : 'You pay Aadha', '', fmt(pick(totals().things)), { total: true });
    s.append(t);
    return s;
  };
  const bdTotals = staff => {
    const T = totals();
    const box = el('div', 'qb-totals');
    const line = (l, v, big) => {
      const d = el('div', big ? 'is-big' : null);
      d.append(el('span', null, l), el('b', null, fmt(v)));
      return d;
    };
    if (!staff) box.append(line('You pay Aadha', T.aadha), line('Your margin', T.margin));
    box.append(line('Customer pays', T.cust, true));
    return box;
  };
  const renderBreakdown = () => {
    const staff = Q.role === 'staff';
    const open = $$('.qb-how[aria-expanded="true"]', dBody).map(b => b.getAttribute('aria-controls'));
    keepFocus(drawer, () => {
      dBody.replaceChildren(...HOTELS.map(k => bdHotel(STAY[k], staff)), bdTransfers(staff), bdThings(staff), bdTotals(staff));
      open.forEach(id => {
        const b = $(`.qb-how[aria-controls="${id}"]`, dBody);
        if (b) { b.setAttribute('aria-expanded', 'true'); doc.getElementById(id).hidden = false; }
      });
    });
  };
  const trapIn = (e, box, start) => {
    const f = $$('a[href], button, input, select, textarea, [tabindex]', box)
      .filter(x => x.tabIndex >= 0 && !x.disabled && x.getClientRects().length && getComputedStyle(x).visibility !== 'hidden');
    if (!f.length) return;
    const first = f[0];
    const last = f[f.length - 1];
    const a = doc.activeElement;
    if (!box.contains(a) || (e.shiftKey && (a === first || a === start)) || (!e.shiftKey && a === last)) {
      e.preventDefault();
      (e.shiftKey ? last : first).focus();
    }
  };
  doc.addEventListener('keydown', e => {
    if (Q.overlay !== 'breakdown') return;
    if (e.key === 'Escape') { e.preventDefault(); endOverlay(); return; }
    if (e.key === 'Tab') trapIn(e, drawer, dTitle);
  }, true);
  $('[data-drawer-close]').addEventListener('click', () => endOverlay());
  const dHead = $('.qb-drawer__head');
  dBody.addEventListener('scroll', () => dHead.classList.toggle('is-stuck', dBody.scrollTop > 0), { passive: true });
  dscrim.addEventListener('click', () => endOverlay());
  const rv = $('[data-rv]');
  const RV_FLOW = matchMedia('(max-width: 1120px)');
  const rvHome = rv.nextElementSibling;
  const placeRv = () => {
    if (RV_FLOW.matches) {
      const bar = $('.qb-pbar', sheet);
      if (bar) bar.before(rv);
      else if (rv.parentElement !== sheet || rv.nextElementSibling) sheet.append(rv);
    } else if (rv.parentElement !== doc.body) {
      if (rvHome && rvHome.isConnected) rvHome.before(rv); else doc.body.append(rv);
    }
  };
  placeRv();
  RV_FLOW.addEventListener('change', placeRv);
  const syncRv = () => $$('[data-role]', rv).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.role === Q.role)));
  rv.addEventListener('click', e => {
    const b = e.target instanceof Element && e.target.closest('[data-role]');
    if (!b || b.dataset.role === Q.role) return;
    setRole(b.dataset.role);
    syncRv();
    if (Q.role === 'staff' && Q.state === '') rename('staff');
    else if (Q.role === 'owner' && Q.state === 'staff') rename('');
    say(Q.role === 'staff' ? 'Viewing as staff: customer prices only, no margin' : 'Viewing as owner');
  });
  Q.onMoney.push(() => {
    $$('[data-rm]').forEach(n => {
      const [k, i, j] = n.dataset.rm.split(':');
      const h = STAY[k];
      const parts = partsOf(h);
      if (h.rooms[i] && parts[j]) n.textContent = fmt(pickPart(partPrice(h, h.rooms[i], parts, Number(j), Number(i))));
    });
    if (Edit.cur && Edit.cur.refresh) Edit.cur.refresh();
    if (Q.overlay === 'breakdown') renderBreakdown();
  });
  const checkView = $('[data-view="check"]');
  const backBtn = $('[data-back]');
  const seg = $('[data-seg]');
  const sendIc = $('[data-send-ic]');
  const sendT = $('[data-send-t]');
  const statusChip = $('.qb-head .qb-status');
  let downloaded = false;
  const setSendBack = on => {
    sendBtn.classList.toggle('is-back', on);
    sendIc.setAttribute('href', `${SPRITE}#${on ? 'i-left' : 'i-send'}`);
    sendT.textContent = on ? 'Back to build' : 'Check and send';
    sendBtn.dataset.go = on ? '' : 'check';
  };
  const checkRows = () => {
    const rows = [];
    rows.push(TRIP.name
      ? { st: 'done', t: 'Customer name', d: TRIP.name }
      : { st: 'block', t: 'Customer name', d: 'Not set. The name shows on everything the customer sees.', act: 'name', why: 'Add the customer name first.' });
    rows.push({ st: 'done', t: 'Dates and guests', d: `${TRIP.dates}, ${TRIP.nights} nights, ${tripGuests()}, ${plural(TRIP.rooms, 'room', 'rooms')}` });
    const short = HOTELS.map(k => STAY[k]).filter(h => shortOf(h) > 0);
    if (!short.length) rows.push({ st: 'done', t: 'Rooms', d: 'Every guest has a room in both hotels' });
    else {
      const n = shortOf(short[0]);
      const d = short.every(h => shortOf(h) === n)
        ? `${plural(n, 'guest has', 'guests have')} no room at ${short.map(h => h.name).join(' and ')}`
        : short.map(h => `${h.name}: ${tripParty() - shortOf(h)} of ${plural(tripParty(), 'guest', 'guests')} placed`).join('. ');
      rows.push({ st: 'block', t: 'Rooms', d, act: 'rooms', hotel: short[0].key, why: 'Place every guest in a room first.' });
    }
    rows.push({ st: 'done', t: 'Transfers', d: 'Arrival, move between hotels and departure are covered' });
    rows.push(TRIP.nationality
      ? { st: 'done', t: 'Guest nationality', d: `${TRIP.nationality}. It sets the price.`, act: 'nat' }
      : { st: 'block', t: 'Guest nationality', d: 'Not set. It sets the price.', act: 'nat', why: 'Set the guest nationality first.' });
    addedIds().forEach(id => {
      const a = ACTS[id];
      const covers = actCount(a);
      const of = covers < tripParty() ? actWho(a, { short: true }) : covers;
      if (a.min && covers < a.min) rows.push({ st: 'warn', t: a.name, d: `Needs at least ${a.min} passengers. This line covers ${of}.`, act: 'act', id });
    });
    return rows;
  };
  const natSelect = () => {
    const wrap = el('span', 'qb-select qb-select--ck');
    const s = nat.cloneNode(true);
    ['id', 'data-nat', 'aria-describedby', 'required'].forEach(a => s.removeAttribute(a));
    s.options[0].textContent = 'Pick a country';
    s.value = TRIP.nationality || '';
    s.setAttribute('aria-label', 'Guest nationality');
    s.dataset.ckNat = '';
    s.dataset.fk = 'ck-nat';
    s.classList.toggle('is-empty', !s.value);
    wrap.append(s, icon('i-down', 16));
    return wrap;
  };
  const ckRow = r => {
    const li = el('li', `qb-ckrow is-${r.st}`);
    const ic = el('span', 'qb-ckrow__ic');
    ic.append(icon(r.st === 'done' ? 'i-check' : 'i-alert', 16));
    const tx = el('div', 'qb-ckrow__txt');
    const t = el('p', 'qb-ckrow__t');
    t.append(vh(r.st === 'done' ? 'Done: ' : r.st === 'block' ? 'To fix before you send: ' : 'Worth a look: '), r.t);
    tx.append(t, el('p', 'qb-ckrow__d', r.d));
    const act = el('div', 'qb-ckrow__act');
    if (r.act === 'nat') act.append(natSelect());
    if (r.act === 'act') {
      const b = btn('qb-btn qb-btn--36', 'Change');
      b.dataset.ckAct = r.id;
      b.dataset.fk = `ck-${r.id}`;
      b.append(vh(`: ${r.t}`));
      act.append(b);
    }
    if (r.act === 'name') {
      const b = btn('qb-btn qb-btn--36', 'Add a name');
      b.dataset.ckName = '';
      act.append(b);
    }
    if (r.act === 'rooms') {
      const b = btn('qb-btn qb-btn--36', 'Edit rooms');
      b.dataset.ckRooms = r.hotel;
      b.dataset.fk = 'ck-rooms';
      b.append(vh(` at ${STAY[r.hotel].name}`));
      act.append(b);
    }
    li.append(ic, tx, act);
    return li;
  };
  const renderChecks = () => {
    const ul = $('[data-cks]', checkView);
    if (!ul) return;
    keepFocus(checkView, () => {
      const rows = checkRows();
      ul.replaceChildren(...rows.map(ckRow));
      const block = rows.find(r => r.st === 'block');
      setOff($('[data-dl]', checkView), !!block);
      const why = $('#qb-dl-why');
      why.textContent = block ? block.why : '';
      why.hidden = !block;
    });
  };
  const getsRows = items => {
    const ul = el('ul', 'qb-gets__rows');
    items.forEach(([d, t]) => {
      const li = el('li');
      li.append(el('b', null, d), el('span', null, t));
      ul.append(li);
    });
    return ul;
  };
  const renderGets = () => {
    const s = el('section', 'qb-gets');
    const t = el('h3', 'qb-gets__t', 'What your customer gets');
    t.id = 'qb-gets-t';
    s.setAttribute('aria-labelledby', t.id);
    const sub = el('p', 'qb-gets__p');
    sub.append(el('span', 'qb-own', 'As your customer sees it, without Aadha\'s price or your margin.'), el('span', 'qb-stf', 'As your customer sees it.'));
    s.append(t, sub);
    const who = el('div', 'qb-gets__who');
    who.append(el('p', 'qb-gets__name', TRIP.name || 'No name yet'), el('p', 'qb-gets__when', `${TRIP.dates} 2026, ${TRIP.nights} nights, ${tripGuests()}`));
    s.append(who);
    const grp = (title, ...kids) => {
      const g = el('div', 'qb-gets__g');
      g.append(el('p', 'qb-gets__h', title), ...kids);
      return g;
    };
    const hotels = HOTELS.map(k => {
      const h = STAY[k];
      const d = el('div', 'qb-gets__hotel');
      d.append(el('p', 'qb-gets__hn', h.name), el('p', 'qb-gets__l qb-gets__l--q', `${h.when}, ${h.nights} nights`), el('p', 'qb-gets__l', `${roomsLine(h)}, ${mealName(h)}`));
      if (h.offer) d.append(el('p', 'qb-gets__l', `${h.offer}, already in the price`));
      if (TRIP.occasion === 'Honeymoon') {
        const p = el('p', 'qb-gets__perk');
        p.append(icon('i-heart', 16), 'Honeymoon benefits included');
        d.append(p);
      }
      return d;
    });
    const o = MOVE.opts[MOVE.opt];
    const ids = addedIds();
    s.append(
      grp('Where they stay', ...hotels),
      grp('Transfers', getsRows([
        ['Wed 2 Dec', 'Airport → Arena Beach Hotel, shared speedboat'],
        ['Thu 10 Dec', `Arena Beach Hotel → Coral Lagoon Resort & Spa, ${o.mode} and seaplane`],
        ['Thu 17 Dec', 'Coral Lagoon Resort & Spa → Airport, seaplane'],
      ])),
      grp('Things to do', ids.length ? getsRows(ids.map(id => [ACTS[id].date, `${ACTS[id].name} at ${ACTS[id].time}`])) : el('p', 'qb-gets__l', 'Nothing added')),
    );
    const tot = el('p', 'qb-gets__total');
    const amt = el('b', null, fmt(totals().cust));
    amt.dataset.m = 'total';
    tot.append(el('span', null, 'Customer pays'), amt);
    s.append(tot);
    return s;
  };
  const renderSend = () => {
    const box = el('aside', 'qb-sendbox');
    box.setAttribute('aria-labelledby', 'qb-send-t');
    const c = el('section', 'qb-sendc');
    const h = el('h3', 'vh', 'Send');
    h.id = 'qb-send-t';
    const amt = el('p', 'qb-sendc__amt', fmt(totals().cust));
    amt.dataset.m = 'total';
    const dl = btn('qb-dl');
    dl.dataset.dl = '';
    dl.dataset.fk = 'dl';
    dl.setAttribute('aria-describedby', 'qb-dl-why');
    dl.append(icon('i-download', 18), 'Download PDF');
    const why = el('p', 'qb-dl__why');
    why.id = 'qb-dl-why';
    c.append(h, amt, el('p', 'qb-sendc__l', 'Customer pays'), el('p', 'qb-sendc__p', 'Your customer gets a PDF with your agency\'s branding.'), dl, why,
      el('p', 'qb-sendc__st', downloaded ? 'Downloaded just now' : 'Not downloaded yet'),
      el('p', 'qb-sendc__n', downloaded ? 'The quotation is now With customer.' : 'The quotation moves to With customer once you download it.'));
    box.append(c);
    return box;
  };
  const renderCheck = () => {
    const wrap = el('div', 'qb-check');
    const main = el('div', 'qb-check__main');
    const t = el('h2', 'qb-ck__t', 'Check and send');
    t.id = 'qb-ck-t';
    t.tabIndex = -1;
    const sec = el('section');
    const h = el('h3', 'qb-ck__h', 'Before you send');
    h.id = 'qb-ck-h';
    sec.setAttribute('aria-labelledby', h.id);
    const ul = el('ul', 'qb-cks');
    ul.dataset.cks = '';
    sec.append(h, ul);
    main.append(t, el('p', 'qb-ck__p', 'A last look before your customer sees it.'), sec, renderGets());
    wrap.append(main, renderSend());
    checkView.replaceChildren(wrap);
    renderChecks();
    if (P.on) phoneCheck(true);
  };
  checkView.addEventListener('change', e => {
    const s = e.target instanceof Element && e.target.closest('[data-ck-nat]');
    if (!s) return;
    nat.value = s.value;
    nat.dispatchEvent(new Event('change', { bubbles: true }));
    renderChecks();
    say(`Guest nationality set to ${s.value}. ${checkRows().some(r => r.st === 'block') ? '' : 'You can download the PDF.'}`);
  });
  checkView.addEventListener('click', e => {
    const b = e.target instanceof Element && e.target.closest('button');
    if (!b) return;
    if (b.dataset.ckAct) { toActivity(b.dataset.ckAct); return; }
    if (b.dataset.ckRooms) { go('rooms', { hotelId: b.dataset.ckRooms, opener: sendBtn }); return; }
    if (b.dataset.ckName != null) {
      const inp = $('[data-cname]');
      go('');
      inp.scrollIntoView({ behavior: smooth(), block: 'center' });
      inp.focus({ preventScroll: true });
      return;
    }
    if (b.dataset.dl != null) {
      if (isOff(b)) {
        const block = checkRows().find(r => r.st === 'block');
        say(block.why);
        const fix = $('.qb-ckrow.is-block .qb-ckrow__act :is(select, button)', checkView);
        if (fix) fix.focus();
        return;
      }
      downloaded = true;
      statusChip.textContent = 'With customer';
      removeDraft('silva2');
      delWord('quotation');
      $('.qb-sendc__st', checkView).textContent = 'Downloaded just now';
      $('.qb-sendc__n', checkView).textContent = 'The quotation is now With customer.';
      toast('Downloaded. The quotation is now With customer.');
    }
  });
  Q.onParty.push(() => {
    addedIds().forEach(id => {
      const a = ACTS[id];
      const d = $(`[data-aline="${id}"] .qb-aline__d`);
      if (d) nwParts(d, alineParts(a));
      const words = $('.qb-act__added .qb-act__words', actCard(id));
      if (words) nwParts(words, addedParts(a));
    });
    if (Q.view === 'day') { renderDay(); watchDays(); }
    if (Q.overlay === 'breakdown') renderBreakdown();
    if (Q.view === 'check') renderChecks();
  });
  const stateBuild = () => {};
  const statePanel = (opts = {}) => {
    setSheet('off', { instant: !!opts.first });
    if (opts.deleted) removeDraft(opts.deleted);
    openPanel({ instant: !!opts.first });
    return next => closePanel({ next });
  };
  const hotelOf = (opts = {}) => (opts.hotelId && has(STAY, opts.hotelId) ? opts.hotelId : 'arena');
  const stateDay = (opts = {}) => {
    const y = window.scrollY;
    renderDay();
    setView('day');
    window.scrollTo({ top: 0, behavior: 'instant' });
    watchDays();
    if (!opts.first) say('Day by day');
    return () => {
      if (dayIO) dayIO.disconnect();
      setView('build');
      dayView.replaceChildren();
      window.scrollTo({ top: y, behavior: 'instant' });
    };
  };
  const stateRooms = (opts = {}) => { hotelEdit('rooms', hotelOf(opts), opts); return endEdit; };
  const stateRoomsList = (opts = {}) => { hotelEdit('rooms', hotelOf(opts), { ...opts, list: 0 }); return endEdit; };
  const stateSplit = (opts = {}) => { hotelEdit('rooms', hotelOf(opts), { ...opts, split: true }); return endEdit; };
  const stateAddHotel = (opts = {}) => { blockEdit('adding', opts); return endEdit; };
  const stateMeal = (opts = {}) => { hotelEdit('meal', hotelOf(opts), opts); return endEdit; };
  const stateLeg = (opts = {}) => { legEdit(opts); return endEdit; };
  const stateChoice = (opts = {}) => { blockEdit('choice', opts); return endEdit; };
  const stateAsk = (opts = {}) => { blockEdit('ask', opts); return endEdit; };
  const stateBreakdown = (opts = {}) => {
    const a = doc.activeElement;
    const opener = opts.opener || (a && a !== doc.body ? a : null) || (P.on ? $('.qb-pbar__money') : $('[data-go="breakdown"]'));
    renderBreakdown();
    dBody.scrollTop = 0;
    dHead.classList.remove('is-stuck');
    const run = () => {
      dscrim.classList.add('is-open');
      drawer.classList.add('is-open');
    };
    if (!P.on) {
      if (opts.first) instantly(run);
      else run();
    }
    html.style.setProperty('--sbw', `${Math.max(0, innerWidth - html.clientWidth)}px`);
    html.classList.add('is-locked');
    sheet.inert = true;
    if (P.on) shellApi().sheet.open(drawer, { opener, focus: dTitle, onClose: () => { if (Q.overlay === 'breakdown') endOverlay(); } });
    dTitle.focus({ preventScroll: true });
    return () => {
      drawer.classList.remove('is-open');
      dscrim.classList.remove('is-open');
      html.classList.remove('is-locked');
      sheet.inert = Q.sheet !== 'open';
      const S = shellApi();
      if (S && S.sheet.isOpen(drawer)) S.sheet.close(drawer, { returnFocus: false });
      const can = n => n && n.isConnected && n.getClientRects().length
        && (!P.on || (getComputedStyle(n).visibility !== 'hidden' && !n.closest('[inert]')));
      const back = can(opener) ? opener : (P.on ? [$('.qb-pbar__money'), $('#qb-name')].find(can) : null);
      if (back) back.focus({ preventScroll: true });
    };
  };
  const stateStaff = () => {
    setRole('staff');
    syncRv();
  };
  const stateCheck = (opts = {}) => {
    const y = window.scrollY;
    renderCheck();
    setView('check');
    sheet.classList.add('is-check');
    away(seg, true);
    away(backBtn, false);
    setSendBack(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (!opts.first) $('#qb-ck-t').focus({ preventScroll: true });
    return () => {
      const a = doc.activeElement;
      const had = checkView.contains(a) || a === backBtn;
      setSendBack(false);
      away(backBtn, true);
      away(seg, false);
      sheet.classList.remove('is-check');
      setView('build');
      checkView.replaceChildren();
      window.scrollTo({ top: y, behavior: 'instant' });
      if (had) sendBtn.focus({ preventScroll: true });
    };
  };
  const statePhoneSheet = key => (opts = {}) => {
    const s = P.sheets[key];
    const S = shellApi();
    if (!P.on || !s || !S) return null;
    let leaving = false;
    S.sheet.open(s, { opener: opts.opener || P.openers[key], onClose: () => { if (!leaving && Q.overlay === key) endOverlay(); } });
    s.scrollTop = 0;
    if (key === 'trip' && !TRIP.nationality) revealIn(s, nat.closest('.qb-grp'), { instant: true });
    return () => {
      leaving = true;
      if (S.sheet.isOpen(s)) S.sheet.close(s, { returnFocus: false });
    };
  };
  const STATES = {
    '': stateBuild,
    panel: statePanel,
    trip: statePhoneSheet('trip'),
    price: statePhoneSheet('price'),
    day: stateDay,
    rooms: stateRooms,
    'rooms-list': stateRoomsList,
    split: stateSplit,
    meal: stateMeal,
    leg: stateLeg,
    choice: stateChoice,
    ask: stateAsk,
    'add-hotel': stateAddHotel,
    breakdown: stateBreakdown,
    staff: stateStaff,
    check: stateCheck,
  };
  const OVERLAYS = new Set(['breakdown', 'trip', 'price']);
  const UNDER = { breakdown: 'price' };
  let current = null;
  let leaveCurrent = null;
  const overlays = [];        
  const topOverlay = () => (overlays.length ? overlays[overlays.length - 1].name : null);
  const syncHash = name => {
    const want = name ? `#${name}` : '';
    if (location.hash === want) return;
    history.replaceState(history.state, '', `${location.pathname}${location.search}${want}`);
  };
  const popOverlay = next => {
    const o = overlays.pop();
    Q.overlay = topOverlay();
    if (o && o.leave) o.leave(next);
  };
  const closeOverlay = (next, keep = null) => {
    while (overlays.length && topOverlay() !== keep) popOverlay(next);
  };
  const endOverlay = () => {
    if (!overlays.length) return;
    popOverlay(overlays.length > 1 ? overlays[overlays.length - 2].name : current);
    syncHash(Q.overlay || current || '');
  };
  const rename = name => {
    if (!has(STATES, name) || name === current) return;
    current = name;
    Q.state = name;
    if (!Q.overlay) syncHash(name);
  };
  const PHONE_STATES = new Set(['trip', 'price']);
  const go = (name = '', opts = {}) => {
    if (!has(STATES, name)) return false;
    if (PHONE_STATES.has(name) && !P.on) {
      name = '';
      opts = { ...opts, fromHash: false };
    }
    if (name === '' && Q.role === 'staff') {
      if (opts.fromHash) { setRole('owner'); syncRv(); }
      else name = 'staff';
    }
    if (typeof Q.beforeGo === 'function' && Q.beforeGo(name, opts) === false) {
      if (opts.fromHash) syncHash(Q.overlay || current || '');
      return false;
    }
    if (OVERLAYS.has(name)) {
      if (Q.overlay === name) return true;
      if (overlays.some(o => o.name === name)) {
        closeOverlay(name, name);
        if (!opts.fromHash) syncHash(name);
        return true;
      }
      closeOverlay(name, UNDER[name] || null);
      if (current === null) go('', { fromHash: true, first: true });
      else if (PHONE_STATES.has(name) && current === 'panel') go(Q.role === 'staff' ? 'staff' : '', { fromHash: true });
      if (Q.sheet !== 'open') setSheet('open', { instant: true });
      const o = { name, leave: null };
      overlays.push(o);
      Q.overlay = name;
      const r = STATES[name](opts);
      o.leave = typeof r === 'function' ? r : null;
      if (PHONE_STATES.has(name) && !o.leave) {
        overlays.pop();
        Q.overlay = topOverlay();
        if (opts.fromHash) syncHash(Q.overlay || current || '');
        return false;
      }
      if (!opts.fromHash) syncHash(name);
      return true;
    }
    closeOverlay(name);
    if (name === current) {
      if (name === 'panel' && !panelOpen) openPanel();
      if (!opts.fromHash) syncHash(name);
      return true;
    }
    const leave = leaveCurrent;
    leaveCurrent = null;
    if (leave) leave(name);
    current = name;
    Q.state = name;
    if (name !== 'panel') setSheet('open', { instant: !!opts.first || name !== '' });
    const r = STATES[name](opts);
    leaveCurrent = typeof r === 'function' ? r : null;
    if (!opts.fromHash) syncHash(name);
    return true;
  };
  Q.beforeGo = (name, opts = {}) => {
    if (Edit.cur && !Edit.closing && name !== 'breakdown') {
      const pair = n => (n === 'rooms-list' || n === 'split' ? 'rooms' : n);
      if (pair(name) === pair(current) && (!opts.hotelId || opts.hotelId === Edit.cur.hotel)) {
        const t = $('.qb-edit__t, .qb-blk__t', Edit.cur.box || Edit.cur.card);
        if (!Edit.cur.host) reveal(Edit.cur.card);
        if (name === 'split' && Edit.cur.openSplit) Edit.cur.openSplit();
        else if (t) t.focus({ preventScroll: true });
        return false;
      }
      nudge();
      return false;
    }
    if (name === 'split' && STAY[hotelOf(opts)].order.length < 2) {
      toast(TODO['split-one']);
      return false;
    }
    if (name === 'meal' && STAY[hotelOf(opts)].mealOrder.length < 2) {
      toast(`Other meal plans at ${STAY[hotelOf(opts)].name} are not part of this concept.`);
      return false;
    }
    if (name === 'leg' && opts.leg && opts.leg !== 'move') {
      toast('Other boats for the arrival are not part of this concept.');
      return false;
    }
    return true;
  };
  sendBtn.addEventListener('click', () => { if (isOff(sendBtn) && Edit.cur) nudge(); });
  const readHash = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch (e) { return null; } };
  addEventListener('hashchange', () => {
    const h = readHash();
    if (h === null || !has(STATES, h) || h === (Q.overlay || current)) return;
    go(h, { fromHash: true });
  });
  const MENU = matchMedia('(max-width: 1120px)');
  const dropMenu = () => {
    if (location.hash !== '#menu' || !MENU.matches) return false;
    syncHash(Q.overlay || current || '');
    return true;
  };
  dropMenu();
  addEventListener('hashchange', e => { if (dropMenu()) e.stopImmediatePropagation(); });
  MENU.addEventListener('change', dropMenu);
  const probe = $('.qb-behind .iconbtn use');
  const painted = () => {
    try { const b = probe.getBBox(); return b.width > 0 && b.height > 0; } catch (e) { return false; }
  };
  const spriteReady = () => new Promise(resolve => {
    const t0 = performance.now();
    const check = () => {
      if (!probe || painted()) resolve(true);
      else if (performance.now() - t0 > 250) resolve(false);
      else setTimeout(check, 25);
    };
    check();
  });
  const repaintIcons = () => $$('use').forEach(u => {
    const h = u.getAttribute('href');
    u.setAttribute('href', '');
    u.setAttribute('href', h);
  });
  const phoneSheet = ({ kind, title, sub, id, cls }) => {
    const s = shellApi().sheet.make({ kind, title, id, cls });
    if (sub) {
      const t = $('.sheet__title', s);
      const wrap = el('div', 'qb-shead');
      t.replaceWith(wrap);
      const line = el('p', 'qb-shead__sub', sub);
      line.id = `${t.id}-sub`;
      wrap.append(t, line);
      s.setAttribute('aria-labelledby', `${t.id} ${line.id}`);
    }
    return s;
  };
  const edgeFade = sc => {
    const upd = () => {
      sc.classList.toggle('has-more', sc.scrollWidth - sc.clientWidth - sc.scrollLeft > 2);
      sc.classList.toggle('has-less', sc.scrollLeft > 2);
    };
    sc.addEventListener('scroll', upd, { passive: true });
    const ro = 'ResizeObserver' in window ? new ResizeObserver(upd) : null;
    if (ro) { ro.observe(sc); [...sc.children].forEach(c => ro.observe(c)); }
    upd();
    return () => { sc.removeEventListener('scroll', upd); if (ro) ro.disconnect(); sc.classList.remove('has-more', 'has-less'); };
  };
  const followCurrent = nav => {
    const tail = () => {
      const last = nav.lastElementChild;
      if (last && !nav.hidden) nav.style.paddingRight = `${Math.max(0, nav.clientWidth - 27 - last.offsetWidth)}px`;
    };
    const show = () => {
      if (nav.hidden) return;
      tail();
      const a = $('a[aria-current]', nav);
      if (!a) return;
      const d = a === nav.firstElementChild ? -nav.scrollLeft
        : a === nav.lastElementChild ? nav.scrollWidth - nav.clientWidth - nav.scrollLeft
          : a.getBoundingClientRect().left - nav.getBoundingClientRect().left - 28;
      if (Math.abs(d) > 1) nav.scrollBy({ left: d, behavior: reduced.matches ? 'auto' : 'smooth' });
    };
    const mo = new MutationObserver(show);
    mo.observe(nav, { subtree: true, attributes: true, attributeFilter: ['aria-current', 'hidden'] });
    const ro = 'ResizeObserver' in window ? new ResizeObserver(tail) : null;
    if (ro) { ro.observe(nav, { box: 'border-box' }); if (nav.lastElementChild) ro.observe(nav.lastElementChild); }
    show();
    return () => { mo.disconnect(); if (ro) ro.disconnect(); nav.style.paddingRight = ''; };
  };
  const renderTripSum = () => {
    const c = P.tsum;
    if (!c) return;
    c.name.textContent = TRIP.name || 'No name yet';
    c.name.classList.toggle('is-empty', !TRIP.name);
    c.dates.textContent = `${TRIP.dates}, ${TRIP.nights} nights`;
    nwParts(c.who, [...guestParts(), plural(TRIP.rooms, 'room', 'rooms'), ...(TRIP.occasion && TRIP.occasion !== 'None' ? [TRIP.occasion] : [])]);
    c.nat.classList.toggle('is-late', !TRIP.nationality);
    c.nat.replaceChildren(...(TRIP.nationality ? [`Nationality: ${TRIP.nationality}`] : [icon('i-alert', 16), 'Nationality not set']));
  };
  nameIn.addEventListener('input', renderTripSum);
  nat.addEventListener('change', renderTripSum);
  $('[data-occ]').addEventListener('change', renderTripSum);
  Q.onParty.push(renderTripSum);
  const phoneCheck = on => {
    const main = $('.qb-check__main', checkView);
    const card = $('.qb-sendc', checkView);
    if (!main || !card) return;
    const notes = $('.qb-sendn', checkView);
    if (on && !notes) {
      const n = el('div', 'qb-sendn');
      n.append(...$$('.qb-sendc__p, .qb-sendc__st, .qb-sendc__n', card));
      main.append(n);
    } else if (!on && notes) {
      const dl = $('[data-dl]', card);
      const p = $('.qb-sendc__p', notes);
      if (p && dl) dl.before(p);
      card.append(...$$('.qb-sendc__st, .qb-sendc__n', notes));
      notes.remove();
    }
    const when = $('.qb-gets__when', main);
    if (when) {
      const parts = [`${TRIP.dates} 2026`, `${TRIP.nights} nights`, ...guestParts()];
      if (on) nwParts(when, parts);
      else when.textContent = parts.join(', ');
    }
  };
  const panelSheet = () => shellApi().sheet.open(panel, { focus: panelTitle, onClose: () => { if (panelOpen && !P.tearing) closePanel({ focusTab: true }); } });
  const holdOpen = () => {
    const h = { breakdown: Q.overlay === 'breakdown' };
    if (Edit.cur && current && has(STATES, current)) {
      h.name = current;
      h.opts = { ...(Edit.cur.reopen || {}) };
      if (Edit.cur.kind === 'ask') {
        const ta = $('#qb-ask-ta');
        const kind = $('input[name="qb-ask-kind"]:checked');
        if (ta) h.text = ta.value;
        if (kind) h.opts.kind = kind.value;
      }
    }
    if (Edit.cur) closeEdit();
    if (Q.overlay) {
      closeOverlay(current);
      syncHash(current || '');
    }
    return h;
  };
  const openAgain = h => {
    if (h.name && go(h.name, { ...h.opts, first: true }) && h.text) {
      const ta = $('#qb-ask-ta');
      if (ta) { ta.value = h.text; ta.dispatchEvent(new Event('input')); }
    }
    if (h.breakdown) go('breakdown');
  };
  const buildPhone = () => {
    const S = shellApi();
    if (P.on || !PHONE.matches || !S) return;
    const held = holdOpen();
    P.on = true;
    const U = P.undo;
    html.classList.add('qb-phone');
    U.push(() => html.classList.remove('qb-phone'));
    const closeB = $('[data-close]');
    const closeAt = closeB.parentElement;
    head.prepend(closeB);
    const hideUse = $('[data-hide] use');
    const hideWas = hideUse.getAttribute('href');
    hideUse.setAttribute('href', `${SPRITE}#i-down`);
    U.push(() => { closeAt.append(closeB); hideUse.setAttribute('href', hideWas); });
    const search = $('.qb-behind .search');
    if (search) {
      const sum = el('div', 'ssum');
      const tx = el('span', 'ssum__txt');
      tx.append(el('span', 'ssum__t', 'Where to?'), el('span', 'ssum__v', 'Anywhere, 17-20 Dec, 2 adults, India'));
      sum.append(icon('i-search'), tx);
      search.before(sum);
      U.push(() => sum.remove());
    }
    const dates = el('p', 'qb-when qb-when--ph', `${TRIP.dates}, ${TRIP.nights} nights`);
    whenOut.after(dates);
    U.push(() => dates.remove());
    const bar = el('div', 'qb-pbar');
    const row = el('div', 'qb-pbar__row');
    const money = btn('qb-pbar__money');
    money.dataset.go = 'price';
    money.setAttribute('aria-haspopup', 'dialog');
    money.setAttribute('aria-controls', 'qb-price-sheet');
    const v = el('span', 'qb-pbar__v');
    const amt = el('span', null, fmt(totals().cust));
    amt.dataset.m = 'total';
    v.append(amt, icon('i-down', 16));
    money.append(el('span', 'qb-pbar__l', 'Customer pays'), v, vh(', open the price'));
    const sendAt = sendBtn.nextElementSibling;
    const whyAt = why.parentElement;
    row.append(money, sendBtn);
    bar.append(why, row);
    sheet.append(bar);
    U.push(() => { whyAt.append(why); sendAt.before(sendBtn); bar.remove(); });
    const card = el('section', 'qb-tsum');
    card.setAttribute('aria-labelledby', 'qb-tsum-t');
    const h2 = el('h2', 'vh', 'The trip');
    h2.id = 'qb-tsum-t';
    const edit = btn('qb-btn qb-tsum__edit', 'Edit trip');
    edit.dataset.go = 'trip';
    edit.setAttribute('aria-haspopup', 'dialog');
    edit.setAttribute('aria-controls', 'qb-trip-sheet');
    P.tsum = { name: el('p', 'qb-tsum__name'), dates: el('p', 'qb-tsum__l'), who: el('p', 'qb-tsum__l'), nat: el('p', 'qb-tsum__nat') };
    card.append(h2, el('p', 'qb-eyebrow', `Quotation ${TRIP.ref}`), edit, P.tsum.name, P.tsum.dates, P.tsum.who, P.tsum.nat);
    $('[data-view="build"]').prepend(card);
    renderTripSum();
    U.push(() => { card.remove(); P.tsum = null; });
    const side = $('.qb-side');
    const trip = $('.qb-trip', side);
    const tsheet = phoneSheet({ kind: 'bottom', title: 'The trip', id: 'qb-trip-sheet', cls: 'qb-tsheet' });
    const tbody = el('div', 'sheet__body');
    tbody.append(trip);
    const tfoot = el('div', 'sheet__foot');
    const done = btn('sheet__cta', 'Done');
    done.setAttribute('data-sheet-close', '');
    tfoot.append(done);
    tsheet.append(tbody, tfoot);
    const pbox = $('.qb-pricebox', side);
    const price = $('[data-price]', pbox);
    const psheet = phoneSheet({ kind: 'bottom', title: 'Price', id: 'qb-price-sheet', cls: 'qb-psheet' });
    const pbody = el('div', 'sheet__body');
    pbody.append(price);
    psheet.append(pbody);
    doc.body.append(tsheet, psheet);
    P.sheets = { trip: tsheet, price: psheet };
    P.openers = { trip: edit, price: money };
    U.push(() => { side.prepend(trip); pbox.append(price); tsheet.remove(); psheet.remove(); P.sheets = {}; P.openers = {}; });
    const s1 = $('[data-step-link="s1"] .qb-nav__t');
    const s1Was = s1.textContent;
    s1.textContent = 'Stays';
    U.push(() => { s1.textContent = s1Was; });
    $$('.qb-nav, .qb-filters').forEach(n => U.push(edgeFade(n)));
    $$('.qb-nav').forEach(n => U.push(followCurrent(n)));
    $$('.qb-hotel').forEach(c => {
      const k = c.dataset.hotel;
      const act = $('.qb-hotel__act', c);
      const moved = [...act.children].filter(b => b.dataset.go !== 'rooms');
      const as = phoneSheet({ kind: 'bottom', title: HOTEL_NAME[k], id: `qb-more-${k}`, cls: 'qb-asheet' });
      const list = el('div', 'qb-asheet__list');
      moved.forEach(b => { b.setAttribute('data-sheet-close', ''); list.append(b); });
      as.append(list);
      doc.body.append(as);
      const more = btn('qb-btn qb-btn--more');
      more.setAttribute('aria-label', `More for ${HOTEL_NAME[k]}`);
      more.setAttribute('aria-haspopup', 'dialog');
      more.setAttribute('aria-controls', as.id);
      more.append(S.icon('i-more'));
      more.addEventListener('click', () => S.sheet.open(as, { opener: more }));
      act.append(more);
      as.qbOpener = more;
      U.push(() => { moved.forEach(b => { b.removeAttribute('data-sheet-close'); act.append(b); }); more.remove(); as.remove(); });
    });
    [drawer, panel].forEach(d => d.classList.add('sheet', 'sheet--full'));
    U.push(() => [drawer, panel].forEach(d => d.classList.remove('sheet', 'sheet--full')));
    if (panelOpen) panelSheet();
    if (typeof toastBox.showPopover === 'function') {
      toastBox.setAttribute('popover', 'manual');
      U.push(() => {
        try { if (toastBox.matches(':popover-open')) toastBox.hidePopover(); } catch (err) {  }
        toastBox.removeAttribute('popover');
      });
    }
    phoneCheck(true);
    U.push(() => phoneCheck(false));
    openAgain(held);
  };
  const teardownPhone = () => {
    if (!P.on) return;
    const S = shellApi();
    const held = holdOpen();
    if (S) $$('.qb-asheet').forEach(s => { if (S.sheet.isOpen(s)) S.sheet.close(s, { returnFocus: false }); });
    const keepPanel = panelOpen;
    if (S && S.sheet.isOpen(panel)) {
      P.tearing = true;
      S.sheet.close(panel, { returnFocus: false });
      P.tearing = false;
      try { if (panel.matches(':popover-open')) panel.hidePopover(); } catch (err) {  }
      panel.removeAttribute('popover');
      panel.style.zIndex = '';
    }
    P.undo.reverse().forEach(f => f());
    P.undo = [];
    P.on = false;
    if (keepPanel && panelOpen) panel.classList.add('is-open');
    openAgain(held);
  };
  PHONE.addEventListener('change', () => (PHONE.matches ? buildPhone() : teardownPhone()));
  const start = async () => {
    if (!(await spriteReady())) repaintIcons();
    buildPhone();
    const h = readHash();
    go(h && has(STATES, h) ? h : '', { fromHash: true, first: true });
  };
  Object.assign(Q, {
    $, $$, el, btn, vh, icon, plural, fmt, fmtDiff, pick, totals, value, renderMoney, renderCounts, setRole, say, toast,
    saveState, markSaved, isOff, setOff, away, instantly, after, scrollToEl, holdSpy, setView, setSheet, setTab,
    openPanel, closePanel, go, STATES,
    STAY, MOVE, Edit, stayPrice, roomPrice, rename, endOverlay, nudge, renderDay, renderBreakdown, renderCheck, checkRows,
    trapIn, priceLegs, fitParty, ASKED,
  });
  window.QB = Q;
  renderMoney();
  renderNums();
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', buildPhone, { once: true });
  if (doc.readyState === 'complete') start();
  else addEventListener('load', start, { once: true });
})();
