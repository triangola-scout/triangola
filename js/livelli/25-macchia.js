// Lezione 25.9 · Allenamento «Quanto è grande la macchia?» (da soli)
// Il cono dell'errore: di lato si sbaglia con la direzione (1° ≈ 17 m ogni km), in avanti con la distanza (il passo).
// Alla fine non sei in un punto ma in una «macchia» allungata. 6 domande, se ne superano con 4.

import { casuale } from '../motore/caso.js';
import { eseguiQuiz, domandaScelta } from '../motore/quiz.js';

const tondo = (m) => (m < 20 ? Math.round(m) : m < 100 ? Math.round(m / 5) * 5 : Math.round(m / 10) * 10);
const lato = (km, g) => tondo(km * 1000 * Math.tan((g * Math.PI) / 180));
const km$ = (km) => km.toLocaleString('it-IT');
const unici = (giusta, altre) => [...new Set(altre.map(String))].filter((x) => x !== String(giusta)).slice(0, 3);

// la macchia disegnata: partenza in basso, meta in alto, l'ellisse intorno alla meta (in scala)
export function macchiaSvg(distM, largaM, lungaM) {
  const H = 150, k = H / Math.max(distM, 1);
  const rx = Math.max(4, largaM * k), ry = Math.max(4, lungaM * k);
  let s = `<svg viewBox="0 0 220 200" class="coord-svg" role="img" aria-label="La macchia dove puoi essere arrivato" font-family="system-ui, sans-serif">`;
  s += `<rect x="1" y="1" width="218" height="198" rx="10" fill="#fffdf7" stroke="#e0d6c2"/>`;
  s += `<line x1="110" y1="180" x2="110" y2="30" stroke="#26241f" stroke-dasharray="4 4"/>`;
  s += `<line x1="110" y1="180" x2="${110 + rx}" y2="30" stroke="#c9581f" stroke-opacity=".5"/><line x1="110" y1="180" x2="${110 - rx}" y2="30" stroke="#c9581f" stroke-opacity=".5"/>`;
  s += `<ellipse cx="110" cy="30" rx="${rx}" ry="${ry}" fill="#c9581f" fill-opacity=".25" stroke="#c9581f" stroke-width="2"/>`;
  s += `<circle cx="110" cy="180" r="5" fill="#1f6fb3"/><text x="118" y="184" font-size="11">partenza</text><text x="110" y="34" font-size="16" text-anchor="middle">🚩</text>`;
  return s + `</svg>`;
}

function diLato(r) {
  const km = [0.5, 1, 1.5, 2, 3][r.intero(5)], g = 2 + r.intero(5), m = lato(km, g);
  return domandaScelta(r, {
    testo: `Marci all'azimut per <b>${km$(km)} km</b>, con un errore di direzione di <b>${g}°</b>. Di quanto puoi finire <b>di lato</b> alla meta?`,
    opzioni: [{ t: `circa ${m} m`, ok: true }, ...unici(m, [tondo(m / 6), tondo(m * 4), tondo(g * 10), tondo(m / 2 + 7)]).map((t) => ({ t: `circa ${t} m` }))],
    spiega: `Regola pratica: <b>1° ≈ 17 m ogni km</b>. ${g}° su ${km$(km)} km ≈ 17 × ${g} × ${km$(km)} ≈ <b>${m} m</b>, da una parte o dall'altra.`,
  });
}

function inAvanti(r) {
  const d = [300, 500, 800, 1000, 1200][r.intero(5)], pc = [5, 10, 15][r.intero(3)], m = tondo((d * pc) / 100);
  return domandaScelta(r, {
    testo: `Il tratto è lungo <b>${d} m</b> e conti i doppi passi; in salita e nel bosco il passo può sbagliare del <b>${pc}%</b>. Di quanto puoi finire <b>prima o dopo</b> la meta?`,
    opzioni: [{ t: `circa ${m} m`, ok: true }, ...unici(m, [pc, tondo(m * 3), tondo(m / 4), tondo(d / 2)]).map((t) => ({ t: `circa ${t} m` }))],
    spiega: `Il ${pc}% di ${d} m è <b>${m} m</b>: è l'errore in avanti (o indietro), lungo la direzione di marcia.`,
  });
}

function figura(r) {
  const km = [0.8, 1, 1.2, 1.5][r.intero(4)], g = 2 + r.intero(3), pc = [5, 10][r.intero(2)], L = lato(km, g), A = tondo(km * 10 * pc);
  const t = (a, b) => `larga circa ${2 * a} m, lunga circa ${2 * b} m`;
  return domandaScelta(r, {
    testo: `Marci per <b>${km$(km)} km</b>: la bussola può sbagliare di <b>${g}°</b> e il passo del <b>${pc}%</b>, da una parte o dall'altra. Com'è la macchia dove puoi essere alla fine?`,
    figura: macchiaSvg(km * 1000, L, A),
    opzioni: [{ t: t(L, A), ok: true }, { t: t(A, L) }, { t: t(L / 2, A / 2) }, { t: 'È un punto: se sei preciso, arrivi proprio alla meta' }].filter((o, i, a) => a.findIndex((x) => x.t === o.t) === i),
    spiega: `Di lato: ${g}° su ${km$(km)} km ≈ ${L} m per parte, quindi <b>${2 * L} m</b> in tutto. In avanti: il ${pc}% di ${km * 1000} m = ${A} m per parte, quindi <b>${2 * A} m</b>. Nessuno è preciso al grado e al passo: per questo si cerca una cosa <b>grande</b> vicino alla meta.`,
  });
}

function quale(r) {
  const km = 2, g = 3, pc = [3, 5, 8][r.intero(3)], L = lato(km, g), A = km * 10 * pc;
  const giusta = L > A ? 'L\'errore di direzione' : L < A ? 'L\'errore del passo' : 'Sono uguali';
  return domandaScelta(r, {
    testo: `Su <b>2 km</b>, che cosa ti sposta di più: <b>3°</b> di errore di direzione o il <b>${pc}%</b> di errore sul passo?`,
    opzioni: [{ t: 'L\'errore di direzione', ok: giusta === 'L\'errore di direzione' }, { t: 'L\'errore del passo', ok: giusta === 'L\'errore del passo' }, { t: 'Sono uguali', ok: giusta === 'Sono uguali' }],
    spiega: `3° su 2 km ≈ 17 × 3 × 2 ≈ <b>${L} m</b> di lato; il ${pc}% di 2000 m = <b>${A} m</b> in avanti. ${giusta === 'Sono uguali' ? 'Più o meno uguali.' : `Pesa di più ${giusta.toLowerCase()}.`}`,
  });
}

const CONCETTI = [
  { testo: 'Devi fare 2 km nel bosco verso una tenda. A metà strada c\'è un ponte che si riconosce bene. Che cosa conviene?', opzioni: [{ t: 'Andare al ponte, controllare, e ripartire da lì: la macchia torna piccola', ok: true }, { t: 'Tirare dritto per 2 km: un tratto solo è più preciso' }, { t: 'Non cambia niente' }],
    spiega: 'Ogni volta che riconosci un punto sicuro, sai di nuovo <b>esattamente</b> dove sei: l\'errore ricomincia da zero. Due tratti da 1 km con un controllo in mezzo danno una macchia larga la metà.' },
  { testo: 'Cerchi un rifugio piccolo alla fine di un tratto lungo. Che cosa fai, sapendo che arriverai dentro una macchia larga un centinaio di metri?', opzioni: [{ t: 'Scelgo un punto d\'attacco grande vicino al rifugio, o un corrimano che ci porta', ok: true }, { t: 'Cammino più piano: così l\'errore sparisce' }, { t: 'Niente: se la bussola è buona arrivo preciso' }],
    spiega: 'L\'errore c\'è sempre: si rimedia con <b>punto d\'attacco</b>, <b>corrimano</b>, <b>mira di lato</b> e <b>punto di arresto</b> (sezioni 13 e 24).' },
];

export function avvia(el, api) {
  const r = casuale();
  const c = r.mescola(CONCETTI);
  eseguiQuiz(el, api, { domande: [diLato(r), inAvanti(r), figura(r), quale(r), domandaScelta(r, c[0]), domandaScelta(r, c[1])], minimo: 4 });
}
