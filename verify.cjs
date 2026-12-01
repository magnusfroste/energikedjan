#!/usr/bin/env node
/* verify.cjs – kontrollerar Energikedjans data, kedjor och faktа. Kör: node verify.cjs */
const fs = require('fs');
const path = require('path');

global.window = {};
require('./public/data.js');
const E = global.window.ENERGI;
const app = fs.readFileSync(path.join(__dirname, 'public', 'app.js'), 'utf8');
const html = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');
const stemmer = JSON.parse(fs.readFileSync(path.join(__dirname, 'stemmer.json'), 'utf8'));

const fel = [];
function ok(v, m) { if (!v) fel.push(m); }

/* 1. Oberoende faktatabell: rätt energikedja per enhet och uppgiftstyp.
   (Skriven för hand ur fysikens energilära – jämförs mot data.js.) */
const lage = 'lage', rorelse = 'rorelse', el = 'el', kemisk = 'kemisk', ljus = 'ljus', varme = 'varme', ljud = 'ljud';
const FACIT = {
  '1-gfallande boll': [lage, rorelse],
  '1-bromsande cykel': [rorelse, varme],
  '1-batteri och lampa': [kemisk, el],
  '1-högtalare': [el, ljud],
  '1-ved som brinner': [kemisk, varme],
  '2-vattenkraft': [lage, rorelse, el],
  '2-dynamo': [rorelse, el, ljus],
  '2-solpanel till batteri': [ljus, el, kemisk],
  '2-människa som springer': [kemisk, rorelse, varme],
  '2-vindkraft till lampa': [rorelse, el, ljus],
  '3-vattenkraft': [lage, rorelse, el],
  '3-glödlampa': [el, ljus, varme],
  '3-buss som bromsar': [rorelse, varme],
  '3-solcell till lampa': [ljus, el, ljus]
};
const NYCKEL = {
  boll: '1-gfallande boll', cykel: '1-bromsande cykel', ficklampa: '1-batteri och lampa',
  hoftalare: '1-högtalare', eld: '1-ved som brinner',
  vattenkraft: '2-vattenkraft', dynamo: '2-dynamo', solpanel: '2-solpanel till batteri',
  springer: '2-människa som springer', vindkraft: '2-vindkraft till lampa',
  glodlampa: '3-glödlampa', buss: '3-buss som bromsar', solcell: '3-solcell till lampa'
};
const NACKE = 'vattenkraft';

/* 2. former */
const former = Object.keys(E.FORMER);
const krav = ['lage', 'rorelse', 'el', 'kemisk', 'ljus', 'varme', 'ljud'];
krav.forEach(k => ok(former.includes(k), `energiformen ${k} saknas i FORMER`));
former.forEach(k => ok(E.FORMER[k].namn && E.FORMER[k].farg, `formen ${k} saknar namn/färg`));

/* 3. nivåer och antal */
[1, 2, 3].forEach(n => {
  const antal = E.UPPGIFTER.filter(u => u.niva === n).length;
  ok(antal >= 4, `nivå ${n} har bara ${antal} uppgifter`);
});

/* 4. varje uppgift matchar facit */
E.UPPGIFTER.forEach((u, idx) => {
  ok(u.niva >= 1 && u.niva <= 3, `uppgift ${idx}: nivå utanför 1–3`);
  ok(u.fraga && u.forklaring, `uppgift ${idx}: fråga eller förklaring saknas`);
  u.kedja.forEach(f => ok(former.includes(f), `uppgift ${idx}: okänd form i kedjan: ${f}`));
  u.extra.forEach(f => ok(former.includes(f), `uppgift ${idx}: okänd form i brickbrickan: ${f}`));
  ok(u.kedja.length >= 2, `uppgift ${idx}: kedjan måste ha minst två led`);
  const key = (u.niva === 3 && u.enhet === NACKE) ? '3-vattenkraft' : NYCKEL[u.enhet];
  if (key) {
    const f = FACIT[key];
    ok(JSON.stringify(u.kedja) === JSON.stringify(f),
      `uppgift ${idx} (${u.enhet}): kedjan ${JSON.stringify(u.kedja)} matchar inte facit ${JSON.stringify(f)}`);
  }
  /* 5. rätt antal brickor finns: brickan = kedja + lockbeten */
  const behov = u.kedja.slice().sort();
  const bricka = u.kedja.concat(u.extra).sort();
  behov.forEach(f => ok(bricka.includes(f), `uppgift ${idx}: brickan saknar ${f}`));
  ok(u.extra.length >= 1, `uppgift ${idx}: minst ett lockbete krävs`);
  ok(u.extra.length <= u.kedja.length, `uppgift ${idx}: fler lockbeten än kedjeled`);
  /* 6. kvalitetsfrågan finns bara i nivå 3 och stämmer med sista ledet */
  const sista = u.kedja[u.kedja.length - 1];
  const rattKval = (sista === 'varme') ? 'låg' : 'hög';
  if (u.niva === 3) {
    ok(u.kvalitet, `uppgift ${idx}: nivå 3 saknar kvalitetsbedömning`);
    ok(u.kvalitet === rattKval,
      `uppgift ${idx}: kvaliteten ${u.kvalitet} stämmer inte med slutformen ${sista} (ska vara ${rattKval})`);
  } else {
    ok(!u.kvalitet, `uppgift ${idx}: kvalitetsbedömning finns utanför nivå 3`);
  }
});

/* 7. varje enhet som används har en ritning i app.js */
Object.keys(NYCKEL).forEach(k => ok(app.includes(k + ':'), `enheten ${k} ritas inte i app.js`));

/* 8. rösttäckning: varje mening appen säger finns i stemmer.json */
const behov2 = new Set(stemmer);
E.FRASER.niva.forEach(s => ok(behov2.has(s), `frasen saknas i stemmer.json: ${s.slice(0, 40)}`));
E.UPPGIFTER.forEach(q => {
  ok(behov2.has(q.fraga), `frågan saknas i stemmer.json: ${q.fraga.slice(0, 40)}`);
  ok(behov2.has('Rätt! ' + q.forklaring), `rätt-meningen saknas: ${q.enhet}`);
  if (q.kvalitet) {
    ok(behov2.has(E.FRASER.hög + ' ' + q.forklaring), `hög-meningen saknas: ${q.enhet}`);
    ok(behov2.has(E.FRASER.låg + ' ' + q.forklaring), `låg-meningen saknas: ${q.enhet}`);
  }
});
const fragor = stemmer.filter(s => s.endsWith('?')).length;
ok(fragor >= 4, `för få frågor i röstlistan: ${fragor}`);

/* 9. ingen talsyntes i koden, kodsnutten med */
ok(!/speechSynthesis/.test(app), 'app.js innehåller speechSynthesis');
ok(!/speechSynthesis/.test(html), 'index.html innehåller speechSynthesis');
ok(html.includes('skolappar.org/kotten.js'), 'kodsnutten kotten.js saknas');
ok(/lang="sv"/.test(html), 'html lang="sv" saknas');

console.log(`${E.UPPGIFTER.length} uppgifter, ${former.length} energiformer, ${stemmer.length} meningar`);
if (fel.length) {
  console.log(fel.map(f => '  FEL ' + f).join('\n'));
  console.log(`\n${fel.length} fel`);
  process.exit(1);
}
console.log('0 fel');
