/* app.js – Energikedjan. Fysik åk 7–9: energins flöde, oförstörbarhet och energislags kvalitet. */
(function () {
'use strict';
const E = window.ENERGI;
const FORMER = E.FORMER, UPPGIFTER = E.UPPGIFTER, FRASER = E.FRASER;
const $ = (s) => document.querySelector(s);

const S = {
  niva: 1,
  upp: [], i: 0,
  tray: [], slots: [],
  stjarnor: [0, 0, 0],
  fel: 0,             // fel i aktuell uppgift
  kvalFel: 0,
  lage: 'spel',       // 'spel' | 'kvalitet' | 'ruta'
  ljud: true,
  puls: null,         // form-nyckel som ska pulsera i brickan
  pulsKval: null,     // 'hög' | 'låg'
  last: 0
};

/* ---------- röst: bara färdiga mp3-filer, ingen talsyntes ---------- */
let sistTal = '';
function tala(text) {
  if (!S.ljud || !text) return;
  sistTal = text;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}
function röst(text) { tala(text); }

/* ---------- enheter ritade i kod ---------- */
function enhet(key) {
  const g = '#6E6758', blå = '#3B6BE0', teal = '#129B8C', guld = '#E8B94A', röd = '#C9453D', brun = '#8A5A33';
  const inre = {
    boll: `
      <rect x="28" y="20" width="12" height="160" fill="#E4DAC6"/>
      <path d="M40 82 h40 l-40 34z" fill="${g}"/>
      <rect x="40" y="70" width="130" height="12" rx="4" fill="${brun}"/>
      <circle cx="200" cy="60" r="22" fill="${röd}"/>
      <path d="M186 50 q14 -10 28 0" stroke="#fff" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/>
      <path d="M200 96 l0 26 M188 108 l12 14 l12 -14" stroke="${teal}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    cykel: `
      <circle cx="120" cy="130" r="34" fill="none" stroke="${g}" stroke-width="6"/>
      <circle cx="270" cy="130" r="34" fill="none" stroke="${g}" stroke-width="6"/>
      <path d="M120 130 l45 -55 h60 l45 55 M165 75 l-30 55 M165 75 l-8 -18 M225 75 l-6 -24" stroke="${blå}" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M144 55 h26 M208 48 h24" stroke="${g}" stroke-width="8" stroke-linecap="round"/>
      <rect x="255" y="118" width="34" height="10" rx="5" fill="${röd}"/>`,
    ficklampa: `
      <rect x="60" y="80" width="120" height="46" rx="10" fill="${guld}"/>
      <rect x="180" y="86" width="40" height="34" rx="6" fill="${g}"/>
      <path d="M220 84 l60 -22 v76 l-60 -22z" fill="#fff5cc" stroke="${g}" stroke-width="3"/>
      <path d="M120 80 v46" stroke="${g}" stroke-width="4"/>`,
    hoftalare: `
      <rect x="70" y="70" width="40" height="66" rx="8" fill="${blå}"/>
      <path d="M110 78 l70 -34 v114 l-70 -34z" fill="${teal}" stroke="${g}" stroke-width="3"/>
      <path d="M200 76 q22 24 0 48 M218 66 q34 34 0 68" stroke="${g}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    eld: `
      <rect x="120" y="150" width="160" height="14" rx="6" fill="${brun}" transform="rotate(-6 200 157)"/>
      <rect x="130" y="164" width="150" height="14" rx="6" fill="${brun}" transform="rotate(6 205 171)"/>
      <path d="M200 150 q-34 -30 -12 -62 q6 18 20 22 q-8 -34 16 -52 q4 34 22 46 q18 -20 12 -40 q26 40 8 66 q-12 16 -36 20z" fill="${röd}"/>
      <path d="M200 150 q-16 -18 -6 -38 q10 12 16 4 q6 -12 2 -26 q20 24 6 48z" fill="${guld}"/>`,
    vattenkraft: `
      <path d="M40 60 h120 v116 h-120z" fill="#B9D4E8"/>
      <path d="M40 60 q20 -6 40 0 t40 0 t40 0" stroke="${blå}" stroke-width="4" fill="none"/>
      <path d="M160 40 h18 l22 136 h-40z" fill="#A8A293" stroke="${g}" stroke-width="3"/>
      <path d="M168 150 h12 q34 0 44 -18" stroke="${blå}" stroke-width="9" fill="none" stroke-linecap="round"/>
      <path d="M40 176 h330" stroke="${g}" stroke-width="4"/>
      <circle cx="250" cy="132" r="34" fill="none" stroke="${teal}" stroke-width="7"/>
      <path d="M250 98 v68 M216 132 h68 M226 108 l48 48 M274 108 l-48 48" stroke="${teal}" stroke-width="5"/>`,
    dynamo: `
      <circle cx="130" cy="120" r="40" fill="none" stroke="${g}" stroke-width="7"/>
      <path d="M130 80 v80 M90 120 h80 M102 92 l56 56 M158 92 l-56 56" stroke="${g}" stroke-width="2"/>
      <circle cx="130" cy="120" r="12" fill="${g}"/>
      <circle cx="250" cy="120" r="20" fill="${guld}" stroke="${g}" stroke-width="3"/>
      <rect x="176" y="112" width="46" height="16" rx="4" fill="${g}"/>
      <path d="M250 100 q-14 20 0 40" stroke="${guld}" stroke-width="4" fill="none"/>
      <path d="M270 112 l70 -26 v68 l-70 -26z" fill="#FFF3C4" opacity=".9"/>`,
    solpanel: `
      <circle cx="80" cy="60" r="26" fill="${guld}"/>
      <path d="M80 18 v-6 M80 108 v6 M38 60 h-6 M128 60 h6 M50 30 l-5 -5 M110 90 l5 5 M110 30 l5 -5 M50 90 l-5 5" stroke="${guld}" stroke-width="5" stroke-linecap="round"/>
      <rect x="180" y="46" width="140" height="70" rx="6" fill="#2E6BB0" transform="skewX(-8)"/>
      <path d="M200 46 l14 70 M240 46 l14 70 M280 46 l14 70" stroke="#9fc0e6" stroke-width="3"/>
      <rect x="290" y="140" width="60" height="34" rx="6" fill="${g}"/>
      <rect x="350" y="150" width="8" height="14" rx="2" fill="${g}"/>
      <path d="M310 157 h12 M316 151 v12" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
    springer: `
      <circle cx="150" cy="52" r="18" fill="${brun}"/>
      <path d="M150 72 l6 44 M156 90 l34 22 M156 96 l-30 26 M162 116 l22 34 M158 116 l-24 30" stroke="${teal}" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M104 70 h-34 M110 92 h-44 M106 114 h-32" stroke="#C9BEA8" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    vindkraft: `
      <path d="M143 188 l4 -138 h6 l4 138z" fill="#EFE7D6" stroke="${g}" stroke-width="3"/>
      <path d="M150 50 L150 8" stroke="${teal}" stroke-width="9" stroke-linecap="round"/>
      <path d="M150 50 L186 71" stroke="${teal}" stroke-width="9" stroke-linecap="round"/>
      <path d="M150 50 L114 71" stroke="${teal}" stroke-width="9" stroke-linecap="round"/>
      <circle cx="150" cy="50" r="8" fill="${g}"/>
      <path d="M156 120 q50 -30 96 6" stroke="${g}" stroke-width="2" fill="none"/>
      <rect x="252" y="112" width="120" height="76" rx="6" fill="#EFE7D6" stroke="${g}" stroke-width="3"/>
      <path d="M246 116 l66 -34 l66 34z" fill="${röd}"/>
      <rect x="296" y="140" width="34" height="34" rx="4" fill="#cfe6f5" stroke="${g}" stroke-width="2"/>
      <circle cx="330" cy="150" r="9" fill="${guld}"/>`,
    glodlampa: `
      <path d="M200 40 a52 52 0 0 1 30 94 v20 h-60 v-20 a52 52 0 0 1 30 -94z" fill="#FFF3C4" stroke="${g}" stroke-width="4"/>
      <path d="M175 154 h50 M178 164 h44 M182 174 h36" stroke="${g}" stroke-width="5" stroke-linecap="round"/>
      <path d="M188 96 q12 -22 24 0 q-12 18 -24 0z" fill="${guld}"/>
      <path d="M200 58 v14" stroke="${g}"/>
      <path d="M148 30 l-14 -14 M252 30 l14 -14 M200 18 v-16" stroke="${guld}" stroke-width="4" stroke-linecap="round"/>`,
    buss: `
      <rect x="70" y="56" width="240" height="96" rx="14" fill="#E8B94A" stroke="${g}" stroke-width="3"/>
      <rect x="86" y="70" width="60" height="40" rx="6" fill="#cfe6f5"/>
      <rect x="158" y="70" width="60" height="40" rx="6" fill="#cfe6f5"/>
      <rect x="230" y="70" width="60" height="40" rx="6" fill="#cfe6f5"/>
      <circle cx="120" cy="158" r="20" fill="${g}"/><circle cx="260" cy="158" r="20" fill="${g}"/>
      <rect x="86" y="148" width="28" height="10" rx="4" fill="${röd}"/>`,
    solcell: `
      <circle cx="70" cy="56" r="24" fill="${guld}"/>
      <path d="M70 18 v-6 M28 56 h-6 M112 56 h6 M40 26 l-5 -5 M100 86 l5 5" stroke="${guld}" stroke-width="5" stroke-linecap="round"/>
      <rect x="150" y="40" width="120" height="66" rx="6" fill="#2E6BB0"/>
      <path d="M170 40 l12 66" stroke="#9fc0e6" stroke-width="3"/>
      <path d="M270 74 h44" stroke="${g}" stroke-width="5"/>
      <circle cx="330" cy="74" r="20" fill="#FFF3C4" stroke="${g}" stroke-width="3"/>
      <path d="M330 106 v10 M348 92 l8 6 M312 92 l-8 6" stroke="${guld}" stroke-width="4" stroke-linecap="round"/>`
  }[key] || '<circle cx="200" cy="100" r="40" fill="#ccc"/>';
  return `<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid meet">${inre}</svg>`;
}

/* ---------- rendering ---------- */
function formNamn(k) { return FORMER[k] ? FORMER[k].namn : k; }
function formFarg(k) { return FORMER[k] ? FORMER[k].farg : '#999'; }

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

function ritaScen() {
  const u = S.upp[S.i];
  $('#scen').innerHTML = enhet(u.enhet);
}

function ritaKedja() {
  const u = S.upp[S.i];
  const n = u.kedja.length;
  let html = '';
  for (let k = 0; k < n; k++) {
    const b = S.slots[k];
    if (k > 0) html += '<span class="pil" aria-hidden="true">➜</span>';
    if (!b) {
      const puls = (S.puls && k === nästaTomma()) ? ' puls' : '';
      html += `<div class="led tom${puls}" data-slot="${k}"></div>`;
    } else {
      const f = b.form;
      let cls = 'led fylld';
      if (S.lage === 'kvalitet' || S.kedjaKlar) cls += ' ratt';
      html += `<div class="${cls}" data-slot="${k}" style="background:${formFarg(f)}" role="button" tabindex="0" aria-label="${formNamn(f)} – tryck för att ta bort">${formNamn(f)}</div>`;
    }
  }
  $('#kedja').innerHTML = html;
  [...$('#kedja').querySelectorAll('[data-slot]')].forEach((el) => {
    el.addEventListener('click', () => taBort(Number(el.dataset.slot)));
  });
}

function nästaTomma() {
  for (let k = 0; k < S.slots.length; k++) if (!S.slots[k]) return k;
  return -1;
}

function ritaBricka() {
  const iSlot = S.slots.map((b) => b && b.id);
  let html = '';
  S.tray.forEach((b) => {
    if (iSlot.includes(b.id)) return; // ligger i en ruta
    const puls = (S.puls && b.form === S.puls) ? ' puls' : '';
    html += `<button class="formknapp${puls}" data-id="${b.id}" style="background:${formFarg(b.form)}" aria-label="${formNamn(b.form)}">${formNamn(b.form)}</button>`;
  });
  $('#bricka').innerHTML = html;
  [...$('#bricka').querySelectorAll('button')].forEach((el) => {
    el.addEventListener('click', () => lägg(Number(el.dataset.id)));
  });
}

/* ---------- spel ---------- */
function startaNivå(n) {
  S.niva = n;
  S.upp = UPPGIFTER.filter((u) => u.niva === n);
  S.i = 0;
  S.stjarnor[n - 1] = S.stjarnor[n - 1] || 0;
  S.stjarnor[n - 1] = 0;
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  $('#ruta').hidden = true;
  window.skolappar?.event('level', n);
  window.skolappar?.event('round_start');
  tala(FRASER.niva[n - 1]);
  visaUppgift();
}

function visaUppgift() {
  const u = S.upp[S.i];
  S.lage = 'spel';
  S.fel = 0; S.kvalFel = 0;
  S.kedjaKlar = false;
  S.puls = null; S.pulsKval = null;
  S.slots = new Array(u.kedja.length).fill(null);
  let id = 0;
  S.tray = [];
  [...u.kedja, ...u.extra].forEach((f) => S.tray.push({ id: id++, form: f }));
  S.tray = skaka(S.tray);
  $('#fragText').textContent = u.fraga;
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  $('#nasta').hidden = true;
  $('#kvalitetsrad')?.remove();
  tala(u.fraga);
  ritaHud(); ritaScen(); ritaKedja(); ritaBricka();
  S.last = performance.now();
}

function lägg(id) {
  if (S.lage !== 'spel' || S.kedjaKlar) return;
  const b = S.tray.find((x) => x.id === id);
  if (!b) return;
  const k = nästaTomma();
  if (k < 0) return;
  S.slots[k] = b;
  S.puls = null;
  ritaKedja(); ritaBricka();
  if (nästaTomma() < 0) setTimeout(kolla, 260);
}

function taBort(k) {
  if (S.lage !== 'spel' || S.kedjaKlar) return;
  if (!S.slots[k]) return;
  S.slots[k] = null;
  ritaKedja(); ritaBricka();
}

function kolla() {
  const u = S.upp[S.i];
  const rätt = S.slots.every((b, k) => b && b.form === u.kedja[k]);
  if (rätt) {
    S.kedjaKlar = true;
    S.puls = null;
    if (S.fel === 0 && !u.kvalitet) { S.stjarnor[S.niva - 1]++; }
    $('#svarText').textContent = 'Rätt! ' + u.forklaring;
    $('#svarText').className = 'ratt';
    tala('Rätt! ' + u.forklaring);
    ritaHud(); ritaKedja(); ritaBricka();
    if (u.kvalitet) setTimeout(visaKvalitet, 700);
    else setTimeout(() => { $('#nasta').hidden = false; }, 700);
  } else {
    S.fel++;
    $('#svarText').textContent = S.fel === 1 ? FRASER.fel1 : FRASER.fel2;
    $('#svarText').className = 'fel';
    tala(S.fel === 1 ? FRASER.fel1 : FRASER.fel2);
    if (S.fel >= 2) {
      S.puls = u.kedja[nästaTomma()];
      window.skolappar?.event('hint');
    }
    S.slots = new Array(u.kedja.length).fill(null);
    ritaKedja(); ritaBricka();
  }
}

function visaKvalitet() {
  S.lage = 'kvalitet';
  const u = S.upp[S.i];
  $('#fragText').textContent = FRASER.kvalitetsfraga;
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  const rad = document.createElement('div');
  rad.id = 'kvalitetsrad';
  rad.innerHTML =
    `<button class="hog" data-k="hög">Högvärdig – kan användas igen</button>` +
    `<button class="lag" data-k="låg">Lågvärdig värme – kan inte användas igen</button>`;
  $('#nastarad').before(rad);
  [...rad.querySelectorAll('button')].forEach((el) => el.addEventListener('click', () => kvalSvar(el.dataset.k)));
  tala(FRASER.kvalitetsfraga);
}

function kvalSvar(val) {
  const u = S.upp[S.i];
  if (S.lage !== 'kvalitet') return;
  const rätt = (val === u.kvalitet);
  if (rätt) {
    if (S.kvalFel === 0 && S.fel === 0) { S.stjarnor[S.niva - 1]++; ritaHud(); }
    S.lage = 'spel'; S.kedjaKlar = true;
    $('#svarText').textContent = (val === 'hög' ? FRASER.hög : FRASER.låg);
    $('#svarText').className = 'ratt';
    tala((val === 'hög' ? FRASER.hög : FRASER.låg) + ' ' + u.forklaring);
    $('#kvalitetsrad')?.remove();
    $('#nasta').hidden = false;
  } else {
    S.kvalFel++;
    $('#svarText').textContent = 'Inte riktigt – tänk på vad som händer med värmen.';
    $('#svarText').className = 'fel';
    tala('Inte riktigt. Tänk på vad som händer med värmen.');
    if (S.kvalFel >= 2) {
      const knapp = { hög: '.hog', låg: '.lag' }[u.kvalitet];
      const el = $('#kvalitetsrad')?.querySelector(knapp);
      if (el) el.classList.add('puls');
      window.skolappar?.event('hint');
    }
  }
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
  $('#rutaText').textContent = sista ? FRASER.klar : FRASER.klarniva;
  $('#rutaSiffra').textContent = sista
    ? 'Du klarade alla nivåer med ' + tot + ' stjärnor av ' + UPPGIFTER.length + '.'
    : 'Nivå ' + S.niva + ': ' + st + ' av ' + S.upp.length + ' stjärnor.';
  $('#rutaKnapp').textContent = sista ? '↻' : 'Nivå ' + (S.niva + 1);
  $('#rutaKnapp').onclick = () => {
    $('#ruta').hidden = true;
    if (sista) { S.stjarnor = [0, 0, 0]; startaNivå(1); }
    else startaNivå(S.niva + 1);
  };
  tala(sista ? FRASER.klar : FRASER.klarniva);
}

/* ---------- hjälp ---------- */
function skaka(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/* ---------- start ---------- */
function init() {
  $('#spela').addEventListener('click', () => startaNivå(1));
  $('#nasta').addEventListener('click', nästa);
  $('#nivaKnapp').addEventListener('click', () => {
    const n = S.niva % 3 + 1;
    startaNivå(n);
  });
  $('#ljud').addEventListener('click', () => {
    S.ljud = !S.ljud;
    $('#ljud').textContent = S.ljud ? '🔊' : '🔇';
    $('#ljud').setAttribute('aria-pressed', String(S.ljud));
    if (!S.ljud) { window.__rostStopp && window.__rostStopp(); window.skolappar?.event('sound_off'); }
  });
  /* Idle/vägledning: pulsa efter 9 s stillhet i nivå 1 */
  setInterval(() => {
    if (S.lage !== 'spel' || S.kedjaKlar) return;
    if (S.puls) return;
    if (document.hidden) return;
    if (performance.now() - S.last > 9000) {
      const u = S.upp[S.i];
      if (u) { S.puls = u.kedja[nästaTomma()]; ritaKedja(); ritaBricka(); window.skolappar?.event('hint'); }
    }
  }, 1000);
}

/* tyst startpunkt för spelkontroll */
window.__energi = { S, startaNivå, visaUppgift, kolla, kvalSvar, nästa, nästaTomma, lägg, taBort, FORMER, UPPGIFTER };
document.addEventListener('DOMContentLoaded', init);
})();
