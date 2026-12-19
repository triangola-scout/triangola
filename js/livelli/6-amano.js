// Sezione 6 · Missione «Orienta la carta con un azimut» (in coppia)
// L'esploratore è in mezzo al bosco: vede UN SOLO punto di riferimento. Con la bussola ne legge l'azimut e lo dice
// al navigatore («vedo il campanile a 230°»). Il navigatore ha una carta SENZA freccia del nord, girata a caso, con
// tanti punti di riferimento, l'esploratore 🧒 al centro e una cosa nascosta (la tenda…). Finché non orienta la carta
// non sa nessun azimut: la gira finché il campanile sta sui 230° del goniometro (fermo sullo schermo, con il nord in
// alto). A carta orientata legge sul goniometro l'azimut della cosa nascosta e lo dice all'esploratore, che con la
// bussola si gira a quell'azimut e preme «È di qua». Il telefono dell'esploratore controlla (entro 15°). Quattro giri.
import { generatore } from '../motore/caso.js';
import { norm } from '../motore/direzioni.js';
import { scenaConBussola } from '../motore/bussola.js';

const GIRI = 4, MINIMO = 3, TOLLERANZA = 15;
const RIFERIMENTI = [
  { icona: '⛪', nome: 'il campanile' }, { icona: '🗼', nome: 'la torre' }, { icona: '📡', nome: "l'antenna" }, { icona: '🏰', nome: 'il castello' },
  { icona: '🏭', nome: 'la ciminiera' }, { icona: '🌳', nome: 'la grande quercia' }, { icona: '🏠', nome: 'la casa' }, { icona: '⛰️', nome: 'la cima' },
];
const NASCOSTE = [{ icona: '⛺', nome: 'la tenda' }, { icona: '⛲', nome: 'la fonte' }, { icona: '🛖', nome: 'la capanna' }, { icona: '🚩', nome: 'la bandiera' }];
const f = (v) => Math.round(v * 10) / 10;
const tre = (g) => String(Math.round(norm(g)) % 360).padStart(3, '0');
const scarto = (a, b) => { const d = Math.abs(norm(a) - norm(b)); return d > 180 ? 360 - d : d; };
const posto = (gradi, m) => ({ gradi, m, x: m * Math.sin((gradi * Math.PI) / 180), y: m * Math.cos((gradi * Math.PI) / 180), distanza: 40 + m * 0.05 });

// la scena: otto punti di riferimento tutto intorno e quattro cose nascoste nel bosco, più vicine. Uguale sui due telefoni.
function scena(codice) {
  const r = generatore(`6.m3-${codice}`), inizio = r.intero(45);
  const riferimenti = r.mescola(RIFERIMENTI).map((c, i) => ({ id: `p${i}`, ...c, ...posto(norm(inizio + i * 45 + r.intero(15) - 7), 260 + 10 * r.intero(17)) }));
  const nascoste = r.mescola(NASCOSTE).map((c, i) => ({ id: `n${i}`, ...c, ...posto(norm(inizio + 22 + 90 * i + r.intero(30) - 15), 120 + 10 * r.intero(8)) }));
  // il nord non è verso un lato del foglio: così la carta orientata non è mai «dritta» sullo schermo
  const Q = 15 + 5 * r.intero(12) + 90 * r.intero(4);
  return { riferimenti, nascoste, Q };
}

// un giro: il punto di riferimento che l'esploratore vede, la cosa da trovare, com'è girata la carta del navigatore
function giro(S, codice, k) {
  const r = generatore(`6.m3-${codice}-giro-${k}`);
  return { vede: r.scegli(S.riferimenti), cerca: S.nascoste[k % S.nascoste.length], carta: 5 * r.intero(72), guarda: 5 * r.intero(72) };
}

export function avvia(el, api) {
  const S = scena(api.codice);
  if (api.ruolo === 'nav') return navigatore(el, api, S);
  return esploratore(el, api, S);
}

// ------------------------------------------------------------------ navigatore: orientare la carta con un azimut
const RAGGIO = 150; // la carta: 300 × 300; il goniometro sta intorno, fermo
// dove sta un punto sul foglio: la sua direzione vera più Q
const sulFoglio = (S, o) => { const a = ((o.gradi + S.Q) * Math.PI) / 180, k = RAGGIO / 470; return { x: o.m * Math.sin(a) * k, y: -o.m * Math.cos(a) * k }; };
function cartaSvg(S) {
  const h = RAGGIO;
  let s = `<rect x="${-h}" y="${-h}" width="${2 * h}" height="${2 * h}" fill="#f6f1e3" stroke="#26241f" stroke-width="2"/>`;
  for (const o of S.nascoste) { const p = sulFoglio(S, o); s += `<circle cx="${f(p.x)}" cy="${f(p.y)}" r="20" fill="#cfe8c2"/>`; }
  for (const o of S.riferimenti) { const p = sulFoglio(S, o); s += `<text x="${f(p.x)}" y="${f(p.y + 9)}" font-size="26" text-anchor="middle">${o.icona}</text>`; }
  for (const o of S.nascoste) { const p = sulFoglio(S, o); s += `<text x="${f(p.x)}" y="${f(p.y + 7)}" font-size="20" text-anchor="middle">${o.icona}</text>`; }
  return s + `<text y="8" font-size="22" text-anchor="middle">🧒</text>`;
}
function goniometro() {
  let s = `<circle r="200" fill="none" stroke="#1f6fb3" stroke-width="2"/>`;
  for (let g = 0; g < 360; g += 5) {
    const a = (g * Math.PI) / 180, x = Math.sin(a), y = -Math.cos(a), l = g % 30 ? (g % 10 ? 5 : 9) : 14;
    s += `<line x1="${f(x * 200)}" y1="${f(y * 200)}" x2="${f(x * (200 - l))}" y2="${f(y * (200 - l))}" stroke="#1f6fb3" stroke-width="${g % 30 ? 1 : 2}"/>`;
    if (!(g % 30)) s += `<text x="${f(x * 212)}" y="${f(y * 212 + 5)}" font-size="13" font-weight="700" text-anchor="middle" fill="#1f6fb3">${tre(g)}</text>`;
  }
  return s + `<text y="-224" font-size="14" font-weight="700" text-anchor="middle" fill="#c62828">N</text>`;
}

function navigatore(el, api, S) {
  let k = 0;
  const mostra = () => {
    const G = giro(S, api.codice, k);
    let rot = G.carta, linea = null;
    el.innerHTML = `<div class="missione">
        <div class="quiz-testa"><span>Giro ${k + 1} di ${GIRI}</span><span>codice ${api.codice}</span></div>
        <p class="domanda">La carta <b>non ha la freccia del nord</b> ed è girata a caso: così non sai nessun azimut. L'esploratore 🧒 vede un solo punto di riferimento e ti dice il suo azimut («vedo il campanile a 230°»). <b>Gira la carta</b> finché quel punto sta su quei gradi del goniometro blu (il nord del goniometro è in alto): la carta è orientata.</p>
        <p class="domanda">Poi leggi sul goniometro l'azimut di <b>${G.cerca.icona} ${G.cerca.nome}</b> (dal centro 🧒) e diglielo. Tocca un punto della carta per vedere la sua linea e i suoi gradi.</p>
        <div class="orienta-box"></div>
        <p class="centro cm-tasti">${[-45, -10, -1, 1, 10, 45].map((p) => `<button class="btn piccolo" data-g="${p}" aria-label="Gira la carta ${p < 0 ? 'a sinistra' : 'a destra'} di ${Math.abs(p)} gradi">${p < 0 ? `↺ ${-p}°` : `↻ ${p}°`}</button>`).join('')}</p>
        <p class="centro am-lettura" aria-live="polite"></p>
        <p class="centro">${k + 1 < GIRI ? '<button class="btn primario" id="prossimo">Giro successivo ▶</button>' : ''}</p>
        <p class="hint centro">Passate al giro successivo insieme all'esploratore.</p>
        <div id="risultato"></div></div>`;
    const box = el.querySelector('.orienta-box');
    const tutti = [...S.riferimenti, ...S.nascoste];
    const disegna = () => {
      let l = '';
      if (linea) {
        const a = ((linea.gradi + S.Q + rot) * Math.PI) / 180;
        l = `<line x1="0" y1="0" x2="${f(Math.sin(a) * 200)}" y2="${f(-Math.cos(a) * 200)}" stroke="#c62828" stroke-width="2.5" stroke-dasharray="8 5"/>`;
        el.querySelector('.am-lettura').innerHTML = `${linea.icona} ${linea.nome}: sul goniometro <b>${tre(linea.gradi + S.Q + rot)}°</b>`;
      }
      box.innerHTML = `<svg viewBox="-240 -240 480 480" class="orienta-svg am-svg" role="img" aria-label="La carta senza freccia del nord, dentro un goniometro">
        <rect x="-240" y="-240" width="480" height="480" fill="#c8a679"/><g transform="rotate(${f(rot)})">${cartaSvg(S)}</g>${goniometro()}${l}</svg>`;
      box.querySelector('svg').onclick = (e) => {
        const svg = box.querySelector('svg'), pt = svg.createSVGPoint();
        pt.x = e.clientX;
        pt.y = e.clientY;
        const p = pt.matrixTransform(svg.getScreenCTM().inverse()), a = (-rot * Math.PI) / 180;
        // dal tocco sullo schermo alla carta (togliendo la rotazione)
        const q = { x: p.x * Math.cos(a) - p.y * Math.sin(a), y: p.x * Math.sin(a) + p.y * Math.cos(a) };
        const vicino = tutti.map((o) => { const w = sulFoglio(S, o); return { o, d: Math.hypot(w.x - q.x, w.y - q.y) }; }).sort((x, y) => x.d - y.d)[0];
        if (vicino && vicino.d < 30) { linea = vicino.o; disegna(); }
      };
    };
    el.querySelectorAll('[data-g]').forEach((b) => (b.onclick = () => { rot = norm(rot + Number(b.dataset.g)); disegna(); }));
    disegna();
    if (k + 1 < GIRI) el.querySelector('#prossimo').onclick = () => { k++; mostra(); };
    else api.chiediRisultato(el.querySelector('#risultato'), `Dopo il giro ${GIRI}, sul telefono dell'esploratore compare un <b>codice risultato</b> di 4 cifre. Fattelo dire e scrivilo qui.`);
  };
  mostra();
}

// ------------------------------------------------------------------ esploratore: un solo riferimento, poi la bussola
function esploratore(el, api, S) {
  let k = 0, giuste = 0;
  const mostra = () => {
    const G = giro(S, api.codice, k);
    el.innerHTML = `<div class="missione">
        <div class="quiz-testa"><span>Giro ${k + 1} di ${GIRI}</span><span>giuste: ${giuste}</span></div>
        <ol class="domanda">
          <li>Sei nel bosco: vedi solo <b>${G.vede.icona} ${G.vede.nome}</b>. Girati finché lo hai davanti e leggi il suo <b>azimut</b> con la bussola.</li>
          <li>Di' al navigatore: «Vedo ${G.vede.nome} a … gradi».</li>
          <li>Chiedigli l'azimut di <b>${G.cerca.icona} ${G.cerca.nome}</b> (tu non la vedi).</li>
          <li>Metti quell'azimut sulla bussola, girati finché l'ago rosso è nella casa e premi <b>È di qua</b>.</li></ol>
        <div class="am-scena"></div>
        <p class="centro"><button class="btn primario" id="qua">${G.cerca.icona} È di qua</button></p>
        <div class="am-esito" aria-live="polite"></div></div>`;
    const sc = scenaConBussola(el.querySelector('.am-scena'), generatore(`6.m3-${api.codice}-scena-${k}`), { oggetti: [G.vede], gradi: true, inizio: G.guarda, seme: `6.m3-${api.codice}` });
    el.querySelector('#qua').onclick = () => {
      const d = scarto(sc.pano.direzione(), G.cerca.gradi), ok = d <= TOLLERANZA;
      if (ok) giuste++;
      el.querySelector('#qua').disabled = true;
      el.querySelector('.am-esito').innerHTML = `<div class="msg ${ok ? 'bene' : 'avviso'}">${ok ? '✅ Giusto!' : `❌ Sbagliato di ${Math.round(d)}°.`} ${G.vede.nome.charAt(0).toUpperCase() + G.vede.nome.slice(1)} era a <b>${tre(G.vede.gradi)}°</b>, ${G.cerca.nome} a <b>${tre(G.cerca.gradi)}°</b>${ok ? '' : ': forse la carta non era orientata bene, o hai letto male la bussola'}.</div>
        <p class="centro"><button class="btn primario grande-btn" id="avanti">${k + 1 < GIRI ? 'Giro successivo →' : 'Risultato'}</button></p>`;
      el.querySelector('#avanti').onclick = () => { k++; k < GIRI ? mostra() : fine(); };
    };
  };
  const fine = () => {
    const stelle = giuste === GIRI ? 3 : giuste >= MINIMO ? 2 : 0;
    api.fine({ stelle, superato: giuste >= MINIMO, messaggio: `Cose nascoste trovate: ${giuste} su ${GIRI}.` });
  };
  mostra();
}
