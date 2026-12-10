{
const app = document.getElementById('app'), live = document.getElementById('live');
const KEY = 'handy-receipt';
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const $ = id => document.getElementById(id);
const say = (id, msg) => { const el = $(id); if (el) el.textContent = msg; };
const slotText = s => `${s.day}, ${s.time}`;

const svg = d => `<svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICONS = {
  plumbing: svg('<path d="M4 9h9a4 4 0 0 1 4 4v1"/><path d="M8 9V5h4v4"/><path d="M6 5h8"/><path d="M17 17.5c0 1.2-.8 2-1.5 2s-1.5-.8-1.5-2 1.5-3 1.5-3 1.5 1.8 1.5 3z"/>'),
  electrical: svg('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'),
  painting: svg('<rect x="3" y="3" width="15" height="6" rx="1.5"/><path d="M18 6h3v6h-9v3"/><rect x="10" y="15" width="4" height="7" rx="1"/>'),
  carpentry: svg('<path d="M3 21 13 11"/><path d="M11 5l4-2 6 6-2 4-3-1-3 3-4-4 3-3z"/>'),
  assembly: svg('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>'),
  other: svg('<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>'),
};
const SAMPLES = {
  sink: ['images/sample-sink.svg', 'Sink with the old tap'],
  cupboard: ['images/sample-cupboard.svg', 'Cupboard under the sink'],
  wall: ['images/sample-wall.svg', 'Wall to paint'],
};

const fresh = () => ({ step: 1, cat: '', job: '', desc: '', hood: '', timing: '', photos: [], m: {}, unknown: {},
  req: null, quotes: [], shown: 0, sort: 'arrival', pick: '', slot: '', receipt: null, sumOpen: false, at: 0 });
let S = fresh(), timers = [], pid = 0;
try {
  const rc = JSON.parse(localStorage.getItem(KEY));
  if (rc && rc.ref && rc.name) { S.receipt = rc; S.step = 6; }
} catch {} // no storage: the receipt just won't survive a refresh

const cat = (id = S.cat) => CATS.find(c => c.id === id);
const job = (r = S) => cat(r.cat)?.jobs.find(j => j.id === r.job);
const measures = r => Object.fromEntries(Object.entries(r.m).filter(([k, v]) => !r.unknown[k] && String(v).trim()));
const picked = () => S.quotes.find(q => q.id === S.pick);

function problems(r = S) {
  const p = [];
  if (!job(r)) p.push(['Choose the type of work', 1, 'cat']);
  if (!r.desc.trim()) p.push(['Describe the job', 2, 'desc']);
  if (!r.hood) p.push(['Choose your neighbourhood', 2, 'hood']);
  if (!r.timing) p.push(['Choose when you need it', 2, 'timing']);
  return p;
}

// ---------- shared pieces ----------
const head = (n, title, sub = '') => `<p class="step">Step ${n} of 5</p><h1 tabindex="-1">${title}</h1>${sub}`;

function areaText(r = S) {
  const a = unitsFor(job(r), measures(r));
  return a ? `Wall area: ${a} m²` : 'Wall area unknown. Painters will quote a priced assessment visit.';
}

function summary(r = S) {
  const c = cat(r.cat), j = job(r), m = measures(r);
  const rows = [
    ['Work', c ? (j ? `${c.label} · ${j.label}` : c.label) : ''],
    ['Description', r.desc.trim()],
    ['Neighbourhood', r.hood && `${r.hood}, Vilnius`],
    ['Timing', r.timing],
    ...(j?.fields || []).map(f => [FIELDS[f].label,
      r.unknown[f] ? "I don't know" : m[f] ? `${m[f]} ${FIELDS[f].unit}` : 'Not given']),
  ];
  if (j?.unit === 'area') { const a = unitsFor(j, m); rows.push(['Wall area', a ? `${a} m²` : 'Unknown: assessment visit']); }
  const photos = r.photos.length
    ? `<div class="thumbs">${r.photos.map(p => `<img src="${esc(p.url)}" alt="${esc(p.name)}">`).join('')}</div>`
    : '<span class="muted">None</span>';
  return `<dl class="facts">${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v ? esc(v) : '<span class="muted">Not added yet</span>'}</dd>`).join('')}<dt>Photos</dt><dd>${photos}</dd></dl>`;
}

const withSummary = (body, title = 'Your request', extra = '', open = false, after = '') => `<div class="layout">
  <section>${body}</section>
  <aside class="sum${open || S.sumOpen ? ' open' : ''}${open ? ' fixed' : ''}" aria-label="${title}">
    <button type="button" class="sum-toggle" data-act="sum" aria-expanded="${S.sumOpen}">${S.sumOpen ? 'Hide request' : 'View request'}</button>
    <div class="sum-body"><h2>${title}</h2><div id="sum">${summary()}</div>${extra}</div>
  </aside></div>${after}`;
const refreshSummary = () => { const el = $('sum'); if (el) el.innerHTML = summary(); };

// ---------- screen 1: choose the work ----------
function jobsHTML() {
  const c = cat();
  if (!c) return '';
  return `<fieldset class="field"><legend>${c.label}: what needs doing?</legend><div class="chips">${c.jobs.map(j =>
    `<label class="chip"><input type="radio" name="job" value="${j.id}"${S.job === j.id ? ' checked' : ''}><span>${j.label}</span></label>`).join('')}</div></fieldset>`;
}

const screen1 = () => withSummary(`${head(1, 'What do you need help with?')}
  <fieldset class="tiles"><legend class="sr">Type of work</legend>${CATS.map(c =>
    `<label class="tile"><input type="radio" name="cat" value="${c.id}"${S.cat === c.id ? ' checked' : ''}>${ICONS[c.id]}<span>${c.label}</span></label>`).join('')}</fieldset>
  <div id="jobs">${jobsHTML()}</div>
  <p class="err" id="err" role="alert"></p>
  <div class="actions"><span></span><button type="button" class="btn primary" data-act="next1">Continue</button></div>`);

// ---------- screen 2: describe the job ----------
const photosHTML = () => S.photos.length
  ? `<ul class="photos">${S.photos.map(p => `<li><img src="${esc(p.url)}" alt="${esc(p.name)}"><span>${esc(p.name)}</span>
      <button type="button" class="btn small ghost" data-act="rm" data-id="${p.id}" aria-label="Remove photo ${esc(p.name)}">Remove</button></li>`).join('')}</ul>`
  : '<p class="muted">No photos yet. They are optional but help contractors quote accurately.</p>';

const screen2 = () => withSummary(`${head(2, 'Describe the job', `<p class="lede">${cat().label} · ${job().label}</p>`)}
  <div class="field"><label for="desc">What needs doing?</label>
    <textarea id="desc" rows="4" aria-describedby="e-desc" placeholder="What is broken or needs doing, and anything the contractor should know.">${esc(S.desc)}</textarea>
    <p class="err" id="e-desc"></p></div>
  <div class="field"><label for="hood">Neighbourhood in Vilnius</label>
    <select id="hood" aria-describedby="e-hood"><option value="">Choose a neighbourhood</option>${HOODS.map(h => `<option${S.hood === h ? ' selected' : ''}>${h}</option>`).join('')}</select>
    <p class="err" id="e-hood"></p></div>
  <fieldset class="field" aria-describedby="e-timing"><legend>When do you need it?</legend><div class="chips">${TIMINGS.map(t =>
    `<label class="chip"><input type="radio" name="timing" value="${esc(t)}"${S.timing === t ? ' checked' : ''}><span>${esc(t)}</span></label>`).join('')}</div>
    <p class="err" id="e-timing"></p></fieldset>
  <fieldset class="field"><legend>Photos <span class="muted">(optional)</span></legend>
    <div class="row"><input type="file" id="files" class="sr" multiple accept="image/*"><label for="files" class="btn">Add photos</label>
    ${cat().samples ? '<button type="button" class="btn ghost" data-act="samples">Use sample photos</button>' : ''}</div>
    <div id="photos">${photosHTML()}</div></fieldset>
  <div class="actions"><button type="button" class="btn ghost" data-act="go" data-to="1">Back</button><button type="button" class="btn primary" data-act="next2">Continue</button></div>`);

// ---------- screen 3: measurements and review ----------
function screen3() {
  const j = job();
  const fields = j.fields.map(f => {
    const F = FIELDS[f], unk = !!S.unknown[f];
    return `<div class="field"><label for="f-${f}">${F.label}</label>
      <div class="unit"><input id="f-${f}" data-f="${f}" type="text" inputmode="decimal" autocomplete="off" value="${esc(S.m[f] || '')}"${unk ? ' disabled' : ''}${F.hint ? ` aria-describedby="h-${f}"` : ''}><span>${F.unit}</span></div>
      ${F.hint ? `<p class="hint" id="h-${f}">${F.hint}</p>` : ''}
      <label class="check"><input type="checkbox" data-unk="${f}"${unk ? ' checked' : ''}> I don't know</label></div>`;
  }).join('');
  return withSummary(`${head(3, 'Measurements', `<p class="lede">${cat().label} · ${j.label}. All optional: skip anything you don't know.</p>`)}
    ${fields ? `<div class="measures">${fields}</div>` : '<p>No measurements needed for this job.</p>'}
    ${j.unit === 'area' ? `<p class="area" id="area" aria-live="polite">${areaText()}</p>` : ''}`,
  'Review your request',
  `<p class="edits"><button type="button" class="link" data-act="go" data-to="2">Edit description, timing or photos</button>
   <button type="button" class="link" data-act="go" data-to="1">Change type of work</button></p>`, true,
  `<div class="errs" id="errs" role="alert" tabindex="-1"></div>
  <div class="actions"><button type="button" class="btn ghost" data-act="go" data-to="2">Back</button><button type="button" class="btn primary" data-act="submit">Get demo quotes</button></div>`);
}

// ---------- screen 4: compare quotes ----------
const SORTS = { arrival: () => 0, price: (a, b) => a.total - b.total, rating: (a, b) => b.rating - a.rating || b.reviews - a.reviews };

const card = (q, pending, isNew) => `<li class="card${pending ? ' pending' : ''}${isNew ? ' arrive' : ''}${S.pick === q.id ? ' sel' : ''}"${pending ? ' aria-hidden="true"' : ''}>
  <div class="card-top"><div class="who"><span class="avatar" aria-hidden="true">${q.name.split(' ').map(w => w[0]).join('')}</span>
    <div><h2>${esc(q.name)}</h2><p class="muted">${q.trade} · <span aria-hidden="true">★</span> ${q.rating} <span class="sr">out of 5</span> <span class="nw">(${q.reviews} reviews)</span></p></div></div>
    <p class="price">€${q.total}${q.assess ? '<small>assessment visit</small>' : ''}</p></div>
  <p class="when"><span class="muted">Earliest</span> <strong>${slotText(q.slots[0])}</strong></p>
  <p class="pitch">${esc(q.pitch)}</p>
  <p class="scope">${esc(q.scope)}${q.note ? ` <em>${esc(q.note)}</em>` : ''}</p>
  <ul class="inc">${q.includes.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
  <button type="button" class="btn pick" data-act="pick" data-id="${q.id}" data-k="pick-${q.id}" aria-pressed="${S.pick === q.id}">${S.pick === q.id ? 'Selected' : `Choose ${esc(q.name.split(' ')[0])}`}</button>
</li>`;

// Every card is in the DOM from the start (pending ones invisible), so arrivals never shift the layout.
function offersHTML(newId) {
  const shown = S.quotes.slice(0, S.shown).sort(SORTS[S.sort]);
  return shown.map(q => card(q, false, q.id === newId)).join('') + S.quotes.slice(S.shown).map(q => card(q, true)).join('');
}

function renderOffers(newId) {
  const k = document.activeElement?.dataset?.k;
  $('offers').innerHTML = offersHTML(newId);
  app.querySelectorAll('[data-act=sort]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === S.sort));
  const q = picked();
  $('toBook').textContent = q ? `Continue with ${q.name} · €${q.total}` : 'Choose an offer to continue';
  if (k) app.querySelector(`[data-k="${k}"]`)?.focus();
}

function screen4() {
  const r = S.req, j = job(r), a = j.unit === 'area' ? unitsFor(j, r.m) : null;
  return `<p class="step">Step 4 of 5 · Demo offers</p><h1 tabindex="-1">${j.label}</h1>
  <p class="lede">${esc(r.hood)}, Vilnius · ${esc(r.timing)}${a ? ` · ${a} m²` : ''}</p>
  <div class="row sortbar" role="group" aria-label="Sort offers"><span class="muted">Sort by</span>${[['arrival', 'Arrival'], ['price', 'Price'], ['rating', 'Rating']].map(([v, l]) =>
    `<button type="button" class="btn small ghost" data-act="sort" data-v="${v}" data-k="sort-${v}" aria-pressed="${S.sort === v}">${l}</button>`).join('')}</div>
  <ol class="offers" id="offers">${offersHTML()}</ol>
  <p class="err" id="err" role="alert"></p>
  <div class="actions"><button type="button" class="btn ghost" data-act="go" data-to="3">Edit request</button>
    <button type="button" class="btn primary" data-act="toBook" id="toBook">Choose an offer to continue</button></div>`;
}

const stopArrivals = () => { timers.forEach(clearTimeout); timers = []; };
function startArrivals() {
  stopArrivals();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    S.shown = S.quotes.length; renderOffers(); live.textContent = `${S.shown} demo offers ready`; return;
  }
  S.quotes.forEach((q, i) => timers.push(setTimeout(() => {
    S.shown = i + 1; renderOffers(q.id); live.textContent = `Offer from ${q.name}: €${q.total}`;
  }, 500 + i * 1000)));
}

// ---------- screen 5: book ----------
function makeReceipt(q) {
  const r = S.req, s = q.slots.find(x => x.id === S.slot);
  return { name: q.name, trade: q.trade, rating: q.rating, reviews: q.reviews, appointment: slotText(s),
    work: `${cat(r.cat).label} · ${job(r).label}`, desc: r.desc, scope: q.scope, note: q.note,
    includes: q.includes, hood: r.hood, total: q.total };
}

const facts = rc => `<dl class="facts">
  <dt>Contractor</dt><dd>${esc(rc.name)}, ${esc(rc.trade)} · ★ ${esc(rc.rating)} (${esc(rc.reviews)} reviews)</dd>
  <dt>Appointment</dt><dd><strong>${esc(rc.appointment)}</strong></dd>
  <dt>Work</dt><dd>${esc(rc.work)}</dd>
  <dt>Agreed scope</dt><dd>${esc(rc.scope)}${rc.note ? ` ${esc(rc.note)}` : ''}</dd>
  <dt>Included</dt><dd>${esc([].concat(rc.includes).join(', '))}</dd>
  <dt>Your note</dt><dd>${esc(rc.desc)}</dd>
  <dt>Location</dt><dd>${esc(rc.hood)}, Vilnius</dd>
  <dt class="total">Agreed total</dt><dd class="total">€${esc(rc.total)}</dd></dl>`;

function screen5() {
  const q = picked();
  if (!q.slots.some(s => s.id === S.slot)) S.slot = q.slots[0].id;
  return `${head(5, `Book ${esc(q.name)}`)}<div class="layout"><section>
    <fieldset class="field"><legend>Choose a time</legend><div class="slots">${q.slots.map(s =>
      `<label class="slot"><input type="radio" name="slot" value="${s.id}"${S.slot === s.id ? ' checked' : ''}><span><strong>${s.day}</strong> ${s.time}</span></label>`).join('')}</div></fieldset>
    <p class="muted">This is a demo booking. Nobody will visit and nothing is charged.</p>
  </section><aside class="sum open fixed" aria-label="Job and price"><div class="sum-body"><h2>Job and price</h2><div id="book">${facts(makeReceipt(q))}</div></div></aside></div>
  <div class="actions"><button type="button" class="btn ghost" data-act="go" data-to="4">Back to offers</button>
    <button type="button" class="btn primary" data-act="confirm">Confirm demo booking</button></div>`;
}

// ---------- screen 6: receipt ----------
const screen6 = () => { const rc = S.receipt; return `<div class="receipt">
  <p class="step">Demo booking confirmed</p>
  <h1 tabindex="-1">${esc(rc.name)} is coming on ${esc(rc.appointment)}</h1>
  <p class="ref">Booking reference <strong>${esc(rc.ref)}</strong></p>
  ${facts(rc)}
  <p class="muted">Saved in this browser, so it stays after a refresh. Demo only: nothing is charged.</p>
  <button type="button" class="btn primary" data-act="restart">Start another request</button></div>`; };

// ---------- navigation and events ----------
const SCREENS = [null, screen1, screen2, screen3, screen4, screen5, screen6];
function render(moveFocus) {
  app.innerHTML = SCREENS[S.step]();
  if (moveFocus) { scrollTo(0, 0); app.querySelector('h1')?.focus({ preventScroll: true }); }
}
function go(n) {
  if (S.step === 4) { stopArrivals(); S.shown = S.quotes.length; } // coming back shows every offer at once
  S.step = n; S.sumOpen = false; S.at = Date.now();
  render(true);
}

function showFieldErrors() {
  const errs = problems().filter(p => p[1] === 2);
  ['desc', 'hood', 'timing'].forEach(f => say('e-' + f, errs.find(p => p[2] === f)?.[0] || ''));
  if (errs.length) app.querySelector(`#${errs[0][2]}, [name=${errs[0][2]}]`).focus();
  return errs.length;
}

app.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (!b) return;
  const act = b.dataset.act;
  if (act === 'go') go(+b.dataset.to);
  else if (act === 'sum') {
    S.sumOpen = !S.sumOpen;
    b.closest('.sum').classList.toggle('open', S.sumOpen);
    b.setAttribute('aria-expanded', S.sumOpen);
    b.textContent = S.sumOpen ? 'Hide request' : 'View request';
  }
  else if (act === 'next1') job() ? go(2) : say('err', 'Choose a type of work and a job to continue.');
  else if (act === 'next2') showFieldErrors() || go(3);
  else if (act === 'samples') {
    for (const key of cat().samples) {
      const [url, name] = SAMPLES[key];
      if (!S.photos.some(p => p.url === url)) S.photos.push({ id: ++pid, url, name });
    }
    $('photos').innerHTML = photosHTML(); refreshSummary();
  }
  else if (act === 'rm') {
    const p = S.photos.find(x => x.id === +b.dataset.id);
    if (p.blob) URL.revokeObjectURL(p.url);
    S.photos = S.photos.filter(x => x !== p);
    $('photos').innerHTML = photosHTML(); refreshSummary();
    $('files').focus();
    live.textContent = `Removed ${p.name}`;
  }
  else if (act === 'submit') {
    const errs = problems();
    if (errs.length) {
      $('errs').innerHTML = `<p>Before getting quotes:</p><ul>${errs.map(([msg, step]) =>
        `<li><button type="button" class="link" data-act="go" data-to="${step}">${msg}</button></li>`).join('')}</ul>`;
      return $('errs').focus();
    }
    S.req = { cat: S.cat, job: S.job, desc: S.desc.trim(), hood: S.hood, timing: S.timing, photos: [...S.photos], m: measures(S) };
    S.quotes = quotesFor(S.req); S.shown = 0; S.pick = ''; S.sort = 'arrival'; S.slot = '';
    go(4); startArrivals();
  }
  else if (act === 'sort') { S.sort = b.dataset.v; renderOffers(); }
  else if (act === 'pick') { S.pick = b.dataset.id; say('err', ''); renderOffers(); }
  else if (act === 'toBook') picked() ? go(5) : say('err', 'Choose one of the offers first.');
  else if (act === 'confirm') {
    if (S.receipt) return; // a double-click books once
    S.receipt = { ...makeReceipt(picked()), ref: 'HD-' + Math.random().toString(36).slice(2, 7).toUpperCase() };
    try { localStorage.setItem(KEY, JSON.stringify(S.receipt)); } catch {}
    go(6);
  }
  else if (act === 'restart') {
    if (Date.now() - S.at < 800) return; // ignore the tail of a double-click on confirm
    try { localStorage.removeItem(KEY); } catch {}
    S.photos.forEach(p => p.blob && URL.revokeObjectURL(p.url));
    S = fresh(); go(1);
  }
});

app.addEventListener('change', e => {
  const t = e.target;
  if (t.name === 'cat') { if (S.cat !== t.value) { S.cat = t.value; S.job = ''; } $('jobs').innerHTML = jobsHTML(); say('err', ''); }
  else if (t.name === 'job') { S.job = t.value; say('err', ''); }
  else if (t.name === 'timing') { S.timing = t.value; say('e-timing', ''); }
  else if (t.id === 'hood') { S.hood = t.value; say('e-hood', ''); }
  else if (t.id === 'files') {
    for (const f of t.files) if (f.type.startsWith('image/')) S.photos.push({ id: ++pid, url: URL.createObjectURL(f), name: f.name, blob: true });
    t.value = '';
    $('photos').innerHTML = photosHTML();
  }
  else if (t.dataset.unk) {
    S.unknown[t.dataset.unk] = t.checked;
    $('f-' + t.dataset.unk).disabled = t.checked;
    if ($('area')) $('area').textContent = areaText();
  }
  else if (t.name === 'slot') { S.slot = t.value; $('book').innerHTML = facts(makeReceipt(picked())); }
  refreshSummary();
});

app.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'desc') { S.desc = t.value; if (t.value.trim()) say('e-desc', ''); }
  else if (t.dataset.f) { S.m[t.dataset.f] = t.value; if ($('area')) $('area').textContent = areaText(); }
  else return;
  refreshSummary();
});

render(false);
}
