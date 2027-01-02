// Mount-cost profile packet (Lane 4i, Jan 1 2027). Offline, read-only,
// static proxy only: it counts what each tab/lane must evaluate and mount
// (source KiB, cards, buttons, rows, maps, hooks) so a device profile has
// a baseline to beat. It never claims frame times; Hermes sampling on a
// real device is the gate for any extraction decision (see
// docs/mount-cost-deeplink-deck-2027-01-01.md).
// Usage: node scripts/profile-mount-cost.cjs [--json]
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const kib = (s) => Math.round((Buffer.byteLength(s) / 1024) * 10) / 10;
const count = (s, re) => (s.match(re) || []).length;

function stats(label, src) {
  return {
    label,
    kib: kib(src),
    lines: src.split('\n').length,
    cards: count(src, /<Card[\s>]/g),
    buttons: count(src, /<Btn[\s>]/g) + count(src, /<PillButton[\s>]/g),
    rows: count(src, /<Row[\s>]/g),
    texts: count(src, /<Text[\s>]/g),
    pressables: count(src, /<Pressable[\s>]/g),
    maps: count(src, /\.map\(/g),
    useState: count(src, /\buseState[<(]/g),
    useEffect: count(src, /\buseEffect\(/g),
  };
}

const screens = [
  ['App shell + Home (eager)', 'App.tsx'],
  ['Ideas (lazy)', 'src/screens/Ideas.tsx'],
  ['Watchlist (lazy)', 'src/screens/Watchlist.tsx'],
  ['E School (lazy, all lanes)', 'src/screens/ESchool.tsx'],
  ['Rewards (lazy, flag-hidden)', 'src/RewardsScreen.tsx'],
  ['Pro (lazy)', 'src/screens/Pro.tsx'],
  ['More (lazy)', 'src/screens/More.tsx'],
  ['LivePanels (eager via Home)', 'src/LivePanels.tsx'],
  ['shared primitives (eager via Home)', 'src/screens/shared.tsx'],
].map(([label, f]) => stats(label, read(f)));

// E School internals: the component body before `return (` runs on every
// render whatever lane is open (state, handlers, derived values); each
// lane gate then mounts only its own card stack (Lane 4h render split).
const es = read('src/screens/ESchool.tsx');
const esLines = es.split('\n');
const gateLine = (lane) => esLines.findIndex((l) => l.includes(`subTab === '${lane}'`));
const returnLine = esLines.findIndex((l) => /^  return \($/.test(l));
const playGate = gateLine('Play');
const playSplit = esLines.findIndex((l, i) => i > playGate && /^\s*\) : \($/.test(l));
const seg = (label, from, to) => stats(label, esLines.slice(from, to).join('\n'));
const lanes = [
  seg('E School body pre-return (every render)', 0, returnLine),
  seg('E School always-visible (hero/finder/wallet/lanes)', returnLine, gateLine('World')),
  seg('Lane World', gateLine('World'), gateLine('Tools')),
  seg('Lane Tools', gateLine('Tools'), gateLine('Daily')),
  seg('Lane Daily', gateLine('Daily'), playGate),
  seg('Lane Play / Galactic', playGate, playSplit),
  seg('Lane Play / ESC', playSplit, esLines.length),
];

// Eager import closure of the shell: static imports evaluate at cold
// start; React.lazy tabs evaluate on first open. Sizes are source KiB of
// the directly imported local modules (transitive deps noted in doc).
const shell = read('App.tsx');
const eager = [];
for (const m of shell.matchAll(/from '(\.\/src\/[^']+)'/g)) {
  const rel = m[1].replace('./', '');
  const file = ['.ts', '.tsx'].map((ext) => rel + ext).find((f) => fs.existsSync(path.join(root, f)));
  if (file) eager.push({ module: file, kib: kib(read(file)) });
}
const lazyTabs = [...shell.matchAll(/React\.lazy\(\(\) => import\('([^']+)'\)/g)].map((m) => m[1]);

const report = { screens, lanes, eager, eagerTotalKiB: Math.round(eager.reduce((a, e) => a + e.kib, 0) * 10) / 10, lazyTabs };

if (process.argv.includes('--json')) {
  console.log(JSON.stringify(report, null, 2));
} else {
  const table = (rows) => {
    console.log('| Surface | KiB | Lines | Cards | Btn | Row | Text | Map | useState | useEffect |');
    console.log('| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |');
    for (const r of rows) console.log(`| ${r.label} | ${r.kib} | ${r.lines} | ${r.cards} | ${r.buttons} | ${r.rows} | ${r.texts} | ${r.maps} | ${r.useState} | ${r.useEffect} |`);
  };
  console.log('E NETWORK HUB; MOUNT-COST PROFILE (static proxy, offline, read-only)');
  console.log('\nScreens (Home eager, rest lazy on first open):');
  table(screens);
  console.log('\nE School internals (one lane mounts at a time; body runs every render):');
  table(lanes);
  console.log(`\nShell eager local imports: ${eager.map((e) => `${e.module} ${e.kib} KiB`).join('; ')}`);
  console.log(`Shell eager direct-import total: ${report.eagerTotalKiB} KiB source (plus App.tsx itself; transitive deps excluded)`);
  console.log(`Lazy tabs: ${lazyTabs.join(', ')}`);
  console.log('Static counts are a proxy, not frame time. Device gate: Hermes sampling profile on Aerick moto g, cold start + each lane first-open + lane switch, before any lane extraction.');
}
