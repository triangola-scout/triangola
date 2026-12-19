// Sezione 6 · Missione «Cosa ho a destra?» (in coppia)
// L'esploratore è fermo al centro di una carta con otto punti di riferimento tutto intorno. A ogni giro si gira verso un punto di riferimento,
// legge l'azimut con la bussola e lo dice al navigatore: «guardo il campanile, a 230°». Poi chiede «cosa ho alla mia
// destra?» (o a sinistra, o alle spalle). Il navigatore, con la carta a nord in alto, fa il conto (+90°, −90°,
// ±180°) e cerca sulla carta, con il goniometro attorno all'esploratore, cosa c'è in quella direzione. L'esploratore tocca la risposta: il suo telefono sa se è giusta. Cinque giri.
import { generatore } from '../motore/caso.js';
import { scenaConBussola } from '../motore/bussola.js';

const GIRI = 5, MINIMO = 3;
const LATI = [{ nome: 'alla tua destra', chiedi: 'alla mia destra', a: 90 }, { nome: 'alla tua sinistra', chiedi: 'alla mia sinistra', a: -90 }, { nome: 'alle tue spalle', chiedi: 'alle mie spalle', a: 180 }];
const COSE = [
  { icona: '⛪', nome: 'il campanile' }, { icona: '🗼', nome: 'la torre' }, { icona: '📡', nome: "l'antenna" }, { icona: '🏰', nome: 'il castello' },
  { icona: '🏭', nome: 'la ciminiera' }, { icona: '⛲', nome: 'la fontana' }, { icona: '🛖', nome: 'la capanna' }, { icona: '🌳', nome: 'la grande quercia' },
];
const rel = (g) => ((((g + 540) % 360) + 360) % 360) - 180;
const tre = (g) => String(Math.round(((g % 360) + 360) % 360)).padStart(3, '0');

// la scena: l'esploratore al centro, otto punti di riferimento tutto intorno (uno ogni 45° circa), a 200–420 m.
// È uguale sui due telefoni perché nasce dal codice.
function scena(codice) {
  const r = generatore(`6.m3-${codice}`), inizio = r.intero(45);
  return r.mescola(COSE).map((c, i) => {
    const gradi = (inizio + i * 45 + r.intero(15) - 7 + 360) % 360, m = 200 + 10 * r.intero(23);
    return { id: `p${i}`, ...c, gradi, m, x: 500 + m * Math.sin((gradi * Math.PI) / 180), y: 500 + m * Math.cos((gradi * Math.PI) / 180), distanza: 40 + m * 0.05 };
  });
}

// un giro: verso cosa guardare e quale lato chiedere; il punto giusto è quello più vicino a quella direzione
function giro(R, codice, k) {
  const r = generatore(`6.m3-${codice}-giro-${k}`), fronte = r.scegli(R), lato = r.scegli(LATI), verso = fronte.gradi + lato.a;
  const giusto = R.filter((o) => o !== fronte).sort((a, b) => Math.abs(rel(a.gradi - verso)) - Math.abs(rel(b.gradi - verso)))[0];
  return { fronte, lato, giusto };
}

// la carta: 1 km × 1 km, nord in alto, l'esploratore 🔵 al centro
function cartaSvg(R) {
  let s = `<rect width="1000" height="1000" fill="#fbf8ef" stroke="#26241f" stroke-width="6"/>`;
  for (let k = 100; k < 1000; k += 100) s += `<line x1="${k}" y1="0" x2="${k}" y2="1000" stroke="#26241f" stroke-opacity=".1" stroke-width="3"/><line x1="0" y1="${k}" x2="1000" y2="${k}" stroke="#26241f" stroke-opacity=".1" stroke-width="3"/>`;
  for (const o of R) s += `<text x="${o.x.toFixed(0)}" y="${(1000 - o.y + 32).toFixed(0)}" font-size="95" text-anchor="middle">${o.icona}</text>`;
  s += `<circle cx="500" cy="500" r="22" fill="#1f6fb3" stroke="#fff" stroke-width="6"/>
    <g transform="translate(920 90)"><path d="M0,-50 L22,25 L0,12 L-22,25 Z" fill="#c62828"/><text y="75" font-size="48" font-weight="700" text-anchor="middle">N</text></g>
    <g transform="translate(40 950)"><rect width="200" height="14" fill="#26241f"/><text x="100" y="-12" font-size="36" text-anchor="middle">200 m</text></g>`;
  return s;
}

export function avvia(el, api) {
  const R = scena(api.codice);
  if (api.ruolo === 'nav') return navigatore(el, api, R);
  return esploratore(el, api, R);
}

// ------------------------------------------------------------------ navigatore: la carta con il nord in alto
// La carta non si gira: il navigatore fa il conto. Destra = azimut + 90°, sinistra = azimut − 90°,
// alle spalle = il reciproco (± 180°). Attorno all'esploratore c'è un goniometro; toccando un punto di riferimento
// si vede il suo azimut dal centro.
function goniometro() {
  let s = '<circle cx="500" cy="500" r="470" fill="none" stroke="#1f6fb3" stroke-opacity=".5" stroke-width="4"/>';
  for (let g = 0; g < 360; g += 10) {
    const a = (g * Math.PI) / 180, lungo = g % 30 ? 16 : 34, x = Math.sin(a), y = -Math.cos(a);
    s += `<line x1="${500 + x * 470}" y1="${500 + y * 470}" x2="${500 + x * (470 - lungo)}" y2="${500 + y * (470 - lungo)}" stroke="#1f6fb3" stroke-width="${g % 30 ? 3 : 5}"/>`;
    if (!(g % 30)) s += `<text x="${(500 + x * 405).toFixed(0)}" y="${(500 + y * 405 + 12).toFixed(0)}" font-size="34" font-weight="700" text-anchor="middle" fill="#1f6fb3">${tre(g)}</text>`;
  }
  return s;
}

function navigatore(el, api, R) {
  el.innerHTML = `<div class="missione">
      <div class="quiz-testa"><span>Cosa ho a destra?</span><span>codice ${api.codice}</span></div>
      <p class="domanda">L'esploratore è fermo al centro 🔵. Ti dirà verso cosa guarda e il suo azimut, poi ti chiederà cosa ha <b>a destra, a sinistra o alle spalle</b>. Fai il conto e cerca sulla carta cosa c'è in quella direzione.</p>
      <ul class="hint"><li><b>A destra</b>: azimut + 90° (se passi 360, togli 360).</li><li><b>A sinistra</b>: azimut − 90° (se va sotto 0, aggiungi 360).</li><li><b>Alle spalle</b>: il reciproco, azimut ± 180°.</li></ul>
      <p class="hint">Per esempio: guarda a 230° → a destra 320°, a sinistra 140°, alle spalle 050°. Tocca un punto di riferimento per vedere il suo azimut dal centro.</p>
      <div class="cm-carta-box"><svg class="cm-carta am-carta" viewBox="0 0 1000 1000" role="img" aria-label="La carta con l'esploratore al centro e il goniometro">${cartaSvg(R)}${goniometro()}<g class="am-linea"></g></svg></div>
      <p class="centro am-lettura" aria-live="polite"></p>
      <div id="risultato"></div>
    </div>`;
  const svg = el.querySelector('.am-carta');
  svg.addEventListener('click', (e) => {
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM().inverse());
    // il punto di riferimento più vicino al tocco
    const o = R.map((q) => ({ q, d: Math.hypot(q.x - p.x, 1000 - q.y - p.y) })).sort((a, b) => a.d - b.d)[0];
    if (!o || o.d > 110) return;
    el.querySelector('.am-linea').innerHTML = `<line x1="500" y1="500" x2="${o.q.x}" y2="${1000 - o.q.y}" stroke="#c62828" stroke-width="6" stroke-dasharray="18 10"/>`;
    el.querySelector('.am-lettura').innerHTML = `${o.q.icona} ${o.q.nome}: azimut <b>${tre(o.q.gradi)}°</b> dall'esploratore`;
  });
  api.chiediRisultato(el.querySelector('#risultato'), `Dopo il giro ${GIRI}, sul telefono dell'esploratore compare un <b>codice risultato</b> di 4 cifre. Fattelo dire e scrivilo qui.`);
}

// ------------------------------------------------------------------ esploratore: il paesaggio e le domande
function esploratore(el, api, R) {
  let k = 0, giuste = 0;
  const mostra = () => {
    const G = giro(R, api.codice, k);
    el.innerHTML = `<div class="missione">
        <div class="quiz-testa"><span>Giro ${k + 1} di ${GIRI}</span><span>giuste: ${giuste}</span></div>
        <ol class="domanda am-passi">
          <li>Girati verso <b>${G.fronte.icona} ${G.fronte.nome}</b> e leggi il suo <b>azimut</b> con la bussola.</li>
          <li>Di' al navigatore: «Guardo verso ${G.fronte.nome}, a … gradi».</li>
          <li>Chiedigli: «<b>Cosa c'è ${G.lato.chiedi}?</b>»</li>
          <li>Tocca qui sotto quello che ti risponde.</li></ol>
        <div class="am-scena"></div>
        <div class="scelte colonna am-scelte">${R.map((o, i) => `<button class="btn scelta" data-i="${i}">${o.icona} ${o.nome}</button>`).join('')}</div>
        <div class="am-esito" aria-live="polite"></div></div>`;
    scenaConBussola(el.querySelector('.am-scena'), generatore(`6.m3-${api.codice}-scena-${k}`), { oggetti: R, gradi: true, seme: `6.m3-${api.codice}` });
    el.querySelectorAll('[data-i]').forEach((b) => (b.onclick = () => {
      const scelto = R[Number(b.dataset.i)], ok = scelto === G.giusto;
      if (ok) giuste++;
      el.querySelectorAll('[data-i]').forEach((x) => { x.disabled = true; x.classList.toggle('giusta', R[Number(x.dataset.i)] === G.giusto); });
      b.classList.add(ok ? 'giusta' : 'sbagliata');
      el.querySelector('.am-esito').innerHTML = `<div class="msg ${ok ? 'bene' : 'avviso'}">${ok ? '✅ Giusto!' : '❌ No.'} Guardando ${G.fronte.nome} (azimut ${tre(G.fronte.gradi)}°), ${G.lato.nome} c'è <b>${G.giusto.icona} ${G.giusto.nome}</b> (azimut ${tre(G.giusto.gradi)}°): giratici e guarda.</div>
        <p class="centro"><button class="btn primario grande-btn" id="avanti">${k + 1 < GIRI ? 'Giro successivo →' : 'Risultato'}</button></p>`;
      el.querySelector('#avanti').onclick = () => { k++; k < GIRI ? mostra() : fine(); };
    }));
  };
  const fine = () => {
    const stelle = giuste === GIRI ? 3 : giuste >= MINIMO + 1 ? 2 : giuste >= MINIMO ? 1 : 0;
    api.fine({ stelle, superato: giuste >= MINIMO, messaggio: `Risposte giuste del navigatore: ${giuste} su ${GIRI}.` });
  };
  mostra();
}
