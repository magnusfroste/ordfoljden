#!/usr/bin/env node
/* verify.cjs – kontrollerar Ordföljdens data, ordföljden och röstdäckningen.
   Kör: node verify.cjs  */
const fs = require('fs');
const path = require('path');

global.window = {};
require('./public/data.js');
const DL = global.window.DL;
const app = fs.readFileSync(path.join(__dirname, 'public', 'app.js'), 'utf8');
const html = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');
const stemmer = JSON.parse(fs.readFileSync(path.join(__dirname, 'stemmer.json'), 'utf8'));

const fel = [];
const ok = (v, m) => { if (!v) fel.push(m); };

/* ---------- 1. OBEROENDE facit: svensk betydelse -> engelsk mening ----------
   Tabellen är handskriven och räknar INTE med appens data. */
const FACIT = {
  'Hunden äter benet.': 'The dog eats the bone.',
  'Flickan läser en bok.': 'The girl reads a book.',
  'Vi bor i en liten stad.': 'We live in a small town.',
  'Min bror spelar fotboll.': 'My brother plays football.',
  'Katten sover på soffan.': 'The cat sleeps on the sofa.',
  'Farmor bakar en tårta.': 'Grandma bakes a cake.',
  'Tycker du om pizza?': 'Do you like pizza?',
  'Var bor hon?': 'Where does she live?',
  'Är din syster hemma?': 'Is your sister at home?',
  'Kan jag låna din penna?': 'Can I borrow your pen?',
  'Vad heter din hund?': "What is your dog's name?",
  'När börjar filmen?': 'When does the film start?',
  'Hon går alltid till skolan.': 'She always walks to school.',
  'Han tycker inte om fisk.': 'He does not like fish.',
  'De äter aldrig kött.': 'They never eat meat.',
  'Jag stiger oftast upp tidigt.': 'I usually get up early.',
  'Vi spelar ibland tennis på söndagar.': 'We sometimes play tennis on Sundays.',
  'Hon är aldrig sen.': 'She is never late.'
};

DL.UPPGIFTER.forEach((u) => {
  ok(FACIT[u.sv] === u.en, `"${u.sv}" -> appen säger "${u.en}", facit säger "${FACIT[u.sv]}"`);
  ok(Array.isArray(u.ord) && u.ord.length > 0, `"${u.sv}": ord saknas`);
  ok(u.ord.join(' ') === u.en, `"${u.sv}": ord joinat (${u.ord.join(' ')}) är inte meningen (${u.en})`);
  ok(typeof u.forkl === 'string' && u.forkl.length > 20, `"${u.sv}": förklaringen är för kort`);
  ok(typeof u.hint === 'string' && u.hint.length > 5, `"${u.sv}": ledtråden saknas`);
});

/* ---------- 2. nivåerna: sex var, rätt slag per nivå ---------- */
[1, 2, 3].forEach((n) => {
  const antal = DL.UPPGIFTER.filter((u) => u.niva === n).length;
  ok(antal === 6, `nivå ${n} har ${antal} uppgifter (väntat 6)`);
});
ok(DL.UPPGIFTER.length === 18, `appen har ${DL.UPPGIFTER.length} uppgifter (väntat 18)`);

const n1 = DL.UPPGIFTER.filter((u) => u.niva === 1);
const n2 = DL.UPPGIFTER.filter((u) => u.niva === 2);
const n3 = DL.UPPGIFTER.filter((u) => u.niva === 3);
n1.forEach((u) => ok(!u.en.endsWith('?'), `nivå 1 ska vara påståenden, men "${u.en}" är en fråga`));
n1.forEach((u) => ok(u.ord.length >= 4 && u.ord.length <= 6, `nivå 1: "${u.en}" har ${u.ord.length} ord`));
n2.forEach((u) => ok(u.en.endsWith('?'), `nivå 2 ska vara frågor, men "${u.en}" är inte det`));
n3.forEach((u) => ok(!u.en.endsWith('?'), `nivå 3 ska vara adverbial/nekande, men "${u.en}" är en fråga`));
/* nivå 3 tränar adverbens eller nekandens plats */
const NEK = /\b(not|never)\b/;
const ADV = /\b(always|usually|sometimes)\b/;
n3.forEach((u) => ok(NEK.test(u.en) || ADV.test(u.en),
  `nivå 3: "${u.en}" har varken frekvensadverb eller nekande`));

/* ---------- 3. nivå 2: frågan börjar med hjälpverb eller frågeord ---------- */
const FRAGEORD = ['Do', 'Where', 'Is', 'Can', 'What', 'When', 'Does', 'Are', 'Who', 'Why'];
n2.forEach((u) => ok(FRAGEORD.includes(u.ord[0]),
  `nivå 2: "${u.en}" börjar inte med ett hjälpverb eller frågeord`));

/* ---------- 4. ordningen är entydig nog: rätt mening, ingen annan likadan ---------- */
const meningar = DL.UPPGIFTER.map((u) => u.en);
ok(new Set(meningar).size === meningar.length, 'två uppgifter har samma engelska mening');
const svenska = DL.UPPGIFTER.map((u) => u.sv);
ok(new Set(svenska).size === svenska.length, 'två uppgifter har samma svenska betydelse');
/* dubbletter av samma ord är tillåtna (the … the), men rätt ordning ska vara den appen säger */
DL.UPPGIFTER.forEach((u) => ok(u.ord.slice().join(' ') === u.en, `"${u.en}": ordningen stämmer inte`));

/* ---------- 5. rösttäckning ---------- */
const behov = [...new Set(DL.allaMeningar().map((r) => r.text))];
behov.forEach((s) => ok(typeof s === 'string' && s.length > 0, 'tom replik i listan'));
const stemText = stemmer.map((r) => r.text);
stemText.forEach((s) => ok(behov.includes(s), `stemmer.json har en replik appen inte säger: ${s.slice(0, 40)}`));
behov.forEach((s) => ok(stemText.includes(s), `repliken saknas i stemmer.json: ${s.slice(0, 40)}`));
ok(stemmer.length === behov.length, `stemmer.json har ${stemmer.length} rader, väntat ${behov.length}`);
/* engelska meningar ska ha engelsk röst, svenska repliker svensk */
DL.UPPGIFTER.forEach((u) => {
  const e = stemmer.find((r) => r.text === u.en);
  ok(e && e['röst'] === 'en', `"${u.en}" ska ha rösten en`);
  const s = stemmer.find((r) => r.text === u.sv);
  ok(s && s['röst'] === 'sv', `"${u.sv}" ska ha rösten sv`);
});

const lines = fs.readFileSync(path.join(__dirname, 'public', 'ljud', 'lines.js'), 'utf8');
const map = JSON.parse(lines.replace(/^window\.__ROST\s*=\s*/, '').replace(/;\s*$/, ''));
stemText.forEach((s) => ok(!!map[s], `replik saknar mp3-fil: ${s.slice(0, 40)}`));
ok(Object.keys(map).length === stemmer.length, `lines.js har ${Object.keys(map).length} nycklar, stemmer.json ${stemmer.length}`);

/* ---------- 6. ingen talsyntes, kodsnutten med, svenska ---------- */
['app.js', 'data.js', 'index.html', path.join('ljud', 'rosten.js')].forEach((f) => {
  const p = path.join(__dirname, 'public', f);
  ok(!/speechSynthesis/.test(fs.readFileSync(p, 'utf8')), `${f} innehåller speechSynthesis`);
});
ok(html.includes('skolappar.org/kotten.js'), 'kodsnutten kotten.js saknas');
ok(/lang="sv"/.test(html), 'html lang="sv" saknas');
ok(fs.existsSync(path.join(__dirname, 'public', 'favicon.svg')), 'favicon.svg saknas');
ok(fs.existsSync(path.join(__dirname, 'public', 'site.webmanifest')), 'site.webmanifest saknas');
ok(fs.existsSync(path.join(__dirname, 'public', 'kort.png')), 'kort.png (kortbilden) saknas');

/* ---------- 7. app.js bygger meningen och talar med __rost ---------- */
ok(/function laggTile/.test(app) && /function taBort/.test(app), 'app.js saknar laggTile/taBort');
ok(/function kolla/.test(app), 'app.js saknar kolla');
ok(/data-bricka/.test(app) && /data-plats/.test(app), 'app.js gör inte brickorna tryckbara');
ok(/nastaBricka/.test(app), 'app.js saknar nästa-bricka-ledtråden');
ok(/#nasta/.test(app) && /#nivaKnapp/.test(app), 'app.js kopplar inte Nästa eller nivåknappen');
ok(/__rost/.test(app) && !/speechSynthesis/.test(app), 'app.js ska tala med __rost och aldrig talsyntes');

console.log(`${DL.UPPGIFTER.length} uppgifter (${[1,2,3].map((n)=>DL.UPPGIFTER.filter((u)=>u.niva===n).length).join('/')}), ${behov.length} repliker, ${stemmer.filter((r)=>r['röst']==='en').length} engelska`);
if (fel.length) {
  console.log(fel.map((f) => '  FEL ' + f).join('\n'));
  console.log(`\n${fel.length} fel`);
  process.exit(1);
}
console.log('0 fel');
