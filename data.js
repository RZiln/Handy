// Demo fixtures: fictional contractors, fixed prices and one fixed demo week (Mon 14 – Mon 21 Dec).
const SLOTS = [
  ['mon-am', 'Pr, gruodžio 14 d.', '09:00–12:00'], ['mon-pm', 'Pr, gruodžio 14 d.', '13:00–16:00'],
  ['tue-am', 'An, gruodžio 15 d.', '09:00–12:00'], ['tue-pm', 'An, gruodžio 15 d.', '13:00–16:00'],
  ['wed-am', 'Tr, gruodžio 16 d.', '09:00–12:00'], ['wed-pm', 'Tr, gruodžio 16 d.', '13:00–16:00'],
  ['thu-am', 'Kt, gruodžio 17 d.', '09:00–12:00'], ['thu-pm', 'Kt, gruodžio 17 d.', '13:00–16:00'],
  ['fri-am', 'Pn, gruodžio 18 d.', '09:00–12:00'], ['fri-pm', 'Pn, gruodžio 18 d.', '13:00–16:00'],
  ['mon2-am', 'Pr, gruodžio 21 d.', '09:00–12:00'],
].map(([id, day, time], order) => ({ id, day, time, order }));

const FIELDS = {
  cupboardWidth: { label: 'Spintelės po kriaukle plotis', unit: 'cm', hint: 'Padeda santechnikui pasiimti tinkamus įrankius.' },
  pipeDiameter: { label: 'Vandentiekio vamzdžio skersmuo', unit: 'mm', hint: 'Dažnai užrašytas ant vamzdžio. Galima praleisti.' },
  wallWidth: { label: 'Sienos plotis', unit: 'm' },
  wallHeight: { label: 'Sienos aukštis', unit: 'm' },
  fixtures: { label: 'Šviestuvų, lizdų ar jungiklių skaičius', unit: 'vnt.' },
  shelves: { label: 'Lentynų skaičius', unit: 'vnt.' },
  items: { label: 'Baldų skaičius', unit: 'vnt.' },
};

const STD = ['Darbas', 'Atvykimas'];

// trade: [masculine, feminine]; a contractor with f: true gets the feminine form.
// Price spec per job: a number is a flat total; [base, per unit] scales with the job's unit;
// a third value is the assessment-visit price used when the unit (painted area) is unknown.
const CATS = [
  {
    id: 'plumbing', label: 'Santechnika', trade: ['Santechnikas', 'Santechnikė'], samples: ['sink', 'cupboard'],
    jobs: [
      { id: 'tap', label: 'Pakeisti maišytuvą', fields: ['cupboardWidth', 'pipeDiameter'],
        scope: 'Nuimti seną maišytuvą, sumontuoti jūsų naują ir prijungti vandens žarneles. Naują maišytuvą įsigyjate jūs.',
        includes: [...STD, 'Sandarumo patikra'] },
      { id: 'leak', label: 'Sutaisyti nuotėkį', fields: ['cupboardWidth'],
        scope: 'Surasti ir pašalinti vieną nuotėkį, prireikus pakeičiant tarpines ar sandariklius.', includes: [...STD, 'Smulkios detalės', 'Sandarumo patikra'] },
      { id: 'other', label: 'Kiti santechnikos darbai', fields: [],
        scope: 'Iki valandos santechnikos darbų pagal aprašymą.', includes: STD },
    ],
    pros: [
      { id: 'jonas', name: 'Jonas K.', rating: 4.7, reviews: 28, prices: { tap: 55, leak: 45, other: 50 },
        slots: ['fri-pm', 'mon2-am'], pitch: 'Mažiausia kaina šią savaitę' },
      { id: 'ruta', name: 'Rūta M.', f: true, rating: 4.9, reviews: 46, prices: { tap: 68, leak: 58, other: 62 },
        slots: ['wed-am', 'thu-pm', 'fri-am'], pitch: 'Geriausiai įvertinta, dažniausiai reikalingas detales vežasi su savimi' },
      { id: 'tomas', name: 'Tomas B.', rating: 4.8, reviews: 63, prices: { tap: 80, leak: 70, other: 75 },
        slots: ['tue-pm', 'wed-pm', 'thu-am'], pitch: 'Anksčiausias vizitas ir daugiausia atsiliepimų' },
    ],
  },
  {
    id: 'electrical', label: 'Elektra', trade: ['Elektrikas', 'Elektrikė'],
    jobs: [
      { id: 'light', label: 'Sumontuoti šviestuvą', fields: ['fixtures'], unit: 'fixtures',
        scope: 'Sumontuoti ir prijungti jūsų įsigytus šviestuvus ({n} vnt.), patikrinti grandinę.', includes: [...STD, 'Grandinės patikra'] },
      { id: 'socket', label: 'Pakeisti lizdus ar jungiklius', fields: ['fixtures'], unit: 'fixtures',
        scope: 'Pakeisti lizdus ar jungiklius ({n} vnt.) naujais to paties tipo.', includes: [...STD, 'Grandinės patikra'] },
      { id: 'other', label: 'Kiti elektros darbai', fields: [],
        scope: 'Iki valandos elektros darbų pagal aprašymą.', includes: STD },
    ],
    pros: [
      { id: 'darius', name: 'Darius P.', rating: 4.6, reviews: 19, prices: { light: [30, 20], socket: [25, 15], other: 45 },
        slots: ['thu-am', 'fri-pm'], pitch: 'Mažiausias iškvietimo mokestis' },
      { id: 'egle', name: 'Eglė S.', f: true, rating: 4.9, reviews: 52, prices: { light: [35, 24], socket: [30, 18], other: 55 },
        slots: ['tue-am', 'wed-pm'], pitch: 'Geriausiai įvertinta, dirba ir su sena elektros instaliacija' },
      { id: 'mantas', name: 'Mantas V.', rating: 4.7, reviews: 37, prices: { light: [45, 18], socket: [40, 12], other: 50 },
        slots: ['mon-pm', 'thu-pm'], pitch: 'Anksčiausias vizitas, pigiausia, kai šviestuvų keli' },
    ],
  },
  {
    id: 'painting', label: 'Dažymas', trade: ['Dažytojas', 'Dažytoja'], samples: ['wall'],
    jobs: [
      { id: 'wall', label: 'Nudažyti sieną', fields: ['wallWidth', 'wallHeight'], unit: 'area',
        scope: 'Nudažyti {n} m² sienos dviem sluoksniais, įskaitant apklijavimą ir sutvarkymą.', includes: [...STD, 'Dažai', 'Apklijavimas'] },
      { id: 'other', label: 'Kiti dažymo darbai', fields: [],
        scope: 'Iki dviejų valandų dažymo darbų pagal aprašymą.', includes: STD },
    ],
    pros: [
      { id: 'ieva', name: 'Ieva L.', f: true, rating: 4.8, reviews: 31, prices: { wall: [40, 9, 20], other: 70 },
        slots: ['wed-pm', 'fri-am'], pitch: 'Palanki kaina mažoms sienoms' },
      { id: 'paulius', name: 'Paulius G.', rating: 4.6, reviews: 24, prices: { wall: [30, 12, 15], other: 60 },
        slots: ['tue-am', 'thu-am'], pitch: 'Mažiausias bazinis mokestis ir anksčiausias vizitas' },
      { id: 'laura', name: 'Laura N.', f: true, rating: 4.9, reviews: 58, prices: { wall: [55, 7, 25], other: 85 },
        slots: ['thu-pm', 'mon2-am'], pitch: 'Geriausiai įvertinta, mažiausias įkainis už m²' },
    ],
  },
  {
    id: 'carpentry', label: 'Staliaus darbai', trade: ['Staliaus darbų meistras', 'Staliaus darbų meistrė'],
    jobs: [
      { id: 'shelves', label: 'Pakabinti lentynas', fields: ['shelves'], unit: 'shelves',
        scope: 'Išlyginti ir pritvirtinti prie sienos lentynas ({n} vnt.) tinkamais kaiščiais.', includes: [...STD, 'Sieniniai kaiščiai'] },
      { id: 'door', label: 'Sutaisyti strigančias duris', fields: [],
        scope: 'Sureguliuoti vyrius ir nuobliuoti duris, kad laisvai užsidarytų.', includes: STD },
      { id: 'other', label: 'Kiti staliaus darbai', fields: [],
        scope: 'Iki valandos staliaus darbų pagal aprašymą.', includes: STD },
    ],
    pros: [
      { id: 'andrius', name: 'Andrius R.', rating: 4.5, reviews: 14, prices: { shelves: [25, 10], door: 40, other: 45 },
        slots: ['wed-am', 'fri-pm'], pitch: 'Mažiausia kaina' },
      { id: 'greta', name: 'Greta J.', f: true, rating: 4.9, reviews: 41, prices: { shelves: [35, 12], door: 55, other: 60 },
        slots: ['thu-am', 'mon2-am'], pitch: 'Geriausiai įvertinta, dirba su senomis medinėmis durimis' },
      { id: 'karolis', name: 'Karolis D.', rating: 4.7, reviews: 33, prices: { shelves: [30, 14], door: 50, other: 55 },
        slots: ['mon-am', 'tue-pm'], pitch: 'Anksčiausias vizitas' },
    ],
  },
  {
    id: 'assembly', label: 'Surinkimas', trade: ['Baldų surinkėjas', 'Baldų surinkėja'],
    jobs: [
      { id: 'furniture', label: 'Surinkti baldus', fields: ['items'], unit: 'items',
        scope: 'Surinkti baldus ({n} vnt.) ir išvežti pakuotes.', includes: [...STD, 'Pakuočių išvežimas'] },
      { id: 'tv', label: 'Pakabinti televizorių', fields: [],
        scope: 'Pritvirtinti jūsų televizoriaus laikiklį prie sienos ir pakabinti televizorių.', includes: [...STD, 'Sieniniai kaiščiai'] },
      { id: 'other', label: 'Kiti surinkimo darbai', fields: [],
        scope: 'Iki valandos surinkimo darbų pagal aprašymą.', includes: STD },
    ],
    pros: [
      { id: 'simas', name: 'Simas T.', rating: 4.6, reviews: 22, prices: { furniture: [20, 15], tv: 45, other: 40 },
        slots: ['thu-pm', 'fri-am'], pitch: 'Mažiausia kaina' },
      { id: 'agne', name: 'Agnė B.', f: true, rating: 4.8, reviews: 49, prices: { furniture: [25, 18], tv: 55, other: 45 },
        slots: ['tue-pm', 'wed-am'], pitch: 'Geriausiai įvertinta, atsiveža grąžtą ir gulsčiuką' },
      { id: 'lukas', name: 'Lukas Č.', rating: 4.7, reviews: 30, prices: { furniture: [30, 16], tv: 60, other: 50 },
        slots: ['mon-pm', 'wed-pm'], pitch: 'Anksčiausias vizitas' },
    ],
  },
  {
    id: 'other', label: 'Kita', trade: ['Meistras', 'Meistrė'],
    jobs: [
      { id: 'general', label: 'Bendra pagalba namuose', fields: [],
        scope: 'Iki dviejų valandų bendros pagalbos pagal aprašymą.', includes: STD },
    ],
    pros: [
      { id: 'vytas', name: 'Vytas A.', rating: 4.5, reviews: 17, prices: { general: 50 },
        slots: ['thu-am', 'fri-pm'], pitch: 'Mažiausia kaina' },
      { id: 'milda', name: 'Milda K.', f: true, rating: 4.9, reviews: 44, prices: { general: 65 },
        slots: ['wed-am', 'thu-pm'], pitch: 'Geriausiai įvertinta' },
      { id: 'rokas', name: 'Rokas P.', rating: 4.7, reviews: 29, prices: { general: 58 },
        slots: ['tue-am', 'wed-pm'], pitch: 'Anksčiausias vizitas' },
    ],
  },
];

const HOODS = ['Antakalnis', 'Fabijoniškės', 'Justiniškės', 'Karoliniškės', 'Lazdynai', 'Naujamiestis',
  'Pašilaičiai', 'Pilaitė', 'Senamiestis', 'Šeškinė', 'Šnipiškės', 'Užupis', 'Žirmūnai', 'Žvėrynas'];
const TIMINGS = ['Kuo greičiau', 'Šią savaitę', 'Kitą savaitę', 'Laikas lankstus'];

const num = v => { const n = parseFloat(String(v).replace(',', '.')); return n > 0 ? n : null; };
const lt = n => n.toLocaleString('lt-LT'); // decimal comma: 4,7 and 3,5

// The quantity a job is priced by, or null when the customer left it blank or chose "I don't know".
function unitsFor(job, m) {
  if (job.unit === 'area') {
    const w = num(m.wallWidth), h = num(m.wallHeight);
    return w && h ? Math.round(w * h * 10) / 10 : null;
  }
  return job.unit ? num(m[job.unit]) : null;
}

// One quote per contractor of the request's category, in arrival order.
function quotesFor(req) {
  const cat = CATS.find(c => c.id === req.cat), job = cat.jobs.find(j => j.id === req.job);
  const n = unitsFor(job, req.m);
  return cat.pros.map(pro => {
    const p = pro.prices[job.id];
    let total = p, scope = job.scope, includes = job.includes, note = '', assess = false;
    if (Array.isArray(p)) {
      if (n == null && p[2] != null) {
        total = p[2]; assess = true;
        scope = 'Apžiūros vizitas: išmatuoti sienas ir vietoje pateikti fiksuotą dažymo kainą.';
        includes = [...STD, 'Matavimas', 'Fiksuota raštiška kaina'];
      } else {
        total = Math.round(p[0] + p[1] * (n || 1));
        scope = scope.replace('{n}', lt(n || 1));
        if (n == null) note = 'Kaina apskaičiuota 1 vnt. Galutinis kiekis patikslinamas vietoje.';
      }
    }
    const slots = pro.slots.map(id => SLOTS.find(s => s.id === id)).sort((a, b) => a.order - b.order);
    return { ...pro, trade: cat.trade[pro.f ? 1 : 0], total, scope, includes, note, assess, slots };
  });
}
