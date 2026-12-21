// La carta con le righe da accendere e spegnere (dalla 0.17.0): il reticolo (blu), i meridiani e i paralleli
// geografici (rosso) e le linee del nord magnetico (viola tratteggiato). Si vede dove nascono convergenza e
// declinazione. Due viste:
//   'foglio'  un foglio di carta topografica (creaTerritorio + cartaSvg): le righe sono quasi parallele; il nord
//             vero è a C gradi dal nord della rete, il magnetico a D dal vero (angoli ingranditi per vederli)
//   'fuso'    un fuso intero, visto da lontano: il reticolo è dritto, parallelo al meridiano centrale; i meridiani
//             si stringono verso il Polo (in alto, fuori dal disegno). La convergenza è zero sul meridiano centrale
//             e cresce allontanandosi: a est il nord vero è a ovest del nord della rete, a ovest è a est.
//             fogli: [{x, y, lettera}] rettangoli da indicare (coordinate del disegno, 0–320 × 0–220).
//
//   stratiSvg({vista, strati: {rete, vero, magnetico}, C, D, terr, fogli, segno})   → l'SVG
//   convergenzaFuso(x, y)                    → la convergenza (gradi, + = nord vero a est della rete) nel fuso
//   cartaStrati(el, {vista, strati, C, D, terr, fogli, onCambia, onTocca})  → i tasti per accendere e spegnere,
//             la carta sotto; ritorna {strati(), imposta(strati), disegna(extra), blocca()}
//
// Colori come in motore/nord.js: blu = rete, rosso = vero, viola = magnetico.

import { cartaSvg } from './carta.js';
import { BLU, ROSSO, VIOLA } from './nord.js';

const f = (v) => v.toFixed(1);
export const INGRANDISCI = { C: 6, D: 3 }; // nel foglio gli angoli si disegnano più grandi

// il fuso: il Polo è sul meridiano centrale, molto sopra il disegno
const FUSO = { W: 320, H: 220, cx: 160, polo: -520 };
export function convergenzaFuso(x, y) {
  // la direzione del nord vero nel punto: verso il Polo. Angolo dal nord della rete (verticale), + = est
  return (Math.atan2(FUSO.cx - x, y - FUSO.polo) * 180) / Math.PI;
}

const etichetta = (x, y, testo, colore, ancora = 'middle') =>
  `<text x="${f(x)}" y="${f(y)}" font-size="SIZE" font-weight="700" text-anchor="${ancora}" fill="${colore}" stroke="#fff" stroke-width="STROKE" paint-order="stroke">${testo}</text>`;

function fusoSvg({ strati, D = 0, fogli = [], segno = null }) {
  const { W, H, cx, polo } = FUSO;
  const testo = (...a) => etichetta(...a).replace('SIZE', '11').replace('STROKE', '3.5');
  let s = `<svg viewBox="0 0 ${W} ${H + 22}" class="strati-svg" role="img" aria-label="Un fuso visto da lontano, con le righe accese" font-family="system-ui, sans-serif">`;
  s += `<defs><clipPath id="taglio-fuso"><rect x="0" y="0" width="${W}" height="${H}"/></clipPath></defs>`;
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#f6f1e3" stroke="#26241f" stroke-width="1.2"/>`;
  s += `<g clip-path="url(#taglio-fuso)">`;
  // un po' di paesaggio
  for (const [x, y, ic] of [[40, 60, '⛰️'], [250, 50, '⛰️'], [120, 170, '🌲'], [290, 180, '🌲'], [70, 150, '🏘️'], [205, 120, '🏘️']]) s += `<text x="${x}" y="${y}" font-size="14" opacity=".5">${ic}</text>`;
  if (strati.rete) {
    for (let x = cx % 32; x <= W; x += 32) s += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="${BLU}" stroke-width="${x === cx ? 1.4 : .9}" stroke-opacity=".75"/>`;
    for (let y = 14; y <= H; y += 32) s += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${BLU}" stroke-width=".9" stroke-opacity=".75"/>`;
  }
  if (strati.vero) {
    // meridiani: rette dal Polo; paralleli: archi con centro nel Polo
    for (let k = -6; k <= 6; k++) {
      s += `<line x1="${cx}" y1="${polo}" x2="${cx + k * 30}" y2="${H + 40}" stroke="${ROSSO}" stroke-width="${k ? 1 : 1.8}" stroke-opacity=".8"/>`;
    }
    for (let r = -polo + 20; r < -polo + H + 60; r += 40) s += `<circle cx="${cx}" cy="${polo}" r="${r}" fill="none" stroke="${ROSSO}" stroke-width=".9" stroke-opacity=".7"/>`;
  }
  if (strati.magnetico) {
    s += `<g transform="rotate(${f(D * INGRANDISCI.D)} ${cx} ${H / 2})">`;
    for (let x = -200; x <= W + 200; x += 26) s += `<line x1="${x}" y1="-200" x2="${x}" y2="${H + 200}" stroke="${VIOLA}" stroke-width="1" stroke-dasharray="6 4" stroke-opacity=".85"/>`;
    s += `</g>`;
  }
  for (const g of fogli) s += `<rect x="${g.x - 17}" y="${g.y - 13}" width="34" height="26" fill="#fff" fill-opacity=".55" stroke="#26241f" stroke-width="1.4"/><text x="${g.x}" y="${g.y + 5}" font-size="14" font-weight="700" text-anchor="middle" fill="#26241f">${g.lettera}</text>`;
  if (segno) s += `<circle cx="${f(segno.x)}" cy="${f(segno.y)}" r="5" fill="${segno.colore || '#c9581f'}" stroke="#fff" stroke-width="1.5"/>`;
  s += `</g>`;
  if (strati.vero) s += testo(cx, H + 15, 'meridiano centrale', ROSSO);
  else if (strati.rete) s += testo(cx, H + 15, 'riga centrale del reticolo', BLU);
  s += testo(10, H + 15, 'O', '#26241f', 'start') + testo(W - 10, H + 15, 'E', '#26241f', 'end');
  return s + `</svg>`;
}

function foglioSvg({ strati, C = 0, D = 0, terr }) {
  let s = cartaSvg(terr, { scala: 25000, scalaGrafica: false, scritta: false }).replace(/<\/svg>$/, '');
  const c = C * INGRANDISCI.C, d = D * INGRANDISCI.D;
  s += `<g pointer-events="none">`;
  const famiglia = (ang, colore, tratt, passo, sfasa) => {
    let g = `<g transform="rotate(${f(ang)} 50 50)">`;
    for (let x = -60 + sfasa; x <= 160; x += passo) g += `<line x1="${x}" y1="-60" x2="${x}" y2="160" stroke="${colore}" stroke-width=".45" stroke-opacity=".8" ${tratt ? 'stroke-dasharray="2.5 1.6"' : ''}/>`;
    return g + `</g>`;
  };
  s += `<clipPath id="taglio-foglio"><rect x="0" y="0" width="100" height="100"/></clipPath><g clip-path="url(#taglio-foglio)">`;
  if (strati.rete) {
    s += famiglia(0, BLU, false, 20, 10);
    for (let y = 10; y < 100; y += 20) s += `<line x1="0" y1="${y}" x2="100" y2="${y}" stroke="${BLU}" stroke-width=".45" stroke-opacity=".8"/>`;
  }
  if (strati.vero) s += famiglia(c, ROSSO, false, 20, 0);
  if (strati.magnetico) s += famiglia(c + d, VIOLA, true, 14, 3);
  s += `</g>`;
  // in alto a destra, le frecce dei nord accesi
  const freccia = (ang, colore, tratt) => `<g transform="translate(90 13) rotate(${f(ang)})"><line y1="7" y2="-6" stroke="${colore}" stroke-width="1.1" ${tratt ? 'stroke-dasharray="1.6 1"' : ''}/><polygon points="0,-9 2.2,-5 -2.2,-5" fill="${colore}"/></g>`;
  s += `<circle cx="90" cy="13" r="9" fill="#fff" fill-opacity=".75" stroke="#26241f" stroke-width=".2"/>`;
  if (strati.rete) s += freccia(0, BLU, false);
  if (strati.vero) s += freccia(c, ROSSO, false);
  if (strati.magnetico) s += freccia(c + d, VIOLA, true);
  return s + `</g></svg>`;
}

export function stratiSvg({ vista = 'foglio', strati = { rete: true, vero: false, magnetico: false }, C = 0, D = 0, terr = null, fogli = [], segno = null }) {
  return vista === 'fuso' ? fusoSvg({ strati, D, fogli, segno }) : foglioSvg({ strati, C, D, terr });
}

const NOMI = {
  rete: ['🟦', 'Reticolo', 'nord della rete'],
  vero: ['🟥', 'Meridiani e paralleli', 'nord vero'],
  magnetico: ['🟪', 'Linee magnetiche', 'nord magnetico'],
};

export function cartaStrati(el, { vista = 'foglio', strati = { rete: true, vero: false, magnetico: false }, C = 0, D = 0, terr = null, fogli = [], onCambia = () => {}, onTocca = null } = {}) {
  let st = { ...strati }, extra = {}, bloccata = false;
  el.innerHTML = `<div class="strati-tasti" role="group" aria-label="Le righe da accendere e spegnere">${Object.entries(NOMI).map(([k, [ic, t]]) => `<button class="btn piccolo strato strato-${k}" data-s="${k}" aria-pressed="false">${ic} ${t}</button>`).join('')}</div>
    <div class="strati-box"></div>
    ${vista === 'foglio' ? '<p class="hint centro">Gli angoli tra le righe sono disegnati più grandi, per vederli.</p>' : ''}`;
  const box = el.querySelector('.strati-box');
  const disegna = (nuovo = extra) => {
    extra = nuovo;
    box.innerHTML = stratiSvg({ vista, strati: st, C, D, terr, fogli, ...extra });
    el.querySelectorAll('[data-s]').forEach((b) => { b.setAttribute('aria-pressed', st[b.dataset.s] ? 'true' : 'false'); b.classList.toggle('acceso', !!st[b.dataset.s]); });
  };
  el.querySelectorAll('[data-s]').forEach((b) => (b.onclick = () => { if (bloccata) return; st[b.dataset.s] = !st[b.dataset.s]; disegna(); onCambia({ ...st }); }));
  if (onTocca) box.onclick = (e) => {
    if (bloccata) return;
    const svg = box.querySelector('svg'), pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM().inverse());
    onTocca(p);
  };
  disegna();
  return {
    strati: () => ({ ...st }),
    imposta: (nuovi) => { st = { ...nuovi }; disegna(); },
    disegna,
    blocca: () => { bloccata = true; el.querySelectorAll('[data-s]').forEach((b) => (b.disabled = true)); },
  };
}
