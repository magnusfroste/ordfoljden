/* app.js – Ordföljden. Engelsk ordföljd och satsbyggnad, åk 7–9 (EN.7-9.2.7).
   Orden ligger i oordning; eleven trycker dem i rätt ordning och bygger meningen.
   Ingen talsyntes – bara färdiga mp3-filer via window.__rost. */
(function () {
'use strict';
const DL = window.DL;
const UPPGIFTER = DL.UPPGIFTER;
const $ = (s) => document.querySelector(s);

const S = {
  niva: 1,
  upp: [],
  i: 0,
  bricka: [],      // brickor kvar att trycka på: {id, ord}
  placerade: [],   // brickor som står i meningen, i ordning
  fel: 0,
  stjarnor: [0, 0, 0],
  lage: 'spel',
  ljud: true,
  klar: false,
  puls: null,      // id på brickan som ska pulsera
  last: 0
};

/* ---------- röst: bara färdiga mp3-filer, ingen talsyntes ---------- */
function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}

/* ---------- Kotten (egen SVG, fem uttryck) ---------- */
function kotten(uttryck) {
  const mun = { glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2', hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0', nyfiken: 'M46 64 a10 10 0 0 0 20 0' }[uttryck] || 'M40 62 q20 16 40 0';
  const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">
    <ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>
    <ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>
    <path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>
    <path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>
    <circle cx="60" cy="86" r="20" fill="#8A5A33"/>
    <circle cx="60" cy="84" r="16" fill="#A97245"/>
    <g transform="${blick}">
      <circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>
      <circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>
    </g>
    <circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <path d="${mun}" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- HUD ---------- */
function ritaHud() {
  $('#nivaKnapp').textContent = 'Nivå ' + S.niva;
  $('#stjarnText').textContent = S.stjarnor[S.niva - 1];
  const n = S.upp.length;
  let html = '';
  for (let k = 0; k < n; k++) {
    const cls = k < S.i ? 'gjord' : (k === S.i ? 'nu' : '');
    html += `<i class="${cls}"></i>`;
  }
  $('#prickar').innerHTML = html;
}

/* ---------- meningen och brickan ---------- */
function ritaMening() {
  const u = S.upp[S.i];
  let html = '';
  S.placerade.forEach((b) => {
    html += `<button class="ruta" data-plats="${b.id}" type="button" aria-label="Ta bort ${b.ord}">${b.ord}</button>`;
  });
  if (!S.klar && S.placerade.length < u.ord.length) {
    html += `<span class="tom" aria-hidden="true">?</span>`;
  }
  $('#mening').innerHTML = html;
}

function ritaBricka() {
  const puls = S.puls;
  $('#bricka').innerHTML = S.bricka.map((b) => {
    const cls = ['bricka'];
    if (puls === b.id) cls.push('puls');
    return `<button class="${cls.join(' ')}" data-bricka="${b.id}" type="button" aria-label="Tryck på ${b.ord}">${b.ord}</button>`;
  }).join('');
}

function ritaAllt() { ritaHud(); ritaMening(); ritaBricka(); }

/* ---------- spel ---------- */
function startaNivå(n) {
  S.niva = n;
  S.upp = UPPGIFTER.filter((u) => u.niva === n);
  S.i = 0;
  S.stjarnor[n - 1] = 0;
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  $('#ruta').hidden = true;
  window.skolappar?.event('level', n);
  window.skolappar?.event('round_start');
  tala(DL.FRASER.niva[n - 1]);
  visaUppgift();
}

function blanda(arr) {
  const a = arr.slice();
  for (let k = a.length - 1; k > 0; k--) {
    const j = Math.floor(Math.random() * (k + 1));
    const t = a[k]; a[k] = a[j]; a[j] = t;
  }
  return a;
}

function visaUppgift() {
  const u = S.upp[S.i];
  S.lage = 'spel';
  S.fel = 0;
  S.klar = false;
  S.puls = null;
  S.placerade = [];
  S.bricka = blanda(u.ord.map((ord, idx) => ({ id: 'b' + idx, ord: ord })));
  $('#fragText').textContent = 'Bygg den engelska meningen:';
  $('#svText').textContent = u.sv;
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  $('#nasta').hidden = true;
  tala(u.sv);
  ritaAllt();
  S.last = performance.now();
}

/* brickan som ska stå näst i meningen */
function nastaBricka() {
  const u = S.upp[S.i];
  const behov = u.ord[S.placerade.length];
  const b = S.bricka.find((x) => x.ord === behov);
  return b ? b.id : null;
}

function laggTile(id) {
  if (S.lage !== 'spel' || S.klar) return;
  const idx = S.bricka.findIndex((b) => b.id === id);
  if (idx < 0) return;
  const b = S.bricka.splice(idx, 1)[0];
  S.placerade.push(b);
  S.puls = null;
  ritaAllt();
  S.last = performance.now();
  const u = S.upp[S.i];
  if (S.placerade.length === u.ord.length) kolla();
}

function taBort(id) {
  if (S.lage !== 'spel' || S.klar) return;
  const idx = S.placerade.findIndex((b) => b.id === id);
  if (idx < 0) return;
  const b = S.placerade.splice(idx, 1)[0];
  S.bricka.push(b);
  S.puls = null;
  ritaAllt();
  S.last = performance.now();
}

function kolla() {
  const u = S.upp[S.i];
  const rätt = S.placerade.every((b, k) => b.ord === u.ord[k]);
  if (rätt) {
    S.klar = true;
    if (S.fel === 0) S.stjarnor[S.niva - 1]++;
    $('#svarText').textContent = u.forkl;
    $('#svarText').className = 'ratt';
    tala(u.en);
    $('#nasta').hidden = false;
    ritaAllt();
  } else {
    S.fel++;
    /* behåll den rätta inledningen, skicka tillbaka resten */
    let k = 0;
    while (k < S.placerade.length && S.placerade[k].ord === u.ord[k]) k++;
    const kvar = S.placerade.slice(0, k);
    const tillbaka = S.placerade.slice(k);
    S.placerade = kvar;
    S.bricka = S.bricka.concat(tillbaka);
    let text;
    if (S.fel === 1) {
      text = DL.fel1Text(u);
    } else {
      text = DL.FRASER.fel2;
      S.puls = nastaBricka();
      window.skolappar?.event('hint');
    }
    $('#svarText').textContent = text;
    $('#svarText').className = 'fel';
    tala(text);
    ritaAllt();
  }
  S.last = performance.now();
}

function nästa() {
  $('#nasta').hidden = true;
  if (S.i + 1 < S.upp.length) { S.i++; visaUppgift(); return; }
  klarniva();
}

function klarniva() {
  const st = S.stjarnor[S.niva - 1];
  const sista = S.niva >= 3;
  const tot = S.stjarnor.reduce((a, b) => a + b, 0);
  window.skolappar?.event('round_done', Math.round(100 * st / S.upp.length));
  S.lage = 'ruta';
  $('#ruta').hidden = false;
  $('#rutaKotte').innerHTML = kotten(sista ? 'firar' : 'hejar');
  $('#rutaText').textContent = sista ? DL.FRASER.klar : DL.FRASER.klarniva;
  $('#rutaSiffra').textContent = sista
    ? 'Du klarade alla nivåer med ' + tot + ' stjärnor av ' + UPPGIFTER.length + '.'
    : 'Nivå ' + S.niva + ': ' + st + ' av ' + S.upp.length + ' stjärnor.';
  $('#rutaKnapp').textContent = sista ? '↻' : 'Nivå ' + (S.niva + 1);
  $('#rutaKnapp').onclick = () => {
    $('#ruta').hidden = true;
    if (sista) { S.stjarnor = [0, 0, 0]; startaNivå(1); }
    else startaNivå(S.niva + 1);
  };
  tala(sista ? DL.FRASER.klar : DL.FRASER.klarniva);
}

/* ---------- start ---------- */
function init() {
  $('#startkotte').innerHTML = kotten('glad');
  $('#spela').addEventListener('click', () => startaNivå(1));
  $('#nasta').addEventListener('click', nästa);
  $('#nivaKnapp').addEventListener('click', () => startaNivå(S.niva % 3 + 1));
  $('#bricka').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-bricka]');
    if (b) laggTile(b.dataset.bricka);
  });
  $('#mening').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-plats]');
    if (b) taBort(b.dataset.plats);
  });
  $('#ljud').addEventListener('click', () => {
    S.ljud = !S.ljud;
    $('#ljud').textContent = S.ljud ? '🔊' : '🔇';
    $('#ljud').setAttribute('aria-pressed', String(S.ljud));
    if (!S.ljud) { window.__rostStopp && window.__rostStopp(); window.skolappar?.event('sound_off'); }
  });
  /* tangentbord: 1–9 trycker på brickan med den siffran, Backspace tar bort, Enter går vidare */
  document.addEventListener('keydown', (e) => {
    if ($('#spel').hidden) return;
    if (e.key === 'Enter') { if (S.klar) nästa(); e.preventDefault(); return; }
    if (e.key === 'Backspace') { if (S.placerade.length) taBort(S.placerade[S.placerade.length - 1].id); e.preventDefault(); return; }
    const n = parseInt(e.key, 10);
    if (n >= 1 && n <= 9 && S.bricka[n - 1]) laggTile(S.bricka[n - 1].id);
  });
  /* vägledning: pulsa nästa ord efter 9 s stillhet */
  setInterval(() => {
    if (document.hidden || S.klar || S.lage !== 'spel') return;
    if (S.puls) return;
    if (performance.now() - S.last < 9000) return;
    S.puls = nastaBricka();
    if (S.puls) { ritaBricka(); window.skolappar?.event('hint'); }
    S.last = performance.now();
  }, 1000);
}

/* tyst startpunkt för spelkontroll */
window.__of = { S, startaNivå, visaUppgift, laggTile, taBort, kolla, nästa, ritaAllt, UPPGIFTER,
  nastaBricka, fragaText: DL.fragaText, fel1Text: DL.fel1Text };
document.addEventListener('DOMContentLoaded', init);
})();
