(() => {
  'use strict';
  const doc = document;
  const html = doc.documentElement;
  const $ = (s, r = doc) => r.querySelector(s);
  const $$ = (s, r = doc) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const PHONE = matchMedia('(max-width: 767px)');
  const sheets = () => (PHONE.matches && window.AadhaShell ? window.AadhaShell.sheet : null);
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
  const money = v => '$' + Number(v).toLocaleString('en-US');
  const word = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  const fold = s => [...s].map(c => c.normalize('NFD')[0]).join('').toLowerCase();
  const retry = img => {
    const src = img.getAttribute('src');
    if (!src || img.dataset.retried) return;
    img.dataset.retried = '1';
    setTimeout(() => { img.src = src + (src.includes('?') ? '&' : '?') + 'retry=1'; }, 120);
  };
  doc.addEventListener('error', e => { if (e.target instanceof HTMLImageElement) retry(e.target); }, true);
  [...doc.images].forEach(img => { if (img.complete && !img.naturalWidth) retry(img); });
  const live = $('#live');
  const say = msg => {
    if (!live) return;
    live.textContent = '';
    setTimeout(() => { live.textContent = msg; }, 60);
  };
  doc.addEventListener('click', e => {
    if (e.target instanceof Element && e.target.closest('a[href="#"]')) e.preventDefault();
  });
  const isOff = b => b.getAttribute('aria-disabled') === 'true';
  const setOff = (b, off) => {
    b.setAttribute('aria-disabled', off ? 'true' : 'false');
    if (!off) b.tabIndex = 0;
    else if (doc.activeElement !== b) b.tabIndex = -1;
  };
  doc.addEventListener('focusout', e => {
    const t = e.target;
    if (t instanceof HTMLElement && t.matches('.sr-sbtn') && isOff(t)) t.tabIndex = -1;
  });
  const U = null;
  const HOTELS = {
    sandbar: { name: 'Sandbar House Maafushi', stars: 4, img: 'img/stays/sandbar.jpg',
      via: 'Speedboat 35 min, fixed price', room: ['Superior Double, BB', '2 more fit'], meals: 'BB, HB (priced: BB)',
      price: 411, cost: 396, margin: 15, offer: '', cancel: 'Free cancellation until 18 Dec', until: 18,
      who: 'Families with children, honeymoon perks', villas: '', fac: [1, 0, 1, 0, 0, 0, 0, 1], avail: 'Bookable now', incl: 'Green Tax' },
    arena: { name: 'Arena Beach Hotel', stars: 4, img: 'img/stays/arena.jpg',
      via: 'Speedboat 35 min', room: ['Deluxe Double Room with Balcony and Island View, BB', ''], meals: 'BB, HB, FB',
      price: 438, cost: 423, margin: 15, offer: '', cancel: 'Free cancellation until 11 Dec', until: 11,
      who: 'Families with children, honeymoon perks', villas: '', fac: [U, U, U, U, U, U, U, 1], avail: 'On request', incl: 'Green Tax, 2 free extras' },
    juhu: { name: 'Juhu Shores Hotel & Spa', stars: 5, img: 'img/stays/juhu.jpg',
      via: '', room: ['Deluxe City View, BB', '2 more fit'], meals: 'BB, HB (priced: BB)',
      price: 530, cost: 520, margin: 10, offer: 'Save $215, Weekend Escape: Stay 3 Pay 2', cancel: 'Free cancellation until 23 Dec', until: 23,
      who: 'Families with children, honeymoon perks', villas: '', fac: [1, 0, 1, 0, 1, 1, 0, 1], avail: 'Bookable now', incl: '' },
    sahar: { name: 'The Sahar Grand Mumbai', stars: 5, img: 'img/stays/sahar.jpg',
      via: '', room: U, meals: 'BB, HB',
      price: 542, cost: 527, margin: 15, offer: 'Save $93, Advance Purchase 15% (book 30+ days ahead)', cancel: 'Free cancellation until 23 Dec', until: 23,
      who: 'Families with children, honeymoon perks', villas: '', fac: [U, U, U, U, U, U, U, 1], avail: 'Bookable now', incl: U },
    kanifushi: { name: 'Atmosphere Kanifushi Maldives', stars: 5, img: 'img/stays/kanifushi.jpg',
      via: 'Seaplane 35 min', room: U, meals: 'PAI',
      price: 4737, cost: 4722, margin: 15, offer: '', cancel: '', until: 0,
      who: 'Families with children, honeymoon perks', villas: '', fac: [U, U, U, U, U, U, U, 1], avail: 'Bookable now', incl: U },
  };
  const FAC = ['Outdoor swimming pool', 'Rooftop infinity pool', 'Beachfront', 'Dive centre', 'Spa', 'Fitness centre', "Kids' club", 'Free WiFi'];
  const DEST_N = { maafushi: 2, kanifushi: 1, coral: 1, azure: 1, 'andheri-east': 1, 'andheri-west': 1 };
  const PLACES = [
    { id: 'mv', kind: 'country', name: 'All of the Maldives', v: 'Maldives', title: 'the Maldives', sub: 'Every contracted island', country: 'Maldives', dests: ['maafushi', 'kanifushi', 'coral', 'azure'] },
    { id: 'in', kind: 'country', name: 'All of India', v: 'India', title: 'India', sub: 'Every contracted city', country: 'India', dests: ['andheri-east', 'andheri-west'] },
    { id: 'maafushi', kind: 'island', name: 'Maafushi', sub: 'Kaafu Atoll', country: 'Maldives', dests: ['maafushi'] },
    { id: 'kanifushi', kind: 'island', name: 'Kanifushi', sub: 'Lhaviyani Atoll', country: 'Maldives', dests: ['kanifushi'] },
    { id: 'coral', kind: 'island', name: 'Coral Lagoon Island', sub: 'Baa Atoll', country: 'Maldives', dests: ['coral'] },
    { id: 'azure', kind: 'island', name: 'Azure Horizon Island', sub: 'Alif Dhaal Atoll', country: 'Maldives', dests: ['azure'] },
    { id: 'kaafu', kind: 'atoll', name: 'Kaafu Atoll', sub: 'Maldives', country: 'Maldives', dests: ['maafushi'] },
    { id: 'lhaviyani', kind: 'atoll', name: 'Lhaviyani Atoll', sub: 'Maldives', country: 'Maldives', dests: ['kanifushi'] },
    { id: 'baa', kind: 'atoll', name: 'Baa Atoll', sub: 'Maldives', country: 'Maldives', dests: ['coral'] },
    { id: 'alif-dhaal', kind: 'atoll', name: 'Alif Dhaal Atoll', sub: 'Maldives', country: 'Maldives', dests: ['azure'] },
    { id: 'mumbai', kind: 'city', name: 'Mumbai', sub: 'Maharashtra', country: 'India', dests: ['andheri-east', 'andheri-west'] },
    { id: 'andheri-east', kind: 'area', name: 'Andheri East', sub: 'Mumbai', country: 'India', dests: ['andheri-east'] },
    { id: 'andheri-west', kind: 'area', name: 'Andheri West', sub: 'Mumbai', country: 'India', dests: ['andheri-west'] },
  ];
  const PL = Object.fromEntries(PLACES.map(p => [p.id, p]));
  const placeN = p => p.dests.reduce((s, d) => s + DEST_N[d], 0);
  const placeHint = (p, inQuery) => p.kind === 'country' ? p.sub : p.kind === 'atoll' ? p.country
    : p.kind === 'area' || inQuery ? `${p.sub}, ${p.country}` : p.sub;
  const ANYWHERE = { id: 'any', kind: 'any', v: 'Anywhere', h: 'All contracted destinations' };
  const placePick = p => ({ id: p.id, kind: 'place', v: p.v || p.name, h: placeHint(p, true), title: p.title || p.name, dests: p.dests });
  const termPick = (kind, v, h) => ({ id: `${kind}:${v}|${h}`, kind, v, h, term: v });
  const STAYS = [
    ['Sandbar House Maafushi', 'Maafushi, Kaafu Atoll'],
    ['Arena Beach Hotel', 'Maafushi, Kaafu Atoll'],
    ['Juhu Shores Hotel & Spa', 'Andheri West, Mumbai'],
    ['The Sahar Grand Mumbai', 'Andheri East, Mumbai'],
    ['Atmosphere Kanifushi Maldives', 'Kanifushi, Lhaviyani Atoll'],
    ['Azure Horizon Villas', 'Azure Horizon Island, Alif Dhaal Atoll'],
    ['Coral Lagoon Resort & Spa', 'Coral Lagoon Island, Baa Atoll'],
  ];
  const XPS = [
    ['Dharavi Walking Tour', 'Aadha Mumbai Experiences'],
    ['Elephanta Caves Half Day', 'Aadha Mumbai Experiences'],
    ['Mumbai City Tour', 'Aadha Mumbai Experiences'],
    ['Half Day Adventure', 'Arena Beach Hotel'],
    ['Sunset Fishing Cruise with BBQ Dinner', 'Arena Beach Hotel'],
    ['Day Visit to Adaaran Club Rannalhi', 'Arena Beach Hotel'],
    ['Snorkel Safari', 'Atmosphere Kanifushi Maldives'],
    ['Sunset Dolphin Cruise', 'Atmosphere Kanifushi Maldives'],
    ['Sunset Dolphin Cruise', 'Coral Lagoon Resort & Spa'],
    ['Manta Snorkelling at Hanifaru Bay', 'Coral Lagoon Resort & Spa'],
    ['Sandbank Picnic', 'Azure Horizon Villas'],
    ['Whale Shark Excursion', 'Azure Horizon Villas'],
  ];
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
  const SHORT = {
    'United Arab Emirates': 'UAE', 'United States Minor Outlying Islands': 'US Minor Islands',
    'Democratic Republic of the Congo': 'DR Congo', 'Bosnia and Herzegovina': 'Bosnia',
    'Saint Vincent and the Grenadines': 'St Vincent', 'South Georgia and the South Sandwich Islands': 'South Georgia',
    'Heard Island and McDonald Islands': 'Heard Island', 'Bonaire, Sint Eustatius and Saba': 'Bonaire',
    'British Indian Ocean Territory': 'BIOT', 'French Southern Territories': 'French Southern T.',
  };
  const withThe = n => (/^(United |Democratic |Dominican |Central African )|Islands$|^(Maldives|Netherlands|Philippines|Bahamas|Gambia|Comoros|Seychelles|Isle of Man)$/.test(n) ? `the ${n}` : n);
  const list = $('[data-list]');
  const cards = $$('.sr-card', list);
  const nameOf = c => $('[data-name]', c).textContent.trim();
  const num = (c, k) => Number(c.dataset[k] || 0);
  const titleEl = $('[data-title]');
  titleEl.tabIndex = -1;
  const focusTitle = () => {
    const top = PHONE.matches && window.AadhaShell ? window.AadhaShell.sheet.top() : null;
    if (top) { const x = top.querySelector('.sheet__x'); if (x) x.focus({ preventScroll: true }); return; }
    titleEl.focus({ preventScroll: false });
  };
  const subEl = $('.sr-sub');
  const DATES = {
    jan: { covered: true, label: '1 to 4 Jan', in: ["1 Jan '27", 'Friday'], out: ["4 Jan '27", 'Monday'] },
    jun: { covered: false, label: '1 to 4 Jun', in: ["1 Jun '27", 'Tuesday'], out: ["4 Jun '27", 'Friday'] },
  };
  const state = { sort: 'price', none: false, where: null, dates: DATES.jan };
  const sorters = {
    price: (a, b) => num(a, 'price') - num(b, 'price'),
    saving: (a, b) => num(b, 'save') - num(a, 'save') || num(a, 'price') - num(b, 'price'),
    airport: (a, b) => (num(a, 'air') || 999) - (num(b, 'air') || 999) || num(a, 'price') - num(b, 'price'),
    stars: (a, b) => num(b, 'stars') - num(a, 'stars') || num(a, 'price') - num(b, 'price'),
  };
  const order = () => {
    const on = cards.filter(c => !c.classList.contains('is-off')).sort(sorters[state.sort]);
    const off = cards.filter(c => c.classList.contains('is-off'));
    [...on, ...off].forEach(c => list.append(c));
  };
  const filters = $('[data-filters]');
  const controls = $$('input[name], [data-max]', filters);   
  const inputs = controls.filter(i => i.name);
  const maxInput = $('[data-max]', filters);
  const nameInput = $('[data-name]');
  const nameX = $('[data-name-x]');
  const chipsBox = $('[data-chips]');
  const countEl = $('[data-count]');
  const empty = $('[data-empty]');
  const headClear = $('.sr-fhead [data-clear]', filters);
  const KINDS = { stays: 7, transfers: 10, experiences: 12 };
  const tick = (name, value) => { const i = inputs.find(x => x.name === name && x.value === value); if (i) i.checked = true; };
  const maxValue = () => {
    const v = parseInt((maxInput.value || '').replace(/\D/g, ''), 10);
    return Number.isFinite(v) && v > 0 ? v : 0;
  };
  const read = () => {
    const on = name => inputs.filter(i => i.name === name && i.checked && !i.disabled).map(i => i.value);
    const star = inputs.find(i => i.name === 'stars' && i.checked);
    return { dest: on('dest'), meal: on('meal'), book: on('book'), stars: star ? Number(star.value) : 0, max: maxValue(), q: fold(nameInput.value.trim()) };
  };
  const matches = (c, f) => {
    const d = c.dataset;
    if (f.dest.length && !f.dest.includes(d.dest)) return false;
    if (f.meal.length) { const m = (d.meal || '').split(' '); if (!f.meal.some(x => m.includes(x))) return false; }
    if (f.book.length) { const b = (d.book || '').split(' '); if (!f.book.every(x => b.includes(x))) return false; }
    if (f.stars && num(c, 'stars') < f.stars) return false;
    if (f.max && !(d.price && Number(d.price) <= f.max)) return false;
    if (f.q && !fold(nameOf(c)).includes(f.q)) return false;
    return true;
  };
  const chipList = () => {
    const items = [];
    controls.forEach(i => {
      if (i === maxInput) {
        const v = maxValue();
        if (v) items.push({ label: `Up to ${money(v)}`, off: () => { maxInput.value = ''; } });
        return;
      }
      if (!i.checked || i.disabled || !i.dataset.chip) return;
      items.push({ label: i.dataset.chip, off: () => {
        if (i.type === 'radio') { const any = inputs.find(x => x.name === i.name && x.value === '0'); if (any) any.checked = true; }
        else i.checked = false;
      } });
    });
    return items;
  };
  const renderChips = items => {
    const nodes = items.map((it, idx) => {
      const b = el('button', 'sr-fchip');
      b.type = 'button';
      b.append(it.label, icon('i-close', 16));
      b.setAttribute('aria-label', `Remove filter: ${it.label}`);
      b.addEventListener('click', () => {
        it.off();
        apply();
        const left = $$('.sr-fchip', chipsBox);
        if (left.length) left[Math.min(idx, left.length - 1)].focus();
        else focusTitle();
        say(`Filter removed: ${it.label}`);
      });
      return b;
    });
    if (items.length) {
      const c = el('button', 'sr-link', 'Clear all');
      c.type = 'button';
      c.addEventListener('click', clearAllAndSay);
      nodes.push(c);
    }
    chipsBox.replaceChildren(...nodes);
    chipsBox.hidden = !items.length;
  };
  const destLabel = () => {
    if (state.none) return state.where ? state.where.label : 'all destinations';
    const on = inputs.filter(i => i.name === 'dest' && i.checked);
    if (!on.length) return 'all destinations';
    const vals = on.map(i => i.value);
    const w = state.where;
    if (w && vals.length === w.dests.length && w.dests.every(d => vals.includes(d))) return w.label;
    let names = on.map(i => i.dataset.chip);
    if (vals.includes('andheri-east') && vals.includes('andheri-west')) names = [...names.filter(n => !n.startsWith('Andheri')), 'Mumbai'];
    return names.length === 1 ? names[0] : names.length === 2 ? `${names[0]} and ${names[1]}` : `${names.length} destinations`;
  };
  const kindCounts = f => {
    if (state.none) return { stays: 0, transfers: 0, experiences: 0 };
    if (!f.q) return KINDS;
    const stays = cards.filter(c => fold(nameOf(c)).includes(f.q)).length;
    const experiences = XPS.filter(([n, op]) => fold(n).includes(f.q) || fold(op).includes(f.q)).length;
    const place = PLACES.some(p => fold(p.name).includes(f.q));
    return { stays, transfers: stays || place ? KINDS.transfers : 0, experiences };
  };
  const emptyUse = $('.sr-empty__ic use', empty);
  const emptyT = $('[data-empty-t]', empty);
  const emptyP = $('[data-empty-p]', empty);
  const eClear = $('[data-clear]', empty);
  const eName = $('[data-clear-name]', empty);
  const eXp = $('[data-see-xp]', empty);
  const eDates = $('[data-dates]', empty);
  const eAny = $('[data-anywhere]', empty);
  const renderEmpty = (filtersOn, k, label) => {
    const v = state.none ? 'none' : filtersOn ? 'filters' : 'name';
    const x = k.experiences;
    const all = label === 'all destinations';
    const show = { filters: [eClear], name: x ? [eXp, eName] : [eName], none: all ? [eDates] : [eDates, eAny] }[v];
    [eClear, eXp, eName, eDates, eAny].forEach(b => { b.hidden = !show.includes(b); });
    const want = `${SPRITE}#${v === 'none' ? 'i-calendar' : 'i-search'}`;
    if (emptyUse.getAttribute('href') !== want) emptyUse.setAttribute('href', want);
    if (v === 'none') {
      emptyT.textContent = all ? `No stays for ${state.dates.label}` : `No stays in ${label} for ${state.dates.label}`;
      emptyP.textContent = 'Try shifting the dates. A contract may not cover this window.';
    } else if (v === 'name') {
      emptyT.textContent = `No stay named “${nameInput.value.trim()}”`;
      emptyP.textContent = x ? `It matches ${word(x, 'experience', 'experiences')}, listed under Experiences.` : 'Check the spelling, or clear the name to see every stay.';
      if (x) eXp.textContent = `See ${word(x, 'experience', 'experiences')}`;
    } else {
      emptyT.textContent = 'No stays match these filters';
      emptyP.textContent = 'Try clearing a filter, or shift the dates. A contract may not cover this window.';
    }
  };
  const goTile = $('.search .go');
  const calmOffers = () => {
    let near = false;
    if (!PHONE.matches && !list.hidden && !list.classList.contains('is-rows')) {
      const reach = goTile.getBoundingClientRect().bottom + innerHeight;
      near = $$('.sr-save', list).some(s => !s.closest('.sr-card').hidden && s.getBoundingClientRect().top < reach);
    }
    list.classList.toggle('is-calm', near);
  };
  const jump = $('[data-jump]');
  const jumpL = $('[data-jump-l]');
  const endSent = $('[data-endsent]');
  const HEAD = parseInt(getComputedStyle(html).getPropertyValue('--head'), 10) || 76;
  let jumpFrame = 0;
  const updateJump = () => {
    jumpFrame = 0;
    const off = endSent.getBoundingClientRect().top > HEAD + 56;
    if (jump.hidden !== off) jump.hidden = off;
  };
  addEventListener('scroll', () => { if (!jumpFrame) jumpFrame = requestAnimationFrame(updateJump); }, { passive: true });
  const kindEls = $$('[data-kind]');
  const apply = () => {
    syncField();
    const f = read();
    order();
    let n = 0;
    cards.forEach(c => { const ok = !state.none && matches(c, f); c.hidden = !ok; if (ok) n += 1; });
    list.hidden = n === 0;
    empty.hidden = n !== 0;
    countEl.textContent = n === 1 ? 'Showing 1 of 1' : n ? `Showing 1-${n} of ${n}` : '';
    const label = destLabel();
    titleEl.textContent = `${word(n, 'stay', 'stays')} in ${label}`;
    const k = kindCounts(f);
    kindEls.forEach(e => { e.textContent = String(k[e.dataset.kind]); });
    const items = state.none ? [] : chipList();
    renderChips(items);
    headClear.hidden = state.none || !(items.length || f.q);
    nameX.hidden = !nameInput.value;
    filters.classList.toggle('is-none', state.none);
    if (!n) renderEmpty(items.length > 0, k, label);
    jumpL.textContent = n ? `Show ${word(n, 'stay', 'stays')}` : 'Back to the results';
    phoneCount(items.length + (f.q ? 1 : 0), jumpL.textContent);
    calmOffers();
    updateJump();
    return n;
  };
  const clearAll = () => {
    inputs.forEach(i => {
      if (i.type === 'checkbox') i.checked = false;
      else if (i.type === 'radio') i.checked = i.value === '0';
    });
    maxInput.value = '';
    nameInput.value = '';
    find.value = '';
    renderFac();
    apply();
  };
  const clearAllAndSay = () => { clearAll(); focusTitle(); say(`All filters cleared, ${titleEl.textContent}`); };
  $$('[data-clear]').forEach(b => b.addEventListener('click', clearAllAndSay));
  let quietTimer = 0;
  const applyAndTell = () => {
    const n = apply();
    clearTimeout(quietTimer);
    if (!n) quietTimer = setTimeout(() => say(emptyT.textContent), 400);
  };
  inputs.forEach(i => i.addEventListener('change', applyAndTell));
  maxInput.addEventListener('input', () => {
    const v = maxInput.value.replace(/[^\d,]/g, '');
    if (v !== maxInput.value) maxInput.value = v;
    applyAndTell();
  });
  const formatMax = () => {
    const v = maxValue();
    const t = v ? v.toLocaleString('en-US') : '';
    if (maxInput.value !== t) maxInput.value = t;
  };
  maxInput.addEventListener('blur', formatMax);
  maxInput.addEventListener('change', formatMax);
  maxInput.addEventListener('keydown', e => { if (e.key === 'Enter') formatMax(); });
  nameInput.addEventListener('input', applyAndTell);
  nameInput.addEventListener('search', applyAndTell);
  nameX.addEventListener('click', () => { nameInput.value = ''; apply(); nameInput.focus(); });
  eName.addEventListener('click', () => { nameInput.value = ''; apply(); nameInput.focus({ preventScroll: true }); say(titleEl.textContent); });
  const fac = $('[data-fac]', filters);
  const find = $('[data-find]', fac);
  const showAll = $('[data-showall]', fac);
  const showAllL = $('[data-showall-l]', fac);
  const facNone = $('[data-none]', fac);
  const facOpts = $$('.sr-opt', fac);
  let facOpen = false;
  const renderFac = () => {
    const q = fold(find.value.trim());
    let shown = 0;
    facOpts.forEach(o => {
      const vis = q ? fold($('.sr-opt__l', o).textContent).includes(q) : (facOpen || !o.hasAttribute('data-more') || $('input', o).checked);
      o.hidden = !vis;
      if (vis) shown += 1;
    });
    const none = q && !shown ? 'No facility by that name' : '';
    if (facNone.textContent !== none) facNone.textContent = none;
    showAll.hidden = Boolean(q);
    showAll.setAttribute('aria-expanded', facOpen ? 'true' : 'false');
    showAllL.textContent = facOpen ? 'Show fewer' : 'Show all 29';
  };
  find.addEventListener('input', renderFac);
  showAll.addEventListener('click', () => {
    facOpen = !facOpen;
    renderFac();
    if (facOpen) { const first = facOpts.find(o => o.hasAttribute('data-more')); if (first) $('input', first).focus(); }
    else showAll.scrollIntoView({ block: 'nearest' });
  });
  const tool = $('[data-tool]');
  const sentinel = $('[data-sent]');
  const head = HEAD;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => tool.classList.toggle('is-stuck', !e.isIntersecting && e.boundingClientRect.top < head + 2),
      { rootMargin: `-${head + 1}px 0px 0px 0px` }).observe(sentinel);
  }
  jump.addEventListener('click', () => {
    titleEl.scrollIntoView({ block: 'start', behavior: reduced.matches ? 'auto' : 'smooth' });
    titleEl.focus({ preventScroll: true });
  });
  const sortB = $('#sort-b');
  $('[data-skip]').addEventListener('click', e => { e.preventDefault(); sortB.focus(); });
  const viewBtns = $$('[data-view]');
  const setView = want => {
    const v = PHONE.matches ? 'cards' : want;
    list.classList.toggle('is-rows', v === 'rows');
    viewBtns.forEach(b => b.setAttribute('aria-pressed', b.dataset.view === v ? 'true' : 'false'));
    cards.forEach(c => {
      const t = $('.sr-offer p', c);
      if (!t) return;
      if (v === 'rows') t.title = t.textContent.trim(); else t.removeAttribute('title');
    });
    calmOffers();
  };
  viewBtns.forEach(b => b.addEventListener('click', () => {
    setView(b.dataset.view);
    say(b.dataset.view === 'rows' ? 'Compact rows' : 'Cards');
  }));
  const MAX_PICKS = 3;
  const picks = [];
  const tray = $('[data-tray]');
  const avas = $('[data-avas]');
  const trayL = $('[data-tray-l]');
  const openBtn = $('[data-open-cmp]');
  const pn = $('[data-pn]');
  const renderPicks = () => {
    const full = picks.length >= MAX_PICKS;
    cards.forEach(c => {
      const b = $('[data-pick]', c);
      if (!b) return;
      const on = picks.includes(c.dataset.id);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      $('[data-pick-l]', b).textContent = on ? 'Comparing' : 'Compare';
      const use = $('use', b);
      const want = `${SPRITE}#${on ? 'i-check' : 'i-plus'}`;
      if (use.getAttribute('href') !== want) use.setAttribute('href', want);
      if (full && !on) b.setAttribute('aria-disabled', 'true'); else b.removeAttribute('aria-disabled');
    });
    tray.hidden = !picks.length;
    html.classList.toggle('has-tray', picks.length > 0);
    avas.replaceChildren(...picks.map(id => {
      const i = doc.createElement('img');
      i.alt = '';
      i.width = 28;
      i.height = 28;
      i.src = HOTELS[id].img;
      return i;
    }));
    pn.textContent = String(picks.length);
    trayL.textContent = picks.length ? `Picked to compare: ${picks.map(id => HOTELS[id].name).join(', ')}` : '';
    openBtn.setAttribute('aria-disabled', picks.length < 2 ? 'true' : 'false');
  };
  const togglePick = id => {
    const at = picks.indexOf(id);
    if (at >= 0) { picks.splice(at, 1); say(`${HOTELS[id].name} removed from compare`); }
    else if (picks.length >= MAX_PICKS) { say(`Compare takes up to ${MAX_PICKS} hotels. Remove one first.`); return; }
    else { picks.push(id); say(`${HOTELS[id].name} added to compare, ${picks.length} picked`); }
    renderPicks();
  };
  cards.forEach(c => {
    const b = $('[data-pick]', c);
    if (b) b.addEventListener('click', () => togglePick(c.dataset.id));
  });
  $('[data-pclear]').addEventListener('click', () => {
    picks.length = 0;
    renderPicks();
    const v = viewBtns.find(b => b.getAttribute('aria-pressed') === 'true') || sortB;
    v.focus({ preventScroll: true });
    say('Compare cleared');
  });
  const cmp = $('#cmp');
  const cmpBody = $('[data-cmp-body]');
  const scrim = $('.scrim');
  const ct = $('[data-ct]');
  const diff = $('[data-diff]');
  const cmpTitle = $('#cmp-t');
  const OUTSIDE = 'body > .top, body > .qtab, body > main, body > .foot, body > .askai, body > .sr-tray';
  let outside = [];
  const ROWS = [
    { l: 'Getting there', v: h => h.via },
    { l: 'Cheapest room for your party', v: h => (h.room ? h.room[0] : U), sub: h => (h.room ? h.room[1] : '') },
    { l: 'Meal plans', v: h => h.meals },
    { l: 'Customer price', v: h => money(h.price), n: h => h.price, best: 'min', tag: 'Lowest' },
    { l: 'Your cost', v: h => money(h.cost), n: h => h.cost, best: 'min', tag: 'Lowest' },
    { l: 'Your margin', v: h => money(h.margin) },
    { l: 'Offer', v: h => h.offer, none: 'No offer' },
    { l: 'Cancellation', v: h => h.cancel, n: h => h.until, best: 'max', tag: 'Latest' },
    { l: 'Who it suits', v: h => h.who },
    { l: 'Villa types', v: h => h.villas },
    ...FAC.map((f, i) => ({ l: f, yes: h => h.fac[i] })),
    { l: 'Availability', v: h => h.avail },
    { l: 'What is in the price', v: h => h.incl },
  ];
  const stars = n => {
    const s = el('span', 'sr-stars');
    s.setAttribute('role', 'img');
    s.setAttribute('aria-label', `${n}-star`);
    for (let i = 0; i < n; i += 1) s.append(icon('i-star'));
    return s;
  };
  const mark = (yes, words) => {
    const s = el('span', yes ? 'is-yes' : 'is-no');
    s.append(icon(yes ? 'i-check' : 'i-minus', 18), el('span', 'vh', words));
    return s;
  };
  const NOT_IN_WALK = 'On the hotel profile';
  const choices = new Set();
  const qtab = $('.qtab');
  const badge = $('.qtab__n', qtab);
  const renderBadge = () => {
    const n = choices.size;
    badge.hidden = !n;
    badge.textContent = String(n);
    qtab.setAttribute('aria-label', n ? `Open quotation, ${n} ${n === 1 ? 'choice' : 'choices'} added` : 'Open quotation');
  };
  const choiceBtn = (b, id) => {
    const on = choices.has(id);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    b.replaceChildren();
    if (on) b.append(icon('i-check', 18));
    b.append(on ? 'Added as a choice' : 'Add as a choice', el('span', 'vh', `: ${HOTELS[id].name}`));
  };
  const buildTable = () => {
    const hs = picks.map(id => ({ id, ...HOTELS[id] }));
    const colgroup = el('colgroup');
    colgroup.append(el('col', 'sr-ct__lab'), ...hs.map(() => el('col')));
    const thead = el('thead');
    const pr = el('tr');
    pr.append(el('td'));
    const nr = el('tr');
    const corner = el('th');
    corner.scope = 'col';
    corner.append(el('span', 'vh', 'Hotel'));
    nr.append(corner);
    hs.forEach(h => {
      const td = el('td');
      const ph = el('span', 'sr-ct__img');
      const im = doc.createElement('img');
      im.alt = '';
      im.width = 960;
      im.height = 540;
      im.src = h.img;
      ph.append(im);
      td.append(ph);
      pr.append(td);
      const th = el('th');
      th.scope = 'col';
      th.append(el('span', 'sr-ct__name', h.name), stars(h.stars));
      nr.append(th);
    });
    thead.append(pr, nr);
    const tbody = el('tbody');
    ROWS.forEach(r => {
      const tr = el('tr');
      const th = el('th', '', r.l);
      th.scope = 'row';
      tr.append(th);
      let best = hs.map(() => false);
      if (r.best) {
        const ns = hs.map(r.n);
        const have = ns.filter(v => v > 0);
        if (new Set(ns).size > 1 && have.length) {
          const top = r.best === 'min' ? Math.min(...have) : Math.max(...have);
          best = ns.map(v => v === top);
        }
      }
      const keys = hs.map((h, i) => {
        const td = el('td');
        let key;
        if (r.yes) {
          const y = r.yes(h);
          key = String(y);
          if (y === U) td.append(el('span', 'sr-ct__none', NOT_IN_WALK));
          else td.append(mark(Boolean(y), y ? 'Yes' : 'No'));
        } else {
          const v = r.v(h);
          const s = r.sub ? r.sub(h) : '';
          key = `${v}|${s}`;
          if (v === U) td.append(el('span', 'sr-ct__none', NOT_IN_WALK));
          else if (v) {
            td.append(v);
            if (best[i]) td.append(el('span', 'sr-tag', r.tag));
            if (s) td.append(el('span', 'sr-ct__sub', s));
          } else td.append(el('span', 'sr-ct__none', r.none || 'Not listed'));
        }
        tr.append(td);
        return key;
      });
      if (keys.every(k => k === keys[0])) tr.classList.add('is-same');
      tbody.append(tr);
    });
    const acts = el('tr');
    const ath = el('th');
    ath.scope = 'row';
    ath.append(el('span', 'vh', 'Actions'));
    acts.append(ath);
    hs.forEach(h => {
      const td = el('td');
      const box = el('div', 'sr-ct__act');
      const a = el('a', 'sr-btn sr-btn--ink');
      a.href = '#';
      a.append('Choose a room', el('span', 'vh', `: ${h.name}`));
      const add = el('button', 'sr-btn');
      add.type = 'button';
      choiceBtn(add, h.id);
      add.addEventListener('click', () => {
        const had = choices.has(h.id);
        if (had) choices.delete(h.id); else choices.add(h.id);
        choiceBtn(add, h.id);
        renderBadge();
        say(had ? `${h.name} removed from the quotation choices` : `${h.name} added to the quotation as a choice`);
      });
      const rm = el('button', 'sr-link');
      rm.type = 'button';
      rm.append('Remove from compare', el('span', 'vh', `: ${h.name}`));
      rm.addEventListener('click', () => {
        togglePick(h.id);
        if (picks.length < 2) closeCmp();
        else { fill(); cmpTitle.focus({ preventScroll: true }); }
      });
      box.append(a, add, rm);
      td.append(box);
      acts.append(td);
    });
    tbody.append(acts);
    ct.replaceChildren(colgroup, thead, tbody);
  };
  const fill = () => {
    buildTable();
    ct.classList.toggle('is-diff', diff.checked);
    cmp.style.setProperty('--cmp-w', `${Math.min(1080, 16 + 200 + picks.length * 320)}px`);
    cmp.style.setProperty('--cmp-n', String(picks.length));
  };
  let cmpOpen = false;
  let cmpOpener = null;
  let cmpOpenedAt = 0;
  const openCmp = opener => {
    if (picks.length < 2) { say('Pick at least two hotels to compare'); return; }
    closePop(false);
    fill();
    cmpBody.scrollTop = 0;
    cmpOpener = opener || openBtn;
    outside = $$(OUTSIDE);
    outside.forEach(e => { e.inert = true; });
    html.style.setProperty('--sbw', `${Math.max(0, innerWidth - html.clientWidth)}px`);
    html.classList.add('is-locked');
    scrim.classList.add('is-open');
    cmp.classList.add('is-open');
    cmpOpen = true;
    cmpOpenedAt = performance.now();
    cmpTitle.focus({ preventScroll: true });
  };
  const closeCmp = () => {
    if (!cmpOpen) return;
    cmpOpen = false;
    cmp.classList.remove('is-open');
    scrim.classList.remove('is-open');
    outside.forEach(e => { e.inert = false; });
    outside = [];
    html.classList.remove('is-locked');
    const back = cmpOpener;
    cmpOpener = null;
    if (back && back.isConnected) back.focus({ preventScroll: true });
  };
  openBtn.addEventListener('click', () => {
    if (isOff(openBtn)) { say('Pick one more hotel to compare'); return; }
    openCmp(openBtn);
  });
  $$('[data-close]').forEach(b => b.addEventListener('click', closeCmp));
  diff.addEventListener('change', () => {
    ct.classList.toggle('is-diff', diff.checked);
    say(diff.checked ? 'Showing only the rows that differ' : 'Showing every row');
  });
  cmp.addEventListener('click', e => {
    if (performance.now() - cmpOpenedAt < 350 && e.detail > 1) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
  const top = $('.sr-top');
  const form = $('.search', top);
  const fWhere = $('#f-where');
  const fGuests = $('#f-guests');
  const fNat = $('#f-nat');
  const popWhere = $('#pop-where');
  const popGuests = $('#pop-guests');
  const popNat = $('#pop-nat');
  const popSort = $('#pop-sort');
  let open = null;
  const place = (pop, trigger) => {
    if (pop === popSort) return;
    if (PHONE.matches) { pop.style.left = ''; pop.style.top = ''; return; }
    const T = top.getBoundingClientRect();
    const F = form.getBoundingClientRect();
    const R = trigger.getBoundingClientRect();
    const w = pop.offsetWidth;
    const want = pop === popGuests ? R.right - T.left - w : R.left - T.left;
    const left = Math.max(F.left - T.left, Math.min(want, F.right - T.left - w));
    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(R.bottom - T.top + 8)}px`;
  };
  const openPop = (pop, trigger, focusEl) => {
    if (open && open.pop !== pop) closePop(false);
    place(pop, trigger);
    pop.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    open = { pop, trigger };
    const sh = sheets();
    if (sh) sh.open(pop, { opener: trigger, focus: focusEl, onClose: () => { if (open && open.pop === pop) closePop(false); } });
    else if (focusEl) focusEl.focus({ preventScroll: true });
  };
  const closePop = (focusBack = true) => {
    if (!open) return;
    const { pop, trigger } = open;
    open = null;
    pop.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    const sh = window.AadhaShell && window.AadhaShell.sheet;
    if (sh && sh.isOpen(pop)) sh.close(pop, { returnFocus: false });
    if (focusBack) trigger.focus({ preventScroll: true });
  };
  doc.addEventListener('pointerdown', e => {
    if (!open || sheets() || open.pop.contains(e.target) || open.trigger.contains(e.target)) return;
    const { trigger } = open;
    closePop(false);
    setTimeout(() => {
      const a = doc.activeElement;
      if (!a || a === doc.body || a === html) trigger.focus({ preventScroll: true });
    }, 0);
  });
  [popWhere, popGuests, popNat, popSort].forEach(pop => pop.addEventListener('focusout', e => {
    const to = e.relatedTarget;
    if (open && open.pop === pop && to && !pop.contains(to) && to !== open.trigger) closePop(false);
  }));
  const focusables = root => $$('a[href], button, input, [tabindex]', root)
    .filter(x => x.tabIndex >= 0 && !x.disabled && x.getClientRects().length && getComputedStyle(x).visibility !== 'hidden');
  [popWhere, popGuests, popNat].forEach(pop => pop.addEventListener('keydown', e => {
    if (e.key !== 'Tab' || !open || open.pop !== pop || sheets()) return;
    const f = focusables(pop);
    const a = doc.activeElement;
    if (e.shiftKey && (a === pop || a === f[0])) { e.preventDefault(); closePop(true); }
    else if (!e.shiftKey && a === f[f.length - 1]) {
      e.preventDefault();
      const trigger = open.trigger;
      closePop(false);
      const all = focusables(form);
      (all[all.indexOf(trigger) + 1] || trigger).focus();
    }
  }));
  addEventListener('resize', () => { if (open) place(open.pop, open.trigger); calmOffers(); updateJump(); });
  if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(() => { if (open) place(open.pop, open.trigger); calmOffers(); });
  const hl = (text, q) => {
    const frag = doc.createDocumentFragment();
    if (!q) { frag.append(text); return frag; }
    const lo = fold(text);
    let i = 0;
    let j = lo.indexOf(q);
    while (j !== -1) {
      if (j > i) frag.append(text.slice(i, j));
      frag.append(el('mark', '', text.slice(j, j + q.length)));
      i = j + q.length;
      j = lo.indexOf(q, i);
    }
    if (i < text.length) frag.append(text.slice(i));
    return frag;
  };
  const group = (id, label, count, items) => {
    const g = el('div');
    g.setAttribute('role', 'group');
    g.setAttribute('aria-labelledby', id);
    const h = el('p', 'sr-grp');
    h.id = id;
    h.setAttribute('role', 'presentation');
    h.append(label);
    if (count != null) h.append(el('span', 'sr-grp__n', String(count)));
    g.append(h, ...items);
    return g;
  };
  const keepInView = (row, box) => {
    const b = box.getBoundingClientRect();
    const r = row.getBoundingClientRect();
    if (r.top < b.top) box.scrollTop -= b.top - r.top + 4;
    else if (r.bottom > b.bottom) box.scrollTop += r.bottom - b.bottom + 4;
  };
  const comboList = (input, listbox, render, pick) => {
    const s = { items: [], active: -1 };
    let sayTimer = 0;
    const setActive = i => {
      s.active = i;
      s.items.forEach((it, j) => it.o.classList.toggle('is-active', j === i));
      if (i >= 0 && s.items[i]) {
        input.setAttribute('aria-activedescendant', s.items[i].o.id);
        const box = s.items[i].o.closest('.sr-scroll') || listbox;
        keepInView(s.items[i].o, box);
        if (box !== listbox) keepInView(s.items[i].o, listbox);
      } else input.removeAttribute('aria-activedescendant');
    };
    const refresh = (opts = {}) => {
      const q = fold(input.value.trim());
      const keepTop = listbox.scrollTop;
      s.items = [];
      const add = (o, value) => { o.dataset.i = String(s.items.length); s.items.push({ o, value }); return o; };
      const { blocks, start } = render(q, add);
      listbox.replaceChildren(...blocks);
      listbox.classList.toggle('is-q', Boolean(q));
      if (opts.keep != null) {
        listbox.scrollTop = keepTop;
        setActive(Math.min(opts.keep, s.items.length - 1));
      } else {
        listbox.scrollTop = 0;
        setActive(s.items.length ? Math.max(0, start || 0) : -1);
      }
    };
    const results = () => s.items.filter(it => typeof it.value === 'string' || (!it.value.expand && it.value.kind !== 'term')).length;
    input.addEventListener('input', () => {
      refresh();
      listbox.classList.add('is-kb');
      clearTimeout(sayTimer);
      sayTimer = setTimeout(() => { const n = results(); say(n ? word(n, 'match', 'matches') : 'No matches'); }, 300);
    });
    input.addEventListener('keydown', e => {
      const n = s.items.length;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        listbox.classList.add('is-kb');
        if (n) setActive((s.active + (e.key === 'ArrowDown' ? 1 : -1) + n) % n);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (s.active >= 0) pick(s.items[s.active].value, s.active);
      }
    });
    input.addEventListener('blur', () => listbox.classList.remove('is-kb'));
    listbox.addEventListener('mousedown', e => e.preventDefault());
    listbox.addEventListener('click', e => {
      const o = e.target.closest('[role="option"]');
      if (o) pick(s.items[Number(o.dataset.i)].value, Number(o.dataset.i));
    });
    listbox.addEventListener('mousemove', e => {
      listbox.classList.remove('is-kb');
      const o = e.target.closest('[role="option"]');
      if (o && Number(o.dataset.i) !== s.active) setActive(Number(o.dataset.i));
    });
    return { refresh };
  };
  const optionRow = (id, ic, title, hint, q, selected, extra) => {
    const o = el('div', 'sr-li');
    o.id = id;
    o.setAttribute('role', 'option');
    o.setAttribute('aria-selected', selected ? 'true' : 'false');
    if (ic) o.append(icon(ic));
    const tx = el('span', 'sr-li__txt');
    const t = el('span', 'sr-li__t');
    t.append(hl(title, q));
    tx.append(t);
    if (hint) { const h = el('span', 'sr-li__h'); h.append(hl(hint, q)); tx.append(h); }
    o.append(tx);
    if (extra) o.append(extra);
    if (selected) { const ck = icon('i-check', 18); ck.classList.add('sr-li__ck'); o.append(ck); }
    return o;
  };
  const staysTag = n => el('span', 'sr-li__n', word(n, 'stay', 'stays'));
  const wq = $('[data-wq]', popWhere);
  const wlist = $('[data-wlist]', popWhere);
  const fieldText = f => [$('[data-v]', f), $('[data-h]', f)];
  const wordStart = (text, q) => {
    const t = fold(text);
    for (let i = t.indexOf(q); i !== -1; i = t.indexOf(q, i + 1)) if (i === 0 || /[\s,(&+/-]/.test(t[i - 1])) return true;
    return false;
  };
  const rank = (q, first, second, third) => {
    if (wordStart(first, q)) return 0;
    if (fold(first).includes(q)) return 1;
    if (second && wordStart(second, q)) return 2;
    if (second && fold(second).includes(q)) return 3;
    if (third && q.length > 2 && fold(third).includes(q)) return 4;
    return -1;
  };
  const ranked = (arr, fn) => arr.map((x, i) => ({ x, r: fn(x), i })).filter(o => o.r >= 0).sort((a, b) => a.r - b.r || a.i - b.i).map(o => o.x);
  const SHOW = 5;
  const whereOpen = new Set();
  let wherePick = ANYWHERE;
  wq.addEventListener('input', () => whereOpen.clear());
  const where = comboList(wq, wlist, (q, add) => {
    const blocks = [];
    let k = 0;
    const placeRow = (p, qq) => add(optionRow(`w${k++}`, p.kind === 'country' ? 'i-globe' : p.kind === 'atoll' ? 'i-waves' : 'i-pin',
      p.name, placeHint(p, Boolean(qq)), qq, !qq && wherePick.id === p.id, staysTag(placeN(p))), placePick(p));
    if (!q) {
      blocks.push(add(optionRow(`w${k++}`, 'i-globe', 'Anywhere', 'Every contracted destination', '', wherePick.id === 'any'), ANYWHERE));
      blocks.push(group('wg0', 'Maldives', null, ['mv', 'maafushi', 'kanifushi', 'coral', 'azure'].map(id => placeRow(PL[id], ''))));
      blocks.push(group('wg1', 'India', null, [placeRow(PL.mumbai, '')]));
      return { blocks, start: 0 };
    }
    const raw = wq.value.trim();
    const ds = ranked(PLACES.filter(p => p.kind !== 'country' || q.length > 2),
      p => p.kind === 'atoll' ? rank(q, p.name) : rank(q, p.name, p.sub, p.kind === 'country' ? '' : p.country));
    const ss = ranked(STAYS, ([n, pl]) => rank(q, n, pl));
    const xs = ranked(XPS, ([n, op]) => rank(q, n, op));
    const found = ds.length + ss.length + xs.length;
    const termRow = q.length > 2 || !found;
    if (termRow) blocks.push(add(optionRow(`w${k++}`, 'i-search', `Search for “${raw}”`, 'Search term', '', false), termPick('term', raw, 'Search term')));
    if (!found) blocks.push(el('p', 'sr-nores', 'No destination, stay or experience by that name'));
    const section = (gid, label, noun, rows, mk) => {
      if (!rows.length) return;
      const all = whereOpen.has(gid) || rows.length <= SHOW + 1;
      const items = (all ? rows : rows.slice(0, SHOW)).map(mk);
      if (!all) {
        const more = add(optionRow(`w${k++}`, 'i-down', `Show all ${rows.length} ${noun}`, '', '', false), { expand: gid });
        more.classList.add('sr-li--more');
        items.push(more);
      }
      blocks.push(group(gid, label, rows.length, items));
    };
    section('wgd', 'Destinations', 'destinations', ds, p => placeRow(p, q));
    section('wgs', 'Stays', 'stays', ss, ([n, pl]) => add(optionRow(`w${k++}`, 'i-bed', n, pl, q, false), termPick('stay', n, pl)));
    section('wgx', 'Experiences', 'experiences', xs, ([n, op]) => add(optionRow(`w${k++}`, 'i-compass', n, op, q, false), termPick('xp', n, op)));
    return { blocks, start: termRow && found ? 1 : 0 };
  }, (v, i) => {
    if (v.expand) { whereOpen.add(v.expand); where.refresh({ keep: i }); return; }
    setWhere(v);
    closePop(true);
    say(`${v.v} picked`);
  });
  const setWhere = p => {
    wherePick = p;
    const [fv, fh] = fieldText(fWhere);
    fv.textContent = p.v;
    fh.textContent = p.h;
    fv.title = p.v;
    fh.title = p.h;
  };
  const openWhere = (q, kb) => {
    wq.value = q || '';
    whereOpen.clear();
    where.refresh();
    wlist.classList.toggle('is-kb', Boolean(kb));
    openPop(popWhere, fWhere, wq);
    wq.setSelectionRange(wq.value.length, wq.value.length);
  };
  fWhere.addEventListener('click', e => { if (open && open.pop === popWhere) closePop(true); else openWhere('', e.detail === 0); });
  const split = $('[data-split]', popWhere);
  split.addEventListener('click', () => {
    const on = split.getAttribute('aria-checked') !== 'true';
    split.setAttribute('aria-checked', on ? 'true' : 'false');
  });
  const party = { rooms: 1, adults: 2, children: 0 };
  const LIMIT = { rooms: [1, 5], adults: [1, 12], children: [0, 6] };
  const occ = $$('input[name="occ"]', popGuests);
  const WORDS = { rooms: ['room', 'rooms'], adults: ['adult', 'adults'], children: ['child', 'children'] };
  const renderGuests = () => {
    Object.keys(party).forEach(k => {
      $(`[data-gv="${k}"]`, popGuests).textContent = String(party[k]);
      $(`[data-gl="${k}"]`, popGuests).textContent = ` ${party[k] === 1 ? WORDS[k][0] : WORDS[k][1]}`;
      const lo = k === 'adults' ? Math.max(LIMIT.adults[0], party.rooms) : LIMIT[k][0];
      const hi = k === 'rooms' ? Math.min(LIMIT.rooms[1], party.adults) : LIMIT[k][1];
      $$(`[data-g="${k}"]`, popGuests).forEach(b => setOff(b, Number(b.dataset.d) < 0 ? party[k] <= lo : party[k] >= hi));
    });
    const [fv, fh] = fieldText(fGuests);
    fv.textContent = `${word(party.rooms, 'room', 'rooms')} · ${word(party.adults, 'adult', 'adults')}`;
    const kids = party.children ? word(party.children, 'child', 'children') : 'No children';
    const o = (occ.find(i => i.checked) || {}).value;
    const full = o ? `${kids} · ${o}` : kids;
    fh.textContent = full;
    if (o && !party.children && fh.scrollWidth > fh.clientWidth) fh.textContent = o;
    fh.title = full;
  };
  const setOcc = v => { occ.forEach(i => { i.checked = i.value === v; }); renderGuests(); };
  $$('[data-g]', popGuests).forEach(b => b.addEventListener('click', () => {
    if (isOff(b)) return;
    const k = b.dataset.g;
    party[k] += Number(b.dataset.d);
    renderGuests();
    say(word(party[k], WORDS[k][0], WORDS[k][1]));
  }));
  occ.forEach(i => i.addEventListener('change', renderGuests));
  $('[data-done]', popGuests).addEventListener('click', () => closePop(true));
  const openGuests = () => {
    renderGuests();
    openPop(popGuests, fGuests, $$('.sr-sbtn', popGuests).find(b => !isOff(b)));
  };
  fGuests.addEventListener('click', () => { if (open && open.pop === popGuests) closePop(true); else openGuests(); });
  const nq = $('[data-nq]', popNat);
  const nlist = $('[data-nlist]', popNat);
  let natValue = 'India';
  const setNat = v => {
    natValue = v;
    const fv = fieldText(fNat)[0];
    fv.textContent = v;
    fv.title = v;
    if (SHORT[v] && fv.scrollWidth > fv.clientWidth) fv.textContent = SHORT[v];
  };
  const nat = comboList(nq, nlist, (q, add) => {
    const blocks = [];
    let k = 0;
    let start = -1;
    const row = name => {
      const o = add(optionRow(`n${k++}`, '', name, '', q, name === natValue), name);
      o.classList.add('sr-li--c');
      if (name === natValue && start < 0) start = Number(o.dataset.i);
      return o;
    };
    const fr = FREQUENT.filter(n => fold(n).includes(q));
    const all = COUNTRIES.filter(n => fold(n).includes(q));
    if (fr.length) blocks.push(group('ng0', 'Frequent', null, fr.map(row)));
    if (all.length) {
      const g = group('ng1', 'All countries', null, []);
      const box = el('div', 'sr-scroll');
      box.append(...all.map(row));
      g.append(box);
      blocks.push(g);
    }
    if (!blocks.length) blocks.push(el('p', 'sr-nores', `No country matches “${nq.value.trim()}”`));
    return { blocks, start };
  }, v => {
    setNat(v);
    closePop(true);
    say(`Guest nationality: ${v}`);
  });
  const openNat = kb => {
    nq.value = '';
    nat.refresh();
    nlist.classList.toggle('is-kb', Boolean(kb));
    openPop(popNat, fNat, nq);
  };
  fNat.addEventListener('click', e => { if (open && open.pop === popNat) closePop(true); else openNat(e.detail === 0); });
  let fieldName = '';
  const renderSub = () => {
    const who = [word(party.rooms, 'room', 'rooms'), word(party.adults, 'adult', 'adults')];
    if (party.children) who.push(word(party.children, 'child', 'children'));
    subEl.textContent = `Prices for 3 nights, ${who.join(', ')}, guests from ${withThe(natValue)}. Customer price first, your margin under it.`;
  };
  const runSearch = () => {
    const p = wherePick;
    state.none = !state.dates.covered;
    const prevDests = applied && applied.dests ? applied.dests : [];
    inputs.forEach(i => { if (i.name === 'dest' && (p.dests || prevDests.includes(i.value))) i.checked = false; });
    if (p.dests) { if (!state.none) p.dests.forEach(d => tick('dest', d)); state.where = { label: p.title, dests: p.dests }; }
    else state.where = null;
    if (p.term) { nameInput.value = p.term; fieldName = p.term; }
    else if (fieldName && nameInput.value.trim() === fieldName) { nameInput.value = ''; fieldName = ''; }
    applied = p;
    renderSub();
    apply();
    focusTitle();
    say(titleEl.textContent);
  };
  let applied = null;
  const syncField = () => {
    if (state.none) return;
    const shown = applied !== null && wherePick.id === applied.id;
    const toAnywhere = () => { setWhere(ANYWHERE); applied = ANYWHERE; };
    if (fieldName) {
      const v = nameInput.value.trim();
      if (v !== fieldName) {
        if (shown && applied.term && v) { applied = termPick('term', v, 'Search term'); setWhere(applied); fieldName = v; }
        else { if (shown && applied.term) toAnywhere(); fieldName = ''; }
      }
    }
    if (shown && applied.dests && state.where && !inputs.some(i => i.name === 'dest' && i.checked && applied.dests.includes(i.value))) {
      state.where = null;
      toAnywhere();
    }
  };
  form.addEventListener('submit', e => {
    e.preventDefault();
    closePop(false);
    runSearch();
  });
  form.addEventListener('search:clear', () => {
    setWhere(ANYWHERE);
    Object.assign(party, { rooms: 1, adults: 2, children: 0 });
    setOcc('');
    setNat('India');
    setDates(DATES.jan);
    dateTiles.forEach(t => t.classList.remove('is-ask'));
  });
  const dateTiles = $$('.f', form).slice(1, 3);
  const setDates = d => {
    const [fIn, fOut] = dateTiles;
    state.dates = d;
    $('.f__v', fIn).textContent = d.in[0];
    $('.f__h', fIn).textContent = d.in[1];
    $('.f__v', fOut).textContent = d.out[0];
    $('.f__h', fOut).replaceChildren(`${d.out[1]} · `, el('strong', '', '3 nights'));
  };
  const askDates = () => {
    const [fIn] = dateTiles;
    dateTiles.forEach(t => t.classList.add('is-ask'));
    fIn.scrollIntoView({ block: 'nearest', behavior: reduced.matches ? 'auto' : 'smooth' });
    fIn.focus({ preventScroll: true });
    say('Pick other dates, then Search');
  };
  dateTiles.forEach(t => t.addEventListener('focusout', e => {
    if (!dateTiles.includes(e.relatedTarget)) dateTiles.forEach(x => x.classList.remove('is-ask'));
  }));
  eAny.addEventListener('click', () => { setWhere(ANYWHERE); runSearch(); });
  eDates.addEventListener('click', askDates);
  const sortL = $('[data-sortl]', popSort);
  const sortOpts = $$('[role="option"]', sortL);
  const sortV = $('#sort-v');
  let sActive = 0;
  const setSActive = i => {
    sActive = i;
    sortOpts.forEach((o, j) => o.classList.toggle('is-active', j === i));
    sortL.setAttribute('aria-activedescendant', sortOpts[i].id);
  };
  const openSort = () => {
    setSActive(Math.max(0, sortOpts.findIndex(o => o.getAttribute('aria-selected') === 'true')));
    openPop(popSort, sortB, sortL);
  };
  const pickSort = i => {
    const o = sortOpts[i];
    sortOpts.forEach(x => x.setAttribute('aria-selected', x === o ? 'true' : 'false'));
    state.sort = o.dataset.sort;
    sortV.textContent = $('span', o).textContent;
    closePop(true);
    apply();
    say(`Sorted by ${sortV.textContent.toLowerCase()}`);
  };
  sortB.addEventListener('click', () => { if (open && open.pop === popSort) closePop(true); else openSort(); });
  sortB.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); openSort(); }
  });
  sortL.addEventListener('keydown', e => {
    const n = sortOpts.length;
    const to = { ArrowDown: (sActive + 1) % n, ArrowUp: (sActive - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (to !== undefined) { e.preventDefault(); setSActive(to); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pickSort(sActive); }
    else if (e.key === 'Tab' && !sheets()) closePop(false);
  });
  sortL.addEventListener('mousedown', e => e.preventDefault());
  sortOpts.forEach((o, i) => {
    o.addEventListener('click', () => pickSort(i));
    o.addEventListener('mousemove', () => { if (sActive !== i) setSActive(i); });
  });
  doc.addEventListener('keydown', e => {
    if (cmpOpen) {
      if (e.key === 'Escape') { e.preventDefault(); closeCmp(); return; }
      if (e.key !== 'Tab') return;
      const f = $$('a[href], button, input, [tabindex]', cmp)
        .filter(x => x.tabIndex >= 0 && !x.disabled && x.getClientRects().length && getComputedStyle(x).visibility !== 'hidden');
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      const a = doc.activeElement;
      if (!cmp.contains(a) || (e.shiftKey && (a === first || a === cmpTitle)) || (!e.shiftKey && a === last)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      }
      return;
    }
    if (e.key === 'Escape' && open) { e.preventDefault(); closePop(true); }
  });
  const adding = $('[data-adding]');
  const quoteNote = $('[data-quote-note]');
  const setAdding = on => {
    adding.hidden = !on;
    if (on) quoteNote.hidden = true;
    setOcc(on ? 'Honeymoon' : '');
    calmOffers();
  };
  $('[data-stop]', adding).addEventListener('click', () => {
    setAdding(false);
    focusTitle();
    say('Stopped adding a hotel. Nothing on the quotation changed.');
  });
  const SPRITE5 = `${SPRITE.split('?')[0]}?v=5`;
  const icon5 = (id, size) => {
    const s = icon(id, size);
    s.firstChild.setAttribute('href', `${SPRITE5}#${id}`);
    return s;
  };
  const sbox = $('.sr-sbox');
  const sortW = $('.sr-sortw');
  const phone = { built: false, undo: [], fbtn: null };
  var fbtnN = null;
  var fbtnEl = null;
  var footBtn = null;
  let uid = 0;
  function phoneCount(n, label) {
    if (fbtnN) { fbtnN.textContent = String(n); fbtnN.hidden = !n; }
    if (fbtnEl) {
      if (n) fbtnEl.setAttribute('aria-label', `Filters, ${n} on`);
      else fbtnEl.removeAttribute('aria-label');
    }
    if (footBtn && footBtn.textContent !== label) footBtn.textContent = label;
  }
  const closeBtn = () => {
    const x = el('button', 'sheet__x phone-only');
    x.type = 'button';
    x.setAttribute('data-sheet-close', '');
    x.setAttribute('aria-label', 'Close');
    x.append(icon5('i-close'));
    return x;
  };
  const sheetHead = (title, grab) => {
    const h = el('div', 'sheet__head phone-only');
    if (grab) { const g = el('span', 'sheet__grab'); g.setAttribute('aria-hidden', 'true'); h.append(g); }
    const t = el('h2', 'sheet__title', title);
    t.id = `sr-sheet-${++uid}`;
    h.append(closeBtn(), t);
    return { head: h, title: t };
  };
  function openFilters() {
    const sh = sheets();
    if (!sh || !phone.fbtn) return;
    closePop(false);
    sh.open(filters, { opener: phone.fbtn });
  }
  const showResults = () => {
    const sh = window.AadhaShell && window.AadhaShell.sheet;
    if (sh) sh.close(filters, { returnFocus: false });
    titleEl.scrollIntoView({ block: 'start' });
    titleEl.focus({ preventScroll: true });
  };
  const buildPhone = () => {
    if (phone.built) return;
    phone.built = true;
    const undo = phone.undo;
    const attrs = (node, map) => {
      const before = Object.keys(map).map(k => [k, node.getAttribute(k)]);
      Object.entries(map).forEach(([k, v]) => node.setAttribute(k, v));
      undo.push(() => before.forEach(([k, v]) => (v === null ? node.removeAttribute(k) : node.setAttribute(k, v))));
    };
    const classes = (node, ...cls) => { node.classList.add(...cls); undo.push(() => node.classList.remove(...cls, 'is-open')); };
    const fb = el('button', 'sr-fbtn phone-only');
    fb.type = 'button';
    fbtnN = el('span', 'sr-fbtn__n');
    fbtnN.hidden = true;
    fb.append(icon5('i-filter', 18), el('span', '', 'Filters'), fbtnN);
    fb.addEventListener('click', openFilters);
    tool.prepend(fb);
    phone.fbtn = fb;
    fbtnEl = fb;
    undo.push(() => { fb.remove(); fbtnN = null; fbtnEl = null; phone.fbtn = null; });
    attrs(filters, { id: filters.id || 'filters-sheet', role: 'dialog', 'aria-modal': 'true' });
    attrs(fb, { 'aria-haspopup': 'dialog', 'aria-expanded': 'false', 'aria-controls': filters.id });
    classes(filters, 'sheet', 'sheet--full');
    const fhead = $('.sr-fhead', filters);
    classes(fhead, 'sheet__head');
    const fx = closeBtn();
    fhead.prepend(fx);
    const nameSlot = el('div', 'sr-fname phone-only');
    fhead.after(nameSlot);
    nameSlot.append(sbox);
    const foot = el('div', 'sheet__foot phone-only');
    footBtn = el('button', 'sheet__cta', jumpL.textContent);
    footBtn.type = 'button';
    footBtn.addEventListener('click', showResults);
    foot.append(footBtn);
    filters.append(foot);
    undo.push(() => { fx.remove(); sortW.after(sbox); nameSlot.remove(); foot.remove(); footBtn = null; });
    const sIc = icon5('i-sort', 18);
    sIc.classList.add('sr-sel__ic');
    const sLab = el('span', 'sr-sel__l', 'Sort');
    sLab.setAttribute('aria-hidden', 'true');
    sortB.prepend(sIc, sLab);
    undo.push(() => { sIc.remove(); sLab.remove(); });
    attrs(sortB, { 'aria-haspopup': 'dialog' });
    const sh = sheetHead('Sort', true);
    classes(popSort, 'sheet', 'sheet--bottom');
    attrs(popSort, { role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': sh.title.id });
    popSort.prepend(sh.head);
    undo.push(() => sh.head.remove());
    [[popWhere, fWhere], [popGuests, fGuests], [popNat, fNat]].forEach(([pop, field]) => {
      const h = sheetHead($('.f__l span', field).textContent.trim(), false);
      classes(pop, 'sheet', 'sheet--full');
      attrs(pop, { 'aria-modal': 'true' });
      pop.prepend(h.head);
      undo.push(() => h.head.remove());
    });
    classes($('.sr-pop__foot', popGuests), 'sheet__foot');
    const trayHome = tray.parentElement;
    const trayNext = tray.nextSibling;
    doc.body.append(tray);
    undo.push(() => trayHome.insertBefore(tray, trayNext));
    if (list.classList.contains('is-rows')) setView('cards');
    apply();
  };
  const teardownPhone = () => {
    if (!phone.built) return;
    if (window.AadhaShell) window.AadhaShell.sheet.closeAll();
    closePop(false);
    phone.undo.reverse().forEach(f => f());
    phone.undo = [];
    phone.built = false;
    apply();
  };
  PHONE.addEventListener('change', () => (PHONE.matches ? buildPhone() : teardownPhone()));
  doc.addEventListener('sheet:open', e => {
    if (e.target instanceof Element && e.target.contains(form)) { renderGuests(); setNat(natValue); }
  });
  const STATES = /^(rows|picks|compare|adding|quote-open|empty|none|filtered|where(=.*)?|guests|nat|sort|filters)$/;
  const reset = () => {
    closePop(false);
    closeCmp();
    if (window.AadhaShell) window.AadhaShell.sheet.closeAll();
    picks.length = 0;
    renderPicks();
    inputs.forEach(i => {
      if (i.type === 'checkbox') i.checked = false;
      else if (i.type === 'radio' && i.name === 'stars') i.checked = i.value === '0';
    });
    maxInput.value = '';
    nameInput.value = '';
    fieldName = '';
    find.value = '';
    facOpen = false;
    renderFac();
    state.sort = 'price';
    sortOpts.forEach(x => x.setAttribute('aria-selected', x.dataset.sort === 'price' ? 'true' : 'false'));
    sortV.textContent = 'Lowest price';
    setView('cards');
    state.none = false;
    state.where = null;
    setWhere(ANYWHERE);
    applied = null;
    setDates(DATES.jan);
    dateTiles.forEach(t => t.classList.remove('is-ask'));
    Object.assign(party, { rooms: 1, adults: 2, children: 0 });
    setAdding(false);
    setNat('India');
    renderSub();
    quoteNote.hidden = true;
    apply();
  };
  const readHash = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch (e) { return null; } };
  const applyHash = first => {
    const h = readHash();
    if (h === null || (h && !STATES.test(h))) return;
    if (!first) reset();
    if (!h) return;
    if (h === 'rows') setView('rows');
    else if (h === 'picks' || h === 'compare') {
      picks.push('sandbar', 'juhu');
      renderPicks();
      if (h === 'compare') openCmp(openBtn);
    } else if (h === 'adding') setAdding(true);
    else if (h === 'quote-open') { quoteNote.hidden = false; calmOffers(); }
    else if (h === 'empty') { nameInput.value = 'Palm Grove'; apply(); }
    else if (h === 'none') {
      setDates(DATES.jun);
      setWhere(placePick(PL.mumbai));
      applied = wherePick;
      state.none = true;
      state.where = { label: 'Mumbai', dests: PL.mumbai.dests };
      apply();
    } else if (h === 'filtered') { tick('dest', 'maafushi'); tick('book', 'free'); apply(); }
    else if (h === 'where') openWhere('', true);
    else if (h.startsWith('where=')) openWhere(h.slice(6), true);
    else if (h === 'guests') openGuests();
    else if (h === 'nat') openNat(true);
    else if (h === 'sort') openSort();
    else if (h === 'filters') openFilters();
  };
  const probe = $('.top .iconbtn use');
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
  const start = async () => {
    if (!(await spriteReady())) repaintIcons();
    applyHash(true);
    calmOffers();
  };
  renderFac();
  renderPicks();
  renderGuests();
  setWhere(ANYWHERE);
  setNat(natValue);
  renderSub();
  if (PHONE.matches) buildPhone();
  apply();
  addEventListener('hashchange', () => applyHash(false));
  if (doc.readyState === 'complete') start();
  else addEventListener('load', start, { once: true });
})();
