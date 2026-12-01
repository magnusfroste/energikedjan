/* data.js – Energikedjan. Energiformer och uppgifter, verifierade av verify.cjs mot faktatabellen. */
(function () {
  const FORMER = {
    lage:   { namn: 'lägesenergi',            farg: '#3B6BE0' },
    rorelse:{ namn: 'rörelseenergi',          farg: '#129B8C' },
    el:     { namn: 'elenergi',               farg: '#D9A21B' },
    kemisk: { namn: 'kemisk energi',          farg: '#D9702B' },
    ljus:   { namn: 'strålningsenergi (ljus)',farg: '#E4B41E' },
    varme:  { namn: 'värmeenergi',            farg: '#C9453D' },
    ljud:   { namn: 'ljudenergi',             farg: '#7E55C8' }
  };

  /* varje uppgift: en enhet, kedjan i rätt ordning, lockbeten i brickan, fråga + förklaring.
     kvalitet: 'hög' om slutformen kan användas igen (el/ljus), 'låg' om den är spridd värme. */
  const UPPGIFTER = [
    /* Nivå 1 – en omvandling */
    { niva:1, enhet:'boll', kedja:['lage','rorelse'], extra:['el','ljud'],
      fraga:'Bollen faller från hyllan. Vilken energi har den först – och vilken har den när den faller?',
      forklaring:'Lägesenergi blir rörelseenergi när bollen faller. Energin är kvar hela tiden, bara formen byts.' },
    { niva:1, enhet:'cykel', kedja:['rorelse','varme'], extra:['kemisk','ljud'],
      fraga:'Cykeln bromsar in. Vad blir rörelseenergin?',
      forklaring:'När bromsarna tar emot blir rörelseenergin värme i bromsklossen. Energin är kvar, men svårare att använda.' },
    { niva:1, enhet:'ficklampa', kedja:['kemisk','el'], extra:['varme','rorelse'],
      fraga:'Ficklampan lyser på ett batteri. Vilken energi lagras i batteriet, och vad blir den i ledningen?',
      forklaring:'Batteriet lagrar kemisk energi. Den blir elenergi i ledningen fram till lampan.' },
    { niva:1, enhet:'hoftalare', kedja:['el','ljud'], extra:['kemisk','ljus'],
      fraga:'Högtalaren spelar musik. Vilken energi kommer in, och vilken kommer ut?',
      forklaring:'Elenergin får membranet att svänga fram och tillbaka, och då uppstår ljudenergi.' },
    { niva:1, enhet:'eld', kedja:['kemisk','varme'], extra:['el','rorelse'],
      fraga:'Veden brinner i kaminen. Vilken energi är lagrad i veden, och vad blir den?',
      forklaring:'Veden lagrar kemisk energi. När den brinner blir energin värme och ljus.' },

    /* Nivå 2 – tre led */
    { niva:2, enhet:'vattenkraft', kedja:['lage','rorelse','el'], extra:['kemisk','ljud'],
      fraga:'Vattnet i dammen faller ner genom kraftverket. Följ energin hela vägen.',
      forklaring:'Vattnet högt upp har lägesenergi. Den blir rörelseenergi i fallet, och turbinen och generatorn gör elenergi av den.' },
    { niva:2, enhet:'dynamo', kedja:['rorelse','el','ljus'], extra:['kemisk','varme'],
      fraga:'Cykelns dynamo får lampan att lysa. Följ energin från hjulet till lampan.',
      forklaring:'Hjulets rörelseenergi blir elenergi i dynamon, och elenergin blir ljus i lampan.' },
    { niva:2, enhet:'solpanel', kedja:['ljus','el','kemisk'], extra:['ljud','varme'],
      fraga:'Solpanelen laddar ett batteri. Följ energin från solen till batteriet.',
      forklaring:'Solens strålningsenergi blir elenergi i panelen, och batteriet lagrar den som kemisk energi.' },
    { niva:2, enhet:'springer', kedja:['kemisk','rorelse','varme'], extra:['el','ljud'],
      fraga:'Du springer en runda och blir varm. Följ energin från maten till kroppen.',
      forklaring:'Maten är kemisk energi. Den blir rörelseenergi i benen, och en del blir värme – därför blir du varm.' },
    { niva:2, enhet:'vindkraft', kedja:['rorelse','el','ljus'], extra:['kemisk','varme'],
      fraga:'Vindkraftverket ger el till en lampa i stugan. Följ energin från vinden till ljuset.',
      forklaring:'Vindens rörelseenergi driver rotorbladen, generatorn gör elenergi, och lampan gör ljus av den.' },

    /* Nivå 3 – kedja + energikvalitet */
    { niva:3, enhet:'vattenkraft', kedja:['lage','rorelse','el'], extra:['varme','kemisk'], kvalitet:'hög',
      fraga:'Vattnets väg genom kraftverket. Följ energin – och bedöm sedan energin som kommer ut.',
      forklaring:'Lägesenergi blir rörelseenergi och sedan elenergi. Elenergi är högvärdig: den kan omvandlas igen och göra nytt arbete.' },
    { niva:3, enhet:'glodlampa', kedja:['el','ljus','varme'], extra:['kemisk','rorelse'], kvalitet:'låg',
      fraga:'En glödlampa lyser i rummet. Följ energin – och bedöm sedan energin som kommer ut.',
      forklaring:'Elenergi blir ljus och värme. Värmen sprids i rummet och är lågvärdig: den kan inte längre göra nytt arbete.' },
    { niva:3, enhet:'buss', kedja:['rorelse','varme'], extra:['el','kemisk'], kvalitet:'låg',
      fraga:'Bussen bromsar vid hållplatsen. Följ energin – och bedöm sedan energin som kommer ut.',
      forklaring:'Bussens rörelseenergi blir värme i bromsarna. Värmen sprids och är lågvärdig – energin finns kvar men är svår att använda.' },
    { niva:3, enhet:'solcell', kedja:['ljus','el','ljus'], extra:['kemisk','varme'], kvalitet:'hög',
      fraga:'En solcell driver en lampa. Följ energin – och bedöm sedan energin som kommer ut.',
      forklaring:'Solens strålningsenergi blir elenergi och sedan ljus igen. Elenergi och ljus är högvärdiga och kan användas på nytt.' }
  ];

  const FRASER = {
    start: 'Energikedjan. Följ energin genom maskinen och tryck brickorna i rätt ordning.',
    niva: ['Nivå 1. Energin byter form en gång.',
           'Nivå 2. Nu är kedjan tre led lång.',
           'Nivå 3. Följ energin hela vägen och bedöm om den är högvärdig eller lågvärdig.'],
    ratt: 'Rätt! Kedjan stämmer.',
    fel1: 'Inte riktigt. Tänk på vad energin blir härnäst.',
    fel2: 'Titta på den bricka som pulserar – den kommer härnäst.',
    kvalitetsfraga: 'Energin försvinner aldrig. Men kan den användas igen?',
    hög: 'Högvärdig energi – den kan göras om och användas igen.',
    låg: 'Lågvärdig värme – den har spridit sig och kan inte göra nytt arbete.',
    klarniva: 'Nivån är klar!',
    klar: 'Alla nivåer klara!'
  };

  window.ENERGI = { FORMER, UPPGIFTER, FRASER };
})();
