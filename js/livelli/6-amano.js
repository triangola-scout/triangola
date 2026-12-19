// Sezione 6 · Missione «Orienta la carta: cosa ho davanti?» (in coppia)
// Esploratore e navigatore sono uno accanto all'altro e guardano nella stessa direzione. A ogni giro si girano verso
// una parte diversa: la carta del navigatore, appoggiata sul tavolo, non è più orientata. Il navigatore la ORIENTA
// CON LA BUSSOLA (come nell'allenamento 6.a2: ghiera sui meridiani, poi gira la carta finché l'ago è nella casa);
// a carta orientata, quello che sulla carta è «in alto» è davanti a loro. L'esploratore chiede «cosa ho davanti?»,
// il navigatore lo legge sulla carta. L'esploratore tocca la risposta: il suo telefono sa se è giusta. Cinque giri.
//
// Angoli sullo schermo del navigatore, in senso orario da «in alto» (come in 6-orienta.js):
//   R  dove guarda il lato alto della carta (la carta ha il nord in alto)
//   b  come è appoggiata la bussola sulla carta;  g  la lettura della ghiera
//   nord  dove punta l'ago: lo schermo «in alto» è la direzione F in cui guardano, quindi il nord è a −F
import { generatore } from '../motore/caso.js';
import { norm } from '../motore/direzioni.js';
import { bussolaSvg, scarto, scenaConBussola } from '../motore/bussola.js';

const GIRI = 5, MINIMO = 3, BLU = '#1f78c8';
const COSE = [
  { icona: '⛪', nome: 'il campanile' }, { icona: '🗼', nome: 'la torre' }, { icona: '📡', nome: "l'antenna" }, { icona: '🏰', nome: 'il castello' },
  { icona: '🏭', nome: 'la ciminiera' }, { icona: '⛲', nome: 'la fontana' }, { icona: '🛖', nome: 'la capanna' }, { icona: '🌳', nome: 'la grande quercia' },
];
const tre = (g) => String(Math.round(norm(g))).padStart(3, '0');
const f = (v) => Math.round(v * 10) / 10;

// la scena: otto punti di riferimento tutto intorno (uno ogni 45° circa), a 200–420 m. Uguale sui due telefoni.
function scena(codice) {
  const r = generatore(`6.m3-${codice}`), inizio = r.intero(45);
  return r.mescola(COSE).map((c, i) => {
    const gradi = norm(inizio + i * 45 + r.intero(15) - 7), m = 200 + 10 * r.intero(23);
    return { id: `p${i}`, ...c, gradi, m, x: m * Math.sin((gradi * Math.PI) / 180), y: m * Math.cos((gradi * Math.PI) / 180), distanza: 40 + m * 0.05 };
  });
}

// un giro: verso quale punto guardano (il suo azimut) e com'è messa la carta sul tavolo
function giro(R, codice, k) {
  const r = generatore(`6.m3-${codice}-giro-${k}`), davanti = r.scegli(R);
  const stato = { R: 5 * r.intero(72), b: [-1, 1][r.intero(2)] * (15 + 5 * r.intero(10)), g: 5 * r.intero(72), nord: norm(-davanti.gradi) };
  // non partire già orientati
  if (scarto(stato.b - stato.g, 0) < 20) stato.g = norm(stato.g + 90);
  if (scarto(stato.R, stato.nord) < 20) stato.R = norm(stato.R + 120);
  return { davanti, stato };
}

export function avvia(el, api) {
  const R = scena(api.codice);
  if (api.ruolo === 'nav') return navigatore(el, api, R);
  return esploratore(el, api, R);
}

// ------------------------------------------------------------------ navigatore: orientare la carta, più volte
// la carta (260 × 260, nord in alto) con i meridiani blu, i punti di riferimento e voi due al centro
function cartaSvg(R) {
  const L = 260, h = L / 2, k = h / 470;
  let s = `<rect x="${-h}" y="${-h}" width="${L}" height="${L}" fill="#f6f1e3" stroke="#26241f" stroke-width="2"/>`;
  for (let x = -h + 26; x < h; x += 52) s += `<line x1="${x}" y1="${-h}" x2="${x}" y2="${h}" stroke="${BLU}" stroke-opacity=".55"/>`;
  for (const o of R) s += `<text x="${f(o.x * k)}" y="${f(-o.y * k + 8)}" font-size="22" text-anchor="middle">${o.icona}</text>`;
  s += `<circle r="6" fill="#26241f"/><g transform="translate(${h - 18} ${-h + 26})"><path d="M0,-16 L7,8 L0,4 L-7,8 Z" fill="#c62828"/><text y="22" font-size="13" font-weight="700" text-anchor="middle">N</text></g>`;
  return s;
}

function tavolo(R, st) {
  const B = st.R + st.b, kb = 0.62;
  let s = `<svg viewBox="-200 -200 400 400" class="orienta-svg" role="img" aria-label="La carta sul tavolo con la bussola appoggiata sopra">
    <rect x="-200" y="-200" width="400" height="400" fill="#c8a679"/>
    <g transform="rotate(${f(st.R)})">${cartaSvg(R)}</g>`;
  // la bussola, appoggiata un po' di lato per non coprire il centro (gira con la carta); un po' trasparente,
  // così si vede cosa c'è sotto
  s += `<g opacity=".82" transform="rotate(${f(st.R)}) translate(70 70) rotate(${f(st.b)}) translate(0 ${f(-25 * kb)})"><svg x="${f(-72 * kb)}" y="${f(-114 * kb)}" width="${f(144 * kb)}" height="${f(222 * kb)}" viewBox="-72 -114 144 222" overflow="visible">`;
  s += bussolaSvg({ ago: norm(st.nord - B), ghiera: st.g, gradi: true, colori: { meridiane: BLU } }).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
  s += `</svg></g>`;
  // «davanti a voi»: sempre verso l'alto dello schermo
  s += `<line x1="0" y1="0" x2="0" y2="-188" stroke="#7b1fa2" stroke-width="3" stroke-dasharray="10 7"/><text x="8" y="-178" font-size="16" fill="#7b1fa2" font-weight="700">davanti a voi</text>`;
  return s + '</svg>';
}

function navigatore(el, api, R) {
  let k = 0;
  const mostra = () => {
    const { stato: st } = giro(R, api.codice, k);
    el.innerHTML = `<div class="missione">
        <div class="quiz-testa"><span>Giro ${k + 1} di ${GIRI}</span><span>codice ${api.codice}</span></div>
        <p class="domanda">Tu e l'esploratore guardate nella stessa direzione (la linea viola, «davanti a voi»). La carta sul tavolo non è orientata: <b>orientala con la bussola</b>. 1. Gira la ghiera finché le sue linee meridiane sono parallele ai meridiani blu, con la N verso il nord della carta. 2. Gira la carta finché l'ago rosso entra nella casa. Poi l'esploratore ti chiederà <b>«cosa ho davanti?»</b>: guarda cosa c'è sulla carta lungo la linea viola.</p>
        <div class="orienta-box"></div>
        <div class="orienta-comandi">
          <div><span>1 · Ghiera</span>${[-10, -1, 1, 10].map((p) => `<button class="btn piccolo" data-ghiera="${p}" aria-label="Gira la ghiera ${p < 0 ? 'a sinistra' : 'a destra'} di ${Math.abs(p)} gradi">${p < 0 ? `⟲ ${-p}°` : `${p}° ⟳`}</button>`).join('')}</div>
          <div><span>2 · Carta</span>${[-45, -10, -1, 1, 10, 45].map((p) => `<button class="btn piccolo" data-carta="${p}" aria-label="Gira la carta ${p < 0 ? 'a sinistra' : 'a destra'} di ${Math.abs(p)} gradi">${p < 0 ? `⟲ ${-p}°` : `${p}° ⟳`}</button>`).join('')}</div>
        </div>
        <p class="centro">${k + 1 < GIRI ? '<button class="btn primario" id="prossimo">Giro successivo ▶</button>' : ''}</p>
        <p class="hint centro">Passate al giro successivo insieme all'esploratore.</p>
        <div id="risultato"></div></div>`;
    const box = el.querySelector('.orienta-box'), disegna = () => { box.innerHTML = tavolo(R, st); };
    el.querySelectorAll('[data-ghiera]').forEach((b) => (b.onclick = () => { st.g = norm(st.g + Number(b.dataset.ghiera)); disegna(); }));
    el.querySelectorAll('[data-carta]').forEach((b) => (b.onclick = () => { st.R = norm(st.R + Number(b.dataset.carta)); disegna(); }));
    disegna();
    if (k + 1 < GIRI) el.querySelector('#prossimo').onclick = () => { k++; mostra(); };
    else api.chiediRisultato(el.querySelector('#risultato'), `Dopo il giro ${GIRI}, sul telefono dell'esploratore compare un <b>codice risultato</b> di 4 cifre. Fattelo dire e scrivilo qui.`);
  };
  mostra();
}

// ------------------------------------------------------------------ esploratore: cosa ho davanti?
function esploratore(el, api, R) {
  let k = 0, giuste = 0;
  const mostra = () => {
    const { davanti } = giro(R, api.codice, k);
    el.innerHTML = `<div class="missione">
        <div class="quiz-testa"><span>Giro ${k + 1} di ${GIRI}</span><span>giuste: ${giuste}</span></div>
        <ol class="domanda">
          <li>Guarda davanti a te: il navigatore guarda nella stessa direzione e sta orientando la carta.</li>
          <li>Quando è pronto, chiedigli: «<b>Cosa ho davanti?</b>» Non dirgli tu cosa vedi!</li>
          <li>Tocca qui sotto quello che ti risponde.</li></ol>
        <div class="am-scena"></div>
        <div class="scelte colonna">${R.map((o, i) => `<button class="btn scelta" data-i="${i}">${o.icona} ${o.nome}</button>`).join('')}</div>
        <div class="am-esito" aria-live="polite"></div></div>`;
    scenaConBussola(el.querySelector('.am-scena'), generatore(`6.m3-${api.codice}-scena-${k}`), { oggetti: R, gradi: true, inizio: davanti.gradi, seme: `6.m3-${api.codice}` });
    el.querySelectorAll('[data-i]').forEach((b) => (b.onclick = () => {
      const scelto = R[Number(b.dataset.i)], ok = scelto === davanti;
      if (ok) giuste++;
      el.querySelectorAll('[data-i]').forEach((x) => { x.disabled = true; x.classList.toggle('giusta', R[Number(x.dataset.i)] === davanti); });
      b.classList.add(ok ? 'giusta' : 'sbagliata');
      el.querySelector('.am-esito').innerHTML = `<div class="msg ${ok ? 'bene' : 'avviso'}">${ok ? '✅ Giusto: la carta era orientata bene!' : '❌ No: forse la carta non era orientata.'} Davanti a voi c'è <b>${davanti.icona} ${davanti.nome}</b> (azimut ${tre(davanti.gradi)}°).</div>
        <p class="centro"><button class="btn primario grande-btn" id="avanti">${k + 1 < GIRI ? 'Giro successivo →' : 'Risultato'}</button></p>`;
      el.querySelector('#avanti').onclick = () => { k++; k < GIRI ? mostra() : fine(); };
    }));
  };
  const fine = () => {
    const stelle = giuste === GIRI ? 3 : giuste >= MINIMO + 1 ? 2 : giuste >= MINIMO ? 1 : 0;
    api.fine({ stelle, superato: giuste >= MINIMO, messaggio: `Carta orientata bene ${giuste} ${giuste === 1 ? 'volta' : 'volte'} su ${GIRI}.` });
  };
  mostra();
}
