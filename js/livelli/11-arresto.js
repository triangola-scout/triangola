// Sezione 11 · Allenamento «Il punto di arresto» (da soli)
// Quando la meta è piccola (una fonte nel bosco, una capanna) è facile passarle accanto senza vederla. Il punto
// di arresto è una cosa grande, poco dopo la meta e di traverso alla strada (un torrente, una strada, il margine
// del bosco): se ci arrivi, sei andato troppo avanti. Due tipi di domande:
//   scegli     sulla carta quattro cose segnate con un numero: quale fa da punto di arresto?
//   perché     le domande sul senso: dove deve stare, perché un masso no, cosa fai quando ci arrivi
import { casuale } from '../motore/caso.js';
import { eseguiQuiz, domandaScelta } from '../motore/quiz.js';

const LINEARI = [
  { nome: 'il torrente', colore: '#3d8fd1', largo: 1.1, onde: true },
  { nome: 'la strada sterrata', colore: '#b07a46', largo: 1.6 },
  { nome: 'il margine del bosco', colore: '#4f9a45', largo: 1.2, bosco: true },
  { nome: 'il recinto dei pascoli', colore: '#26241f', largo: 0.5, tratteggio: true },
];
const PUNTUALI = [{ nome: 'il masso isolato', icona: '🪨' }, { nome: "l'albero isolato", icona: '🌳' }, { nome: 'il rudere', icona: '🏚️' }];
const METE = [{ nome: 'la fonte', icona: '⛲' }, { nome: 'la capanna', icona: '🛖' }, { nome: 'la tenda', icona: '⛺' }];
const NUMERI = ['1', '2', '3', '4'];

// la scena in coordinate «di marcia»: u in avanti, v di lato (metri); poi si gira di th gradi e si mette sulla carta
function scena(r) {
  const th = 5 * r.intero(72), D = 400 + 10 * r.intero(15), meta = r.scegli(METE);
  const lin = r.mescola(LINEARI), punt = r.scegli(PUNTUALI);
  const s = r() < 0.5 ? -1 : 1;
  const cose = [
    { tipo: 'arresto', ...lin[0], da: { u: D + 110 + r.intero(70), v: -320 }, a: { u: D + 140 + r.intero(70), v: 320 }, segno: { v: 0 } },
    { tipo: 'prima', ...lin[1], da: { u: D - 170 - r.intero(60), v: -300 }, a: { u: D - 200 - r.intero(60), v: 300 }, segno: { v: 0 } },
    { tipo: 'parallelo', ...lin[2], da: { u: -50, v: s * (150 + r.intero(60)) }, a: { u: D + 350, v: s * (170 + r.intero(60)) }, segno: { u: D + 80 } },
    { tipo: 'puntuale', ...punt, p: { u: D + 130 + r.intero(40), v: s * -(15 + r.intero(25)) } },
  ];
  return { th, D, meta, cose };
}

// da (u, v) alla carta (x, y in unità 0…100 = 1200 m, nord in alto)
function aCarta(sc, q) {
  // il centro della carta (600, 600 su 1200 m) è a metà strada tra 🧒 e la meta; u lungo l'azimut th, v a destra
  const t = (sc.th * Math.PI) / 180, u = q.u - sc.D / 2;
  const x = 600 + u * Math.sin(t) + q.v * Math.cos(t), y = 600 + u * Math.cos(t) - q.v * Math.sin(t);
  return { x: x / 12, y: 100 - y / 12 };
}
const sulla = (c, f) => ({ u: c.da.u + (c.a.u - c.da.u) * f, v: c.da.v + (c.a.v - c.da.v) * f });

function cartaSvg(sc, numeri) {
  const P = (q) => aCarta(sc, q);
  let s = `<svg viewBox="0 0 100 100" class="carta-svg" role="img" aria-label="Carta con la partenza, la meta e quattro cose segnate con un numero" font-family="Arial, sans-serif">
    <rect width="100" height="100" fill="#fbf8ef"/>`;
  // prima i boschi (sotto), poi le linee (sopra), così nessuna linea resta coperta
  for (const c of sc.cose) {
    if (c.tipo === 'puntuale' || !c.bosco) continue;
    const a = P(c.da), b = P(c.a);
    {
      // il bosco dalla parte lontana della linea (per «prima» e «arresto»: oltre; per «parallelo»: di lato)
      const verso = c.tipo === 'parallelo' ? { u: 0, v: Math.sign(c.da.v) * 400 } : { u: 400, v: 0 };
      const a2 = P({ u: c.da.u + verso.u, v: c.da.v + verso.v }), b2 = P({ u: c.a.u + verso.u, v: c.a.v + verso.v });
      s += `<path d="M${a.x},${a.y} L${b.x},${b.y} L${b2.x},${b2.y} L${a2.x},${a2.y} Z" fill="#cfe8c2"/>`;
    }
  }
  for (const c of sc.cose) {
    if (c.tipo === 'puntuale') continue;
    const a = P(c.da), b = P(c.a), m = P(sulla(c, 0.5));
    const d = c.onde ? `M${a.x},${a.y} Q${m.x + 3},${m.y - 3} ${b.x},${b.y}` : `M${a.x},${a.y} L${b.x},${b.y}`;
    s += `<path d="${d}" fill="none" stroke="${c.colore}" stroke-width="${c.largo}" ${c.tratteggio ? 'stroke-dasharray="1.5 1"' : ''}/>`;
  }
  const A = P({ u: 0, v: 0 }), M = P({ u: sc.D, v: 0 });
  s += `<defs><marker id="fr" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="4" markerHeight="4" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#7b1fa2"/></marker></defs>
    <line x1="${A.x}" y1="${A.y}" x2="${M.x}" y2="${M.y}" stroke="#7b1fa2" stroke-width=".7" stroke-opacity=".8" marker-end="url(#fr)"/>`;
  s += `<text x="${A.x}" y="${A.y + 1.8}" font-size="5" text-anchor="middle">🧒</text><text x="${M.x}" y="${M.y + 1.6}" font-size="4.2" text-anchor="middle">${sc.meta.icona}</text>`;
  for (const c of sc.cose) {
    if (c.tipo === 'puntuale') { const p = P(c.p); s += `<text x="${p.x}" y="${p.y + 1.5}" font-size="4.2" text-anchor="middle">${c.icona}</text>`; }
  }
  // i numeri delle cose
  numeri.forEach(({ c, n }) => {
    let q;
    if (c.tipo === 'puntuale') q = { u: c.p.u + 60, v: c.p.v + (c.p.v > 0 ? 70 : -70) };
    else if (c.tipo === 'parallelo') q = { u: c.segno.u, v: c.da.v };
    else { const f = (0 - c.da.v) / (c.a.v - c.da.v); q = { ...sulla(c, f) }; q.v += 70; }
    const p = P(q);
    s += `<g transform="translate(${p.x} ${p.y})"><circle r="2.8" fill="#1f6fb3" stroke="#fff" stroke-width=".5"/><text y="1.2" font-size="3.4" font-weight="700" text-anchor="middle" fill="#fff">${n}</text></g>`;
  });
  s += `<g transform="translate(95 6)"><path d="M0,-4 L2,2 L0,1 L-2,2 Z" fill="#c62828"/><text y="6" font-size="3" text-anchor="middle" font-weight="700">N</text></g></svg>`;
  return s;
}

export function scegli(r) {
  const sc = scena(r), ordine = r.mescola(sc.cose).map((c, i) => ({ c, n: NUMERI[i] }));
  const perche = {
    arresto: 'grande, poco dopo la meta e di traverso alla tua strada: se ci arrivi, hai passato la meta',
    prima: 'la incontri prima della meta: ti fermeresti troppo presto',
    parallelo: 'corre accanto alla tua strada, non la attraversa: non ti ferma (però è un buon corrimano)',
    puntuale: 'è piccolo: se sbagli di poco la direzione ci passi accanto senza vederlo',
  };
  return domandaScelta(r, {
    testo: `Vai da 🧒 a ${sc.meta.nome} ${sc.meta.icona}, nel bosco: è piccola e potresti passarle accanto. Quale di queste cose ti fa da <b>punto di arresto</b>?`,
    figura: `<div class="carta-box">${cartaSvg(sc, ordine)}</div>`,
    opzioni: ordine.map(({ c, n }) => ({ t: `${n} · ${c.nome}`, ok: c.tipo === 'arresto' })),
    spiega: ordine.map(({ c, n }) => `${n} · ${c.nome}: ${perche[c.tipo]}.`).join('<br>'),
  });
}

export const CONCETTI = [
  { testo: 'A cosa serve il punto di arresto?', giusta: 'A capire che sei andato troppo avanti, prima di perderti',
    sbagliate: ['A trovare la strada più corta', 'A sapere quanto tempo manca'], spiega: 'Se arrivi al punto di arresto vuol dire che hai passato la meta: torni indietro di poco, invece di continuare chissà dove.' },
  { testo: 'Dove deve stare il punto di arresto?', giusta: 'Poco dopo la meta (100–200 m), di traverso alla tua strada',
    sbagliate: ['Poco prima della meta', 'Un chilometro dopo la meta', 'Dove vuoi, basta che sia grande'], spiega: 'Dopo la meta, così non ti ferma troppo presto; vicino, così torni indietro di poco; di traverso, così non puoi mancarlo.' },
  { testo: 'Hai raggiunto il punto di arresto (il torrente) senza vedere la fonte. Cosa fai?', giusta: "Hai passato la fonte: torna indietro di poco, con l'azimut reciproco, e cercala",
    sbagliate: ['Attraversa il torrente e continua', 'Cammina lungo il torrente finché trovi la fonte'], spiega: 'La fonte è prima del torrente: torna indietro sulla tua linea (azimut reciproco) contando i passi, e guardati intorno.' },
  { testo: 'Perché un masso isolato non va bene come punto di arresto?', giusta: 'È piccolo: se sbagli di poco la direzione ci passi accanto senza vederlo',
    sbagliate: ['Perché i massi si spostano', 'Va benissimo, anzi è il migliore'], spiega: 'Il punto di arresto deve «prenderti» anche se hai sbagliato un po’ la direzione: per questo va bene una cosa lunga, come un torrente o una strada.' },
  { testo: 'Un sentiero che corre accanto a te, parallelo, ti fa da punto di arresto?', giusta: 'No: non lo attraversi, quindi non ti ferma (però è un buon corrimano)',
    sbagliate: ['Sì, perché è lungo', 'Sì, se è segnato bianco e rosso'], spiega: 'Per fermarti deve attraversare la tua strada. Una linea parallela si usa in un altro modo: come corrimano da seguire (sezione 20).' },
];

export function avvia(el, api) {
  const r = casuale();
  const domande = [...[...Array(6)].map(() => scegli(r)), ...r.mescola(CONCETTI).slice(0, 4).map((c) =>
    domandaScelta(r, { testo: c.testo, opzioni: [{ t: c.giusta, ok: true }, ...c.sbagliate.map((t) => ({ t }))], spiega: c.spiega }))];
  eseguiQuiz(el, api, { domande: r.mescola(domande), minimo: 7 });
}
