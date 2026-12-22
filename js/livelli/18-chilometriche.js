// Sezione 18 · Allenamento «Le coordinate chilometriche» (da soli)
// Un pezzo di carta di 4 × 4 km con il reticolo ogni km (motore/coordinate.js). Prima la Est, poi la Nord.
// 7 domande, se ne superano con 5:
//   in quale quadretto (4 cifre); le 6 cifre di un punto (2 volte); tocca il punto delle 6 cifre (2 volte);
//   le 6 cifre con il quadretto diviso in 100 m (come il romer); dalle coordinate complete (in metri) alle 6 cifre.

import { casuale } from '../motore/caso.js';
import { eseguiQuiz, domandaScelta } from '../motore/quiz.js';
import { foglioUtm, utmSvg, seiCifre, quattroCifre, mil, daSvgUtm, puntoSvg } from '../motore/coordinate.js';

// un punto dentro il foglio, lontano dalle righe (così le 6 cifre non sono ambigue)
const punto = (r, fg) => ({ e: fg.e0 * 1000 + r.intero(4) * 1000 + r.intero(10) * 100 + 25 + r.intero(50), n: fg.n0 * 1000 + r.intero(4) * 1000 + r.intero(10) * 100 + 25 + r.intero(50) });
const scambia = (s) => s.split(' ').reverse().join(' ');
const piu = (s, de, dn) => { const [e, n] = s.split(' '); const z = (x, d) => String((Number(x) + d + 1000) % 1000).padStart(x.length, '0'); return `${z(e, de)} ${z(n, dn)}`; };
const unici = (giusta, altre) => [...new Set(altre.filter((x) => x !== giusta))].slice(0, 3);

function quadretto(r) {
  const fg = foglioUtm(r), c = r.scegli(fg.cose), g = quattroCifre(c.e, c.n);
  return domandaScelta(r, {
    testo: `In quale quadretto di 1 km è ${c.nome} ${c.icona}? (4 cifre: prima la Est, poi la Nord)`, figura: utmSvg(fg),
    opzioni: [{ t: g, ok: true }, ...unici(g, [scambia(g), piu(g, 1, 0), piu(g, 0, 1), piu(g, 1, 1)]).map((t) => ({ t }))],
    spiega: `Il quadretto si chiama con le righe del suo <b>angolo in basso a sinistra</b>: la riga verticale a sinistra (Est) e quella orizzontale sotto (Nord). ${c.nome.replace(/^./, (x) => x.toUpperCase())} è nel quadretto <b>${g}</b>.`,
  });
}

function sei(r) {
  const fg = foglioUtm(r), p = punto(r, fg), g = seiCifre(p.e, p.n);
  return domandaScelta(r, {
    testo: 'Quali sono le coordinate a <b>6 cifre</b> del punto <b>P</b>? (stima i decimi del quadretto: prima la Est, poi la Nord)', figura: utmSvg(fg, { punti: [{ ...p, testo: 'P' }] }),
    opzioni: [{ t: g, ok: true }, ...unici(g, [scambia(g), piu(g, 3, 0), piu(g, 0, -3), piu(g, -2, 2)]).map((t) => ({ t }))],
    spiega: `Est: la riga a sinistra di P più i decimi verso destra; Nord: la riga sotto P più i decimi verso l'alto. Le coordinate sono <b>${g}</b> (${mil(Math.floor(p.e / 100) * 100)} E, ${mil(Math.floor(p.n / 100) * 100)} N).`,
  });
}

function tocca(r) {
  const fg = foglioUtm(r), p = punto(r, fg), g = seiCifre(p.e, p.n);
  return {
    testo: `Tocca sulla carta il punto <b>${g}</b> (prima la Est, poi la Nord).`,
    disegna(corpo, rispondi) {
      corpo.innerHTML = '<div class="coord-box"></div>';
      const box = corpo.querySelector('.coord-box');
      box.innerHTML = utmSvg(fg);
      box.onclick = (e) => {
        const t = daSvgUtm(fg, puntoSvg(box.querySelector('svg'), e)), q = { e: Math.floor(p.e / 100) * 100 + 50, n: Math.floor(p.n / 100) * 100 + 50 };
        const ok = Math.abs(t.e - q.e) <= 100 && Math.abs(t.n - q.n) <= 100;
        box.onclick = null;
        box.innerHTML = utmSvg(fg, { punti: [{ ...q, testo: g, colore: '#2e7d32' }], segno: { ...t, colore: ok ? '#2e7d32' : '#c62828' } });
        rispondi(ok, `${g}: Est ${g.slice(0, 2)} e ${g[2]} decimi verso destra, Nord ${g.slice(4, 6)} e ${g[6]} decimi verso l'alto. È il punto verde${ok ? '' : `; tu hai toccato ${seiCifre(t.e, t.n)}`}.`);
      };
    },
  };
}

function romer(r) {
  const fg = foglioUtm(r, { cose: 3 }), p = punto(r, fg), g = seiCifre(p.e, p.n);
  return domandaScelta(r, {
    testo: 'Qui il quadretto di P è diviso in 100 m, come fa il <b>romer</b> (la scaletta sulla bussola o sul righello). Le 6 cifre di P?',
    figura: utmSvg(fg, { punti: [{ ...p, testo: 'P' }], griglia100: { e: Math.floor(p.e / 1000) * 1000, n: Math.floor(p.n / 1000) * 1000 } }),
    opzioni: [{ t: g, ok: true }, ...unici(g, [scambia(g), piu(g, 1, 0), piu(g, 0, 1), piu(g, 1, 1)]).map((t) => ({ t }))],
    spiega: `Si contano i quadratini di 100 m: verso destra per la Est, verso l'alto per la Nord, e si prende quello <b>dove sta</b> P (non quello più vicino): <b>${g}</b>.`,
  });
}

function complete(r) {
  const fg = foglioUtm(r), p = punto(r, fg), g = seiCifre(p.e, p.n);
  return domandaScelta(r, {
    testo: `Il GPS dice: <b>E ${mil(p.e)} · N ${mil(p.n)}</b>. Che coordinate a 6 cifre detti al compagno?`,
    opzioni: [{ t: g, ok: true }, ...unici(g, [scambia(g), `${String(p.e).slice(0, 3)} ${String(p.n).slice(0, 3)}`, `${String(p.e).slice(-3)} ${String(p.n).slice(-3)}`]).map((t) => ({ t }))],
    spiega: `Delle coordinate complete si tengono le cifre dei <b>km</b> che cambiano sul foglio (le due prima delle centinaia) e le <b>centinaia di metri</b>: ${mil(p.e)} → <b>${g.slice(0, 3)}</b>, ${mil(p.n)} → <b>${g.slice(4)}</b>.`,
  });
}

export const domandeChilometriche = (r) => [quadretto(r), sei(r), tocca(r), romer(r), complete(r)];

export function avvia(el, api) {
  const r = casuale();
  eseguiQuiz(el, api, { domande: [quadretto(r), sei(r), tocca(r), sei(r), romer(r), tocca(r), complete(r)], minimo: 5 });
}
