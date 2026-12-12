# Energikedjan

Peka energiformerna i rätt ordning och följ energin genom maskinen – högvärdig eller lågvärdig?

![Energikedjan](public/kort.png)

**Spela:** https://energikedjan.skolappar.org · **På Skolappar:** [skolappar.org/app/energikedjan](https://www.skolappar.org/app/energikedjan) · öppen källkod (MIT)

## Om appen

Energikedjan tränar energins flöde, oförstörbarhet och energislags kvalitet i fysik åk 7–9 (FY.7-9.1.4). Energi försvinner aldrig – den byter bara form. En enhet ritas i kod (en boll som faller, en cykel som bromsar, ett vattenkraftverk, en glödlampa …) och framför den står en kedja av tomma rutor. Eleven trycker på en energiform i brickbrickan och formen hamnar i nästa ruta; ett tryck på en fylld ruta tar tillbaka den.

Nivå 1 är en enda omvandling (två led): bollen som faller (lägesenergi → rörelseenergi), cykeln som bromsar (rörelseenergi → värmeenergi), batteriet som ger el, högtalaren som ger ljud, veden som brinner. Nivå 2 gör kedjan tre led lång: vattenkraftverket (lägesenergi → rörelseenergi → elenergi), cykeldynamon, solpanelen som laddar ett batteri, maten som blir rörelse och värme, vinden som blir ljus i en stuga. Nivå 3 följer kedjan och ställer sedan en fråga om energin som kommer ut: är den högvärdig (elenergi, ljus – kan användas igen) eller lågvärdig värme som spridit sig i rummet?

Frågan skrivs och läses upp, rätt svar blir grönt och ger en stjärna, och fel svar kostar inget – brickan går tillbaka, en ledtråd sägs och efter två försök pulserar rätt bricka. 14 uppgifter i tre nivåer, ungefär fem minuter för en hel runda. Fjorton uppgifter, tre nivåer, och alla meningar finns både skrivna och som färdiga svenska röstfiler, så appen fungerar med ljudet avstängt. Ingen tidsgräns, inget som tar slut, ingen inloggning, ingen reklam och inga länkar ut. Faktan bygger på läroböckernas energilära (energiprincipen och energikvalitet); källan för kunskapskravet är Skolverket, Lgr22.

## Läroplanen

Energikedjan följer Lgr22 och tränar det här centrala innehållet:

- **Fysik, åk 7–9 – Fysiken i naturen och samhället:** Energins flöde och oförstörbarhet samt olika energislags kvalitet. Olika typer av energikällor samt deras för- och nackdelar för samhället och miljön. (FY.7-9.1.4)

## Om Skolappar

Energikedjan är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Energikedjan körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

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
