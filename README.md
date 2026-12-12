# Ordföljden

Bygg engelska meningar genom att trycka orden i rätt ordning. Påståenden, frågor och adverbial – engelska åk 7–9.

![Ordföljden](public/kort.png)

**Spela:** https://ordfoljden.skolappar.org · **På Skolappar:** [skolappar.org/app/ordfoljden](https://www.skolappar.org/app/ordfoljden) · öppen källkod (MIT)

## Om appen

Ordföljden tränar engelsk satsbyggnad: var subjekt, verb, hjälpverb, frågeord och adverbial står i en mening. Orden i meningen ligger i oordning som brickor och eleven trycker dem i den ordning de ska stå – ordet hamnar i meningen. Ett tryck på ett placerat ord tar tillbaka det. Meningen rättas automatiskt när alla ord är på plats.

Tre nivåer, sex meningar i varje:
• Nivå 1 – påståenden: subjektet först, sedan verbet, sedan resten (The dog eats the bone.).
• Nivå 2 – frågor: hjälpverbet Do/Does främst, frågeordet allra först, och inversion med be (Do you like pizza? Where does she live?).
• Nivå 3 – adverbial och nekande: tids- och frekvensadverbial före verbet men efter be, samt does not.

Varje mening visas först på svenska och läses upp, och den färdiga engelska meningen läses upp på engelska (inspelad röst, mp3 – ingen talsyntes). Ett rätt svar ger en stjärna om det kom på första försöket; ett fel kostar ingen stjärna. Efter ett fel kommer en riktad ledtråd ("Börja med vem som gör något – subjektet står först"), efter två försök pulserar nästa bricka. All text finns också skriven, så appen fungerar med ljudet avstängt.

Appen lär: engelsk ordföljd i påståenden, frågor och med adverbial, och att bygga en mening i rätt ordning.

## Läroplanen

Ordföljden följer Lgr22 och tränar det här centrala innehållet:

- **Engelska, åk 7–9 – Lyssna och läsa – reception:** Språkliga företeelser, däribland uttal, grammatiska strukturer och satsbyggnad, ord med olika stilvärden och fasta språkliga uttryck samt stavning, i det språk eleverna möter. (EN.7-9.2.7)
- **Engelska, åk 7–9 – Tala, skriva och samtala – produktion och interaktion:** Språkliga företeelser, däribland uttal, ord och fasta språkliga uttryck, grammatiska strukturer och satsbyggnad samt stavning i elevernas egen produktion och interaktion. (EN.7-9.3.3)

## Om Skolappar

Ordföljden är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Ordföljden körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
