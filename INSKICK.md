# Inskick – Ordföljden (katalogen)

- **Titel:** Ordföljden
- **URL:** https://ordfoljden.shipholm.dev
- **Skapare:** Magnus Froste
- **Status:** pending (id `5107c90a-7011-4dad-88e7-580016a5d2e1`)
- **Kategorier:** Språk (ämne) · 7–9 (årskurs) · Öva (typ) · Alla enheter (enhet)
- **Lgr22:** EN.7-9.2.7, EN.7-9.3.3
- **Bild:** `/images/2718900882f6788f2eb179f5799ae4e9.png` (1200×900, spelmoment)

## Kort beskrivning (description)
Bygg engelska meningar genom att trycka orden i rätt ordning. Påståenden, frågor och adverbial –
engelska åk 7–9.

## Lång beskrivning (long_description)
Ordföljden tränar engelsk satsbyggnad: var subjekt, verb, hjälpverb, frågeord och adverbial står i
en mening. Orden i meningen ligger i oordning som brickor och eleven trycker dem i den ordning de
ska stå – ordet hamnar i meningen. Ett tryck på ett placerat ord tar tillbaka det. Meningen rättas
automatiskt när alla ord är på plats.

Tre nivåer, sex meningar i varje:
• Nivå 1 – påståenden: subjektet först, sedan verbet, sedan resten (The dog eats the bone.).
• Nivå 2 – frågor: hjälpverbet Do/Does främst, frågeordet allra först, och inversion med be
  (Do you like pizza? Where does she live?).
• Nivå 3 – adverbial och nekande: tids- och frekvensadverbial före verbet men efter be, samt
  does not.

Varje mening visas först på svenska och läses upp, och den färdiga engelska meningen läses upp på
engelska (inspelad röst, mp3 – ingen talsyntes). Ett rätt svar ger en stjärna om det kom på första
försöket; ett fel kostar ingen stjärna. Efter ett fel kommer en riktad ledtråd, efter två försök
pulserar nästa bricka. All text finns också skriven, så appen fungerar med ljudet avstängt.

Appen lär: engelsk ordföljd i påståenden, frågor och med adverbial, och att bygga en mening i rätt
ordning.

## Koppling till Lgr22 (get_curriculum, ordagrant)
- **EN.7-9.2.7** – "Språkliga företeelser, däribland uttal, grammatiska strukturer och satsbyggnad,
  ord med olika stilvärden och fasta språkliga uttryck samt stavning, i det språk eleverna möter."
- **EN.7-9.3.3** – "Språkliga företeelser, däribland uttal, ord och fasta språkliga uttryck,
  grammatiska strukturer och satsbyggnad samt stavning i elevernas egen produktion och interaktion."

## Teknik
Statisk app (HTML/CSS/JS, ingen byggkedja). Allt ljud är inspelat (sv-SE-SofieNeural för svenska,
en-GB-SoniaNeural för engelska meningar, rate −4 %), 61 mp3. Ingen talsyntes i koden
(`grep -c speechSynthesis` = 0). Ingen inloggning, inga annonser, inga länkar ut, inga
tredjepartsskript utom `https://www.skolappar.org/kotten.js`.
