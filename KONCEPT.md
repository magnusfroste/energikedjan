# Energikedjan – koncept

**Mål (en sak):** Energins väg genom en maskin – att energi inte försvinner utan byter form,
och att en del former är högvärdiga medan värme som spridit sig är lågvärdig.

**Målgrupp:** fysik åk 7–9 (12–15 år). En runda ≈ 5 minuter.

**Kärnmekanik (touch först):** En enhet (boll som faller, cykel som bromsar, vattenkraftverk,
glödlampa …) ritas i kod. Framför den en kedja av tomma rutor. Barnet trycker på en energiform i
brickbrickan och formen hamnar i nästa tomma ruta; tryck på en fylld ruta tar tillbaka den.
När kedjan är full kontrolleras den. Rätt → stjärna + förklaring. Fel → brickan går tillbaka,
en ledtråd sägs, efter två försök pulserar rätt bricka.

**Nivåer:**
- Nivå 1: två led (en omvandling), 5 uppgifter.
- Nivå 2: tre led, 5 uppgifter.
- Nivå 3: två–tre led **plus** en kvalitetsfråga efter kedjan: är slutformen högvärdig (kan
  användas igen) eller lågvärdig värme? 4 uppgifter.

**Belöning barnet kan berätta om:** stjärnor per nivå och en slutruta (”Alla nivåer klara – N stjärnor”).

**Vad barnet lär:** energiprincipen (energi är oförstörbar och omvandlas), energikedjor i
vardagliga maskiner, och energikvalitet (elenergi och ljus är högvärdiga; spridd värme är lågvärdig).

**Lgr22, fysik åk 7–9 (FY.7-9.1.4), ordagrant ur Skolverkets läroplanstext:**
”Energins flöde och oförstörbarhet samt olika energislags kvalitet.”

**Varför det funkar på iPad:** två tryck per bricka, ingen dragning; allt ritas i kod; frågan står
skriven och läses upp som färdig mp3-fil, så appen fungerar med ljudet avstängt.

## Testplan (mätbara krav)
1. Spelbart med bara fingrar – varje bricka och ruta ≥ 44 px.
2. Allt ryms på en skärm: `scrollHeight-innerHeight = 0` och `scrollWidth-innerWidth = 0` i
   1024×768, 768×1024, 390×844, 1440×900.
3. Svensk text i barnets nivå, å/ä/ö, ”du” inte ”ni”, decimalkomma.
4. Rätt faktа – `verify.cjs` räknar om varje kedja mot en handskriven faktatabell, varje
   energiform finns i FORMER, varje uppgift har exakt en lösning, inga dubbletter i kedjan,
   varje mening har en mp3-fil, ingen `speechSynthesis` i koden.
5. Ingen inloggning, ingen reklam, inga länkar ut, inga uppgifter om barn.
