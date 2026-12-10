// Demo fixtures: fictional contractors, fixed prices and one fixed demo week (Mon 14 – Mon 21 Dec).
const SLOTS = [
  ['mon-am', 'Mon 14 Dec', '09:00–12:00'], ['mon-pm', 'Mon 14 Dec', '13:00–16:00'],
  ['tue-am', 'Tue 15 Dec', '09:00–12:00'], ['tue-pm', 'Tue 15 Dec', '13:00–16:00'],
  ['wed-am', 'Wed 16 Dec', '09:00–12:00'], ['wed-pm', 'Wed 16 Dec', '13:00–16:00'],
  ['thu-am', 'Thu 17 Dec', '09:00–12:00'], ['thu-pm', 'Thu 17 Dec', '13:00–16:00'],
  ['fri-am', 'Fri 18 Dec', '09:00–12:00'], ['fri-pm', 'Fri 18 Dec', '13:00–16:00'],
  ['mon2-am', 'Mon 21 Dec', '09:00–12:00'],
].map(([id, day, time], order) => ({ id, day, time, order }));

const FIELDS = {
  cupboardWidth: { label: 'Under-sink cupboard width', unit: 'cm', hint: 'Helps the plumber bring the right tools.' },
  pipeDiameter: { label: 'Supply pipe diameter', unit: 'mm', hint: 'Often printed on the pipe. Fine to skip.' },
  wallWidth: { label: 'Wall width', unit: 'm' },
  wallHeight: { label: 'Wall height', unit: 'm' },
  fixtures: { label: 'Number of fixtures', unit: 'pcs' },
  shelves: { label: 'Number of shelves', unit: 'pcs' },
  items: { label: 'Number of items', unit: 'pcs' },
};

const STD = ['Labour', 'Travel'];

// Price spec per job: a number is a flat total; [base, per unit] scales with the job's unit;
// a third value is the assessment-visit price used when the unit (painted area) is unknown.
const CATS = [
  {
    id: 'plumbing', label: 'Plumbing', trade: 'Plumber', samples: ['sink', 'cupboard'],
    jobs: [
      { id: 'tap', label: 'Replace a tap', fields: ['cupboardWidth', 'pipeDiameter'],
        scope: 'Remove the old tap, fit your new tap and connect the supply hoses. You supply the new tap.',
        includes: [...STD, 'Leak testing'] },
      { id: 'leak', label: 'Fix a leak', fields: ['cupboardWidth'],
        scope: 'Find and fix one leak, replacing washers or seals as needed.', includes: [...STD, 'Small parts', 'Leak testing'] },
      { id: 'other', label: 'Other plumbing work', fields: [],
        scope: 'Up to one hour of plumbing work as described.', includes: STD },
    ],
    pros: [
      { id: 'jonas', name: 'Jonas K.', rating: 4.7, reviews: 28, prices: { tap: 55, leak: 45, other: 50 },
        slots: ['fri-pm', 'mon2-am'], pitch: 'Lowest price this week' },
      { id: 'ruta', name: 'Rūta M.', rating: 4.9, reviews: 46, prices: { tap: 68, leak: 58, other: 62 },
        slots: ['wed-am', 'thu-pm', 'fri-am'], pitch: 'Highest rated, carries common fittings in the van' },
      { id: 'tomas', name: 'Tomas B.', rating: 4.8, reviews: 63, prices: { tap: 80, leak: 70, other: 75 },
        slots: ['tue-pm', 'wed-pm', 'thu-am'], pitch: 'Earliest visit and the most reviews' },
    ],
  },
  {
    id: 'electrical', label: 'Electrical', trade: 'Electrician',
    jobs: [
      { id: 'light', label: 'Install a light fixture', fields: ['fixtures'], unit: 'fixtures',
        scope: 'Fit and connect {n} light fixture(s) you have bought, then test the circuit.', includes: [...STD, 'Circuit test'] },
      { id: 'socket', label: 'Replace sockets or switches', fields: ['fixtures'], unit: 'fixtures',
        scope: 'Replace {n} socket(s) or switch(es) with new ones of the same type.', includes: [...STD, 'Circuit test'] },
      { id: 'other', label: 'Other electrical work', fields: [],
        scope: 'Up to one hour of electrical work as described.', includes: STD },
    ],
    pros: [
      { id: 'darius', name: 'Darius P.', rating: 4.6, reviews: 19, prices: { light: [30, 20], socket: [25, 15], other: 45 },
        slots: ['thu-am', 'fri-pm'], pitch: 'Lowest call-out charge' },
      { id: 'egle', name: 'Eglė S.', rating: 4.9, reviews: 52, prices: { light: [35, 24], socket: [30, 18], other: 55 },
        slots: ['tue-am', 'wed-pm'], pitch: 'Highest rated, certified for older wiring' },
      { id: 'mantas', name: 'Mantas V.', rating: 4.7, reviews: 37, prices: { light: [45, 18], socket: [40, 12], other: 50 },
        slots: ['mon-pm', 'thu-pm'], pitch: 'Earliest visit, cheapest for several fixtures' },
    ],
  },
  {
    id: 'painting', label: 'Painting', trade: 'Painter', samples: ['wall'],
    jobs: [
      { id: 'wall', label: 'Paint a wall', fields: ['wallWidth', 'wallHeight'], unit: 'area',
        scope: 'Paint {n} m² of wall with two coats, including masking and cleanup.', includes: [...STD, 'Paint', 'Masking'] },
      { id: 'other', label: 'Other painting work', fields: [],
        scope: 'Up to two hours of painting work as described.', includes: STD },
    ],
    pros: [
      { id: 'ieva', name: 'Ieva L.', rating: 4.8, reviews: 31, prices: { wall: [40, 9, 20], other: 70 },
        slots: ['wed-pm', 'fri-am'], pitch: 'Good value on small walls' },
      { id: 'paulius', name: 'Paulius G.', rating: 4.6, reviews: 24, prices: { wall: [30, 12, 15], other: 60 },
        slots: ['tue-am', 'thu-am'], pitch: 'Lowest base charge and earliest visit' },
      { id: 'laura', name: 'Laura N.', rating: 4.9, reviews: 58, prices: { wall: [55, 7, 25], other: 85 },
        slots: ['thu-pm', 'mon2-am'], pitch: 'Highest rated, lowest rate per m²' },
    ],
  },
  {
    id: 'carpentry', label: 'Carpentry', trade: 'Carpenter',
    jobs: [
      { id: 'shelves', label: 'Hang shelves', fields: ['shelves'], unit: 'shelves',
        scope: 'Level and fix {n} shelf/shelves to the wall with suitable plugs.', includes: [...STD, 'Wall plugs'] },
      { id: 'door', label: 'Fix a sticking door', fields: [],
        scope: 'Adjust hinges and plane the door so it closes freely.', includes: STD },
      { id: 'other', label: 'Other carpentry work', fields: [],
        scope: 'Up to one hour of carpentry work as described.', includes: STD },
    ],
    pros: [
      { id: 'andrius', name: 'Andrius R.', rating: 4.5, reviews: 14, prices: { shelves: [25, 10], door: 40, other: 45 },
        slots: ['wed-am', 'fri-pm'], pitch: 'Lowest price' },
      { id: 'greta', name: 'Greta J.', rating: 4.9, reviews: 41, prices: { shelves: [35, 12], door: 55, other: 60 },
        slots: ['thu-am', 'mon2-am'], pitch: 'Highest rated, works with old timber doors' },
      { id: 'karolis', name: 'Karolis D.', rating: 4.7, reviews: 33, prices: { shelves: [30, 14], door: 50, other: 55 },
        slots: ['mon-am', 'tue-pm'], pitch: 'Earliest visit' },
    ],
  },
  {
    id: 'assembly', label: 'Assembly', trade: 'Assembler',
    jobs: [
      { id: 'furniture', label: 'Assemble flat-pack furniture', fields: ['items'], unit: 'items',
        scope: 'Assemble {n} flat-pack item(s) and take the packaging away.', includes: [...STD, 'Packaging removal'] },
      { id: 'tv', label: 'Mount a TV', fields: [],
        scope: 'Fix your TV bracket to the wall and hang the TV.', includes: [...STD, 'Wall plugs'] },
      { id: 'other', label: 'Other assembly work', fields: [],
        scope: 'Up to one hour of assembly work as described.', includes: STD },
    ],
    pros: [
      { id: 'simas', name: 'Simas T.', rating: 4.6, reviews: 22, prices: { furniture: [20, 15], tv: 45, other: 40 },
        slots: ['thu-pm', 'fri-am'], pitch: 'Lowest price' },
      { id: 'agne', name: 'Agnė B.', rating: 4.8, reviews: 49, prices: { furniture: [25, 18], tv: 55, other: 45 },
        slots: ['tue-pm', 'wed-am'], pitch: 'Highest rated, brings a drill and level' },
      { id: 'lukas', name: 'Lukas Č.', rating: 4.7, reviews: 30, prices: { furniture: [30, 16], tv: 60, other: 50 },
        slots: ['mon-pm', 'wed-pm'], pitch: 'Earliest visit' },
    ],
  },
  {
    id: 'other', label: 'Other', trade: 'Handyperson',
    jobs: [
      { id: 'general', label: 'General help around the home', fields: [],
        scope: 'Up to two hours of general help as described.', includes: STD },
    ],
    pros: [
      { id: 'vytas', name: 'Vytas A.', rating: 4.5, reviews: 17, prices: { general: 50 },
        slots: ['thu-am', 'fri-pm'], pitch: 'Lowest price' },
      { id: 'milda', name: 'Milda K.', rating: 4.9, reviews: 44, prices: { general: 65 },
        slots: ['wed-am', 'thu-pm'], pitch: 'Highest rated' },
      { id: 'rokas', name: 'Rokas P.', rating: 4.7, reviews: 29, prices: { general: 58 },
        slots: ['tue-am', 'wed-pm'], pitch: 'Earliest visit' },
    ],
  },
];

const HOODS = ['Antakalnis', 'Fabijoniškės', 'Justiniškės', 'Karoliniškės', 'Lazdynai', 'Naujamiestis',
  'Pašilaičiai', 'Pilaitė', 'Senamiestis', 'Šeškinė', 'Šnipiškės', 'Užupis', 'Žirmūnai', 'Žvėrynas'];
const TIMINGS = ['As soon as possible', 'This week', 'Next week', "I'm flexible"];

const num = v => { const n = parseFloat(String(v).replace(',', '.')); return n > 0 ? n : null; };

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
        scope = 'Assessment visit: measure the walls and give a fixed price for the painting on site.';
        includes = [...STD, 'Measuring', 'Fixed written quote'];
      } else {
        total = Math.round(p[0] + p[1] * (n || 1));
        scope = scope.replace('{n}', n || 1);
        if (n == null) note = 'Priced for 1. The final count is confirmed on site.';
      }
    }
    const slots = pro.slots.map(id => SLOTS.find(s => s.id === id)).sort((a, b) => a.order - b.order);
    return { ...pro, trade: cat.trade, total, scope, includes, note, assess, slots };
  });
}
