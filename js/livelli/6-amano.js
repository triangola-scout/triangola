// Sezione 6 · Missione «Orienta la carta con quello che vedi» (in coppia)
// Niente bussola e niente freccia del nord: la carta si orienta con il terreno. L'esploratore è fermo in mezzo a
// otto punti di riferimento; guarda davanti a sé e si guarda intorno, e racconta al navigatore cosa vede e da che
// parte («davanti ho il campanile, a destra la torre, dietro il castello»). Il navigatore ha la carta (con i punti
// di riferimento, l'esploratore al centro e qualche cosa nascosta nel bosco che l'esploratore non può vedere) e la
// gira finché quello che l'esploratore ha davanti è in alto: così la carta è orientata. Allora gli dice da che parte
// è la cosa nascosta, solo con davanti / destra / sinistra / dietro (senza nominare i punti di riferimento).
// L'esploratore si gira da quella parte e preme «È di qua»: il suo telefono controlla (entro 30°). Quattro giri.
import { generatore } from '../motore/caso.js';
import { norm } from '../motore/direzioni.js';
import { creaPanorama } from '../motore/panorama.js';

const GIRI = 4, MINIMO = 3, TOLLERANZA = 30;
const VISIBILI = [
  { icona: '⛪', nome: 'il campanile' }, { icona: '🗼', nome: 'la torre' }, { icona: '📡', nome: "l'antenna" }, { icona: '🏰', nome: 'il castello' },
  { icona: '🏭', nome: 'la ciminiera' }, { icona: '🌳', nome: 'la grande quercia' }, { icona: '🏠', nome: 'la casa' }, { icona: '⛰️', nome: 'la cima' },
];
const NASCOSTE = [{ icona: '⛲', nome: 'la fonte' }, { icona: '🛖', nome: 'la capanna' }, { icona: '🚩', nome: 'la bandiera' }, { icona: '⛺', nome: 'la tenda' }];
const f = (v) => Math.round(v * 10) / 10;
const scarto = (a, b) => { const d = Math.abs(norm(a) - norm(b)); return d > 180 ? 360 - d : d; };

// la scena: otto punti di riferimento tutto intorno (uno ogni 45° circa) e le cose nascoste, che non si vedono
// perché sono nel bosco. Uguale sui due telefoni.
function scena(codice) {
  const r = generatore(`6.m3-${codice}`), inizio = r.intero(45);
  const posto = (gradi, m) => ({ gradi, m, x: m * Math.sin((gradi * Math.PI) / 180), y: m * Math.cos((gradi * Math.PI) / 180), distanza: 40 + m * 0.05 });
  const visibili = r.mescola(VISIBILI).map((c, i) => ({ id: `p${i}`, ...c, ...posto(norm(inizio + i * 45 + r.intero(15) - 7), 260 + 10 * r.intero(17)) }));
  // le nascoste: più vicine, a metà tra due punti di riferimento (così non si confondono con loro)
  const nascoste = r.mescola(NASCOSTE).map((c, i) => ({ id: `n${i}`, ...c, ...posto(norm(inizio + 22 + 90 * i + r.intero(30) - 15), 120 + 10 * r.intero(8)) }));
  return { visibili, nascoste };
}

// un giro: dove guarda l'esploratore all'inizio, quale cosa nascosta cercare, com'è girata la carta del navigatore
function giro(S, codice, k) {
  const r = generatore(`6.m3-${codice}-giro-${k}`);
  return { davanti: 5 * r.intero(72), cerca: S.nascoste[k % S.nascoste.length], carta: 5 * r.intero(72) };
}

export function avvia(el, api) {
  const S = scena(api.codice);
  if (api.ruolo === 'nav') return navigatore(el, api, S);
  return esploratore(el, api, S);
}

// ------------------------------------------------------------------ navigatore: la carta senza nord
function cartaSvg(S) {
  const L = 300, h = L / 2, k = h / 470;
  let s = `<rect x="${-h}" y="${-h}" width="${L}" height="${L}" fill="#f6f1e3" stroke="#26241f" stroke-width="2"/>`;
  // il bosco intorno alle cose nascoste
  for (const o of S.nascoste) s += `<circle cx="${f(o.x * k)}" cy="${f(-o.y * k)}" r="22" fill="#cfe8c2"/>`;
  for (const o of S.visibili) s += `<text x="${f(o.x * k)}" y="${f(-o.y * k + 9)}" font-size="26" text-anchor="middle">${o.icona}</text>`;
  for (const o of S.nascoste) s += `<text x="${f(o.x * k)}" y="${f(-o.y * k + 7)}" font-size="20" text-anchor="middle">${o.icona}</text>`;
  s += `<text y="8" font-size="22" text-anchor="middle">🧒</text>`;
  return s;
}

function navigatore(el, api, S) {
  let k = 0;
  const mostra = () => {
    const G = giro(S, api.codice, k);
    let rot = G.carta;
    el.innerHTML = `<div class="missione">
        <div class="quiz-testa"><span>Giro ${k + 1} di ${GIRI}</span><span>codice ${api.codice}</span></div>
        <p class="domanda">Su questa carta <b>non c'è la freccia del nord</b> e non hai la bussola. L'esploratore 🧒 ti racconta cosa vede davanti, a destra, a sinistra e dietro: <b>gira la carta</b> finché quello che lui ha davanti è in alto, verso la linea viola. Allora la carta è orientata.</p>
        <p class="domanda">Poi ti chiederà dov'è <b>${G.cerca.icona} ${G.cerca.nome}</b>, che lui non vede (è nel bosco). Diglielo <b>solo</b> con davanti, a destra, a sinistra, dietro (anche «davanti a destra», «dietro a sinistra»…), <b>senza</b> nominare i punti di riferimento.</p>
        <div class="orienta-box"></div>
        <p class="centro cm-tasti">${[-45, -15, -5, 5, 15, 45].map((p) => `<button class="btn piccolo" data-g="${p}" aria-label="Gira la carta ${p < 0 ? 'a sinistra' : 'a destra'} di ${Math.abs(p)} gradi">${p < 0 ? `↺ ${-p}°` : `↻ ${p}°`}</button>`).join('')}</p>
        <p class="centro">${k + 1 < GIRI ? '<button class="btn primario" id="prossimo">Giro successivo ▶</button>' : ''}</p>
        <p class="hint centro">Passate al giro successivo insieme all'esploratore.</p>
        <div id="risultato"></div></div>`;
    const box = el.querySelector('.orienta-box');
    const disegna = () => {
      box.innerHTML = `<svg viewBox="-215 -215 430 430" class="orienta-svg" role="img" aria-label="La carta senza freccia del nord, da girare">
        <rect x="-215" y="-215" width="430" height="430" fill="#c8a679"/><g transform="rotate(${f(rot)})">${cartaSvg(S)}</g>
        <line x1="0" y1="-14" x2="0" y2="-205" stroke="#7b1fa2" stroke-width="3" stroke-dasharray="10 7"/><text x="8" y="-192" font-size="16" fill="#7b1fa2" font-weight="700">davanti all'esploratore</text></svg>`;
    };
    el.querySelectorAll('[data-g]').forEach((b) => (b.onclick = () => { rot = norm(rot + Number(b.dataset.g)); disegna(); }));
    disegna();
    if (k + 1 < GIRI) el.querySelector('#prossimo').onclick = () => { k++; mostra(); };
    else api.chiediRisultato(el.querySelector('#risultato'), `Dopo il giro ${GIRI}, sul telefono dell'esploratore compare un <b>codice risultato</b> di 4 cifre. Fattelo dire e scrivilo qui.`);
  };
  mostra();
}

// ------------------------------------------------------------------ esploratore: racconta e poi trova la cosa nascosta
function esploratore(el, api, S) {
  let k = 0, giuste = 0;
  const mostra = () => {
    const G = giro(S, api.codice, k);
    el.innerHTML = `<div class="missione">
        <div class="quiz-testa"><span>Giro ${k + 1} di ${GIRI}</span><span>giuste: ${giuste}</span></div>
        <ol class="domanda">
          <li>Racconta al navigatore cosa hai <b>davanti</b>. Poi girati con le frecce e digli cosa hai a destra, a sinistra e dietro. (Niente bussola: qui non c'è.)</li>
          <li>Torna a guardare davanti (↩) e chiedigli: «<b>Dov'è ${G.cerca.nome}?</b>» Tu non la vedi: è nel bosco.</li>
          <li>Girati dalla parte che ti dice e premi <b>È di qua</b>.</li></ol>
        <div class="am-scena"></div>
        <p class="centro"><button class="btn" id="davanti">↩ Torna a guardare davanti</button> <button class="btn primario" id="qua">${G.cerca.icona} È di qua</button></p>
        <div class="am-esito" aria-live="polite"></div></div>`;
    let pano;
    const nuovo = () => { pano?.distruggi(); pano = creaPanorama(el.querySelector('.am-scena'), { oggetti: S.visibili, seme: `6.m3-${api.codice}`, nastro: 'nessuno', inizio: G.davanti }); };
    nuovo();
    el.querySelector('#davanti').onclick = nuovo;
    el.querySelector('#qua').onclick = () => {
      const d = scarto(pano.direzione(), G.cerca.gradi), ok = d <= TOLLERANZA;
      if (ok) giuste++;
      el.querySelector('#qua').disabled = el.querySelector('#davanti').disabled = true;
      const lato = (() => { const a = norm(G.cerca.gradi - G.davanti); return a < 23 || a > 337 ? 'davanti' : a < 68 ? 'davanti a destra' : a < 113 ? 'a destra' : a < 158 ? 'dietro a destra' : a < 203 ? 'dietro' : a < 248 ? 'dietro a sinistra' : a < 293 ? 'a sinistra' : 'davanti a sinistra'; })();
      el.querySelector('.am-esito').innerHTML = `<div class="msg ${ok ? 'bene' : 'avviso'}">${ok ? '✅ Giusto: la carta era orientata bene!' : `❌ Sbagliato di ${Math.round(d)}°: forse la carta non era orientata.`} ${G.cerca.icona} ${G.cerca.nome.charAt(0).toUpperCase() + G.cerca.nome.slice(1)} era <b>${lato}</b> rispetto a dove guardavi all'inizio.</div>
        <p class="centro"><button class="btn primario grande-btn" id="avanti">${k + 1 < GIRI ? 'Giro successivo →' : 'Risultato'}</button></p>`;
      el.querySelector('#avanti').onclick = () => { pano.distruggi(); k++; k < GIRI ? mostra() : fine(); };
    };
  };
  const fine = () => {
    const stelle = giuste === GIRI ? 3 : giuste >= MINIMO ? 2 : 0;
    api.fine({ stelle, superato: giuste >= MINIMO, messaggio: `Cose nascoste trovate: ${giuste} su ${GIRI}.` });
  };
  mostra();
}
