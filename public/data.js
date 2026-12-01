/* data.js – Ordföljden. Engelska meningar byggs av ord i oordning, åk 7–9.
   Kunskapskrav: Lgr22 EN.7-9.2.7 (språkliga företeelser, däribland grammatiska
   strukturer och satsbyggnad). Ingen talsyntes – alla repliker är inspelade mp3. */
window.DL = (function () {
  'use strict';

  var UPPGIFTER = [];
  function u(niva, sv, en, forkl, hint) {
    UPPGIFTER.push({
      niva: niva,
      sv: sv,                 // svensk betydelse – det barnet ska bygga
      en: en,                 // den riktiga engelska meningen
      ord: en.split(' '),     // rätt ordning, ord för ord
      forkl: forkl,           // svensk förklaring som visas efter rätt svar
      hint: hint              // riktad ledtråd efter första felet
    });
  }

  /* ---------- Nivå 1: enkla påståenden (subjekt – verb – resten) ---------- */
  u(1, 'Hunden äter benet.',
    'The dog eats the bone.',
    'The dog eats the bone. – Hunden äter benet. Subjektet (The dog) står först, sedan verbet (eats) och sist objektet (the bone).',
    'Börja med vem som gör något – subjektet står först.');
  u(1, 'Flickan läser en bok.',
    'The girl reads a book.',
    'The girl reads a book. – Flickan läser en bok. På engelska kommer subjektet före verbet: The girl reads.',
    'Vem läser? Personen står först i meningen.');
  u(1, 'Vi bor i en liten stad.',
    'We live in a small town.',
    'We live in a small town. – Vi bor i en liten stad. Först vem, sedan verbet, och platsen allra sist.',
    'Först vem, sedan verbet, och platsen sist.');
  u(1, 'Min bror spelar fotboll.',
    'My brother plays football.',
    'My brother plays football. – Min bror spelar fotboll. Subjektet (My brother) står före verbet (plays).',
    'Subjektet My brother står före verbet plays.');
  u(1, 'Katten sover på soffan.',
    'The cat sleeps on the sofa.',
    'The cat sleeps on the sofa. – Katten sover på soffan. Platsen (on the sofa) kommer efter verbet.',
    'Var sover katten? Platsen står sist.');
  u(1, 'Farmor bakar en tårta.',
    'Grandma bakes a cake.',
    'Grandma bakes a cake. – Farmor bakar en tårta. Subjekt, verb och sist det som blir bakat.',
    'Vem bakar? Personen står först.');

  /* ---------- Nivå 2: frågor (hjälpverb och ordföljd) ---------- */
  u(2, 'Tycker du om pizza?',
    'Do you like pizza?',
    'Do you like pizza? – Tycker du om pizza? En fråga i presens börjar med Do, sedan subjektet och verbet i grundform.',
    'Frågan börjar med hjälpverbet Do.');
  u(2, 'Var bor hon?',
    'Where does she live?',
    'Where does she live? – Var bor hon? Frågeordet står först, sedan does, subjektet och sist verbet i grundform.',
    'Frågeordet Where står allra först.');
  u(2, 'Är din syster hemma?',
    'Is your sister at home?',
    'Is your sister at home? – Är din syster hemma? Med verbet be byter verbet och subjektet plats: Is your sister …?',
    'Verbet Is flyttar fram före subjektet.');
  u(2, 'Kan jag låna din penna?',
    'Can I borrow your pen?',
    'Can I borrow your pen? – Kan jag låna din penna? Hjälpverbet Can står först, sedan subjektet och verbet.',
    'Hjälpverbet Can står först.');
  u(2, 'Vad heter din hund?',
    "What is your dog's name?",
    "What is your dog's name? – Vad heter din hund? Frågeordet What står först, sedan verbet is.",
    'Frågeordet What står först.');
  u(2, 'När börjar filmen?',
    'When does the film start?',
    'When does the film start? – När börjar filmen? Efter When kommer does, sedan subjektet och verbet.',
    'When, sedan does, subjekt, verb.');

  /* ---------- Nivå 3: adverbial och nekande (var står adverbet?) ---------- */
  u(3, 'Hon går alltid till skolan.',
    'She always walks to school.',
    'She always walks to school. – Hon går alltid till skolan. Tidsadverbet always står FÖRE verbet, inte efter.',
    'alltid = always står före verbet walks.');
  u(3, 'Han tycker inte om fisk.',
    'He does not like fish.',
    'He does not like fish. – Han tycker inte om fisk. Nekande presens: does not, och sedan verbet i grundform.',
    'Nekande: does not, sedan verbet like.');
  u(3, 'De äter aldrig kött.',
    'They never eat meat.',
    'They never eat meat. – De äter aldrig kött. never står före verbet eat.',
    'aldrig = never står före verbet eat.');
  u(3, 'Jag stiger oftast upp tidigt.',
    'I usually get up early.',
    'I usually get up early. – Jag stiger oftast upp tidigt. usually står före verbet get.',
    'oftast = usually står före get.');
  u(3, 'Vi spelar ibland tennis på söndagar.',
    'We sometimes play tennis on Sundays.',
    'We sometimes play tennis on Sundays. – Vi spelar ibland tennis på söndagar. sometimes före verbet, och tiden allra sist.',
    'ibland = sometimes före play; tiden på söndagar sist.');
  u(3, 'Hon är aldrig sen.',
    'She is never late.',
    'She is never late. – Hon är aldrig sen. Efter verbet be (is) står adverbet EFTER: is never. Jämför: She always walks (före).',
    'Efter is står never efter verbet: is never.');

  /* ---------- fasta repliker ---------- */
  var FRASER = {
    intro: 'Ordföljden. Här bygger du engelska meningar av ord som ligger i oordning. ' +
      'Tryck på orden i rätt ordning, precis som de ska stå i meningen. Du får veta vad meningen betyder på svenska. ' +
      'Rätt svar ger en stjärna, och fel kostar inget: orden går tillbaka och du försöker igen.',
    niva: [
      'Nivå 1. Bygg meningen. Subjektet står först.',
      'Nivå 2. Nu är det frågor. Tänk på var hjälpverbet står.',
      'Nivå 3. Nu kommer adverbial och nekande. Tänk på var adverbet står.'
    ],
    fel2: 'Titta på brickan som pulserar – det ordet ska stå näst i meningen.',
    klarniva: 'Nivån är klar!',
    klar: 'Alla nivåer klara!'
  };

  /* ledtråd efter första felet: uppgiftens egen, annars en allmän */
  function fel1Text(u) {
    return u.hint || 'Nästan. Tänk på ordningen: först subjektet, sedan verbet.';
  }

  function fragaText(u) { return u.sv; }

  /* alla meningar appen säger (röst + text) – generate.py bygger ljudet ur denna */
  function allaMeningar() {
    var ut = [
      { text: FRASER.intro, röst: 'sv' },
      { text: FRASER.niva[0], röst: 'sv' },
      { text: FRASER.niva[1], röst: 'sv' },
      { text: FRASER.niva[2], röst: 'sv' },
      { text: FRASER.fel2, röst: 'sv' },
      { text: FRASER.klarniva, röst: 'sv' },
      { text: FRASER.klar, röst: 'sv' }
    ];
    UPPGIFTER.forEach(function (u) {
      ut.push({ text: u.sv, röst: 'sv' });
      ut.push({ text: u.en, röst: 'en' });
      ut.push({ text: fel1Text(u), röst: 'sv' });
    });
    return ut;
  }

  return {
    UPPGIFTER: UPPGIFTER,
    FRASER: FRASER,
    fragaText: fragaText,
    fel1Text: fel1Text,
    allaMeningar: allaMeningar
  };
})();
