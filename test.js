// Self-check for the demo prices: run with `node test.js`.
const fs = require('fs'), vm = require('vm'), assert = require('assert');
const ctx = vm.runInNewContext(fs.readFileSync(__dirname + '/data.js', 'utf8') + ';({ quotesFor })');
const quotesFor = req => JSON.parse(JSON.stringify(ctx.quotesFor(req))); // plain arrays across vm contexts
const totals = req => quotesFor(req).map(q => q.total);

const tap = quotesFor({ cat: 'plumbing', job: 'tap', m: { cupboardWidth: '60' } });
assert.deepStrictEqual(tap.map(q => [q.name, q.total, q.slots[0].day]),
  [['Jonas K.', 55, 'Fri 18 Dec'], ['Rūta M.', 68, 'Wed 16 Dec'], ['Tomas B.', 80, 'Tue 15 Dec']]);

const wall = (w, h) => ({ cat: 'painting', job: 'wall', m: { wallWidth: w, wallHeight: h } });
assert.deepStrictEqual(totals(wall('3', '2')), [94, 102, 97]);
assert.deepStrictEqual(totals(wall('4', '2')), [112, 126, 111]);
assert.deepStrictEqual(totals(wall('', '2')), [20, 15, 25]); // unknown area -> assessment visit
assert.match(quotesFor(wall('', '2'))[0].scope, /Assessment visit/);
assert.deepStrictEqual(totals(wall('3,5', '2')), [103, 114, 104]); // comma decimals

assert.deepStrictEqual(totals({ cat: 'electrical', job: 'light', m: { fixtures: '3' } }), [90, 107, 99]);
assert.match(quotesFor({ cat: 'electrical', job: 'light', m: {} })[0].note, /Priced for 1/);
console.log('All price checks passed');
