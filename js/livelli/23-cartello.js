// Sezione 23 · Allenamento «Leggi il cartello» (da soli)
// Ai bivi ci sono i cartelli bianchi e rossi: numero del sentiero, posti dove porta, tempo di cammino. Il tempo
// è quello di un escursionista medio (qui: la regola del gioco). Si legge il cartello e si controlla sulla carta:
// quale sentiero prendo, a che ora arrivo, verso dove parte, quanto ci mette il mio gruppo.

import {casuale} from "../motore/caso.js";
import {eseguiQuiz, domandaScelta} from "../motore/quiz.js";
import {creaEscursione, vistaCarta, daQui, tratta, tempoTratta, percorso, puntoA, segnoTesto, orette, orario} from "../motore/escursione.js";
import {DIREZIONI} from "../motore/direzioni.js";

// le frecce del cartello: per ogni sentiero che parte da qui, il primo posto e (se c'è) uno più lontano
function frecce(es, nodo){
  return daQui(es, nodo.id).map(s => {
    const t = tratta(es, s, nodo.id), primo = {nodo: t.a, min: tempoTratta(t)};
    let lontano = null;
    for (const x of es.nodi){
      if (x.id === nodo.id || x.id === t.a.id) continue;
      const p = percorso(es, nodo.id, x.id);
      if (!p || p.length < 2 || p[0].sentiero.id !== s.id) continue;
      const min = p.reduce((a, q) => a + tempoTratta(q), 0);
      if (!lontano || min > lontano.min) lontano = {nodo: x, min};
    }
    return {s, t, mete: lontano ? [primo, lontano] : [primo]};
  });
}

export function cartelloSvg(nodo, ff){
  const H = 64, W = 290;
  let s = `<svg viewBox="0 0 320 ${ff.length * (H + 10) + 70}" class="cartello-svg" role="img" aria-label="Il cartello del bivio ${nodo.nome}">`;
  s += `<rect x="150" y="10" width="14" height="${ff.length * (H + 10) + 60}" fill="#8d8d8d"/>`;
  s += `<rect x="40" y="10" width="234" height="30" rx="4" fill="#fff" stroke="#26241f"/><text x="157" y="31" font-size="15" font-weight="700" text-anchor="middle" font-family="system-ui,sans-serif">${nodo.nome} · ${nodo.quota} m</text>`;
  ff.forEach((f, i) => {
    const y = 50 + i * (H + 10), dx = i % 2 === 0; // a destra o a sinistra, alternate
    const x0 = dx ? 20 : 10, punta = dx ? `M${x0} ${y} H${x0 + W - 26} L${x0 + W} ${y + H / 2} L${x0 + W - 26} ${y + H} H${x0} Z` : `M${x0 + 26} ${y} H${x0 + W} V${y + H} H${x0 + 26} L${x0} ${y + H / 2} Z`;
    const banda = dx ? `M${x0 + W - 60} ${y} H${x0 + W - 26} L${x0 + W} ${y + H / 2} L${x0 + W - 26} ${y + H} H${x0 + W - 60} Z` : `M${x0 + 26} ${y} H${x0 + 60} V${y + H} H${x0 + 26} L${x0} ${y + H / 2} Z`;
    s += `<path d="${punta}" fill="#fff" stroke="#26241f" stroke-width="1.5"/><path d="${banda}" fill="#d32f2f"/>`;
    const bx = dx ? x0 + W - 52 : x0 + 34;
    s += `<rect x="${bx}" y="${y + H / 2 - 10}" width="18" height="20" fill="#fff"/><text x="${bx + 9}" y="${y + H / 2 + 6}" font-size="15" font-weight="700" text-anchor="middle" font-family="system-ui,sans-serif">${f.s.numero}</text>`;
    const tx = dx ? x0 + 10 : x0 + 70;
    f.mete.forEach((m, k) => {
      s += `<text x="${tx}" y="${y + 24 + k * 24}" font-size="14" font-family="system-ui,sans-serif"><tspan font-weight="700">${m.nodo.nome}</tspan> <tspan>${orette(m.min)}</tspan></text>`;
    });
  });
  return s + `</svg>`;
}

const dir8 = gradi => DIREZIONI[Math.round(((gradi % 360) + 360) % 360 / 45) % 8];
const azimut = (a, b) => ((Math.atan2(b.x - a.x, b.y - a.y) * 180 / Math.PI) + 360) % 360;
const conCarta = (q, es, nodo) => {
  const d = q.disegna;
  q.disegna = (corpo, rispondi) => {
    d(corpo, rispondi);
    const box = document.createElement("div");
    corpo.prepend(box);
    vistaCarta(box, es, {inquadra: [{x: nodo.x - 400, y: nodo.y - 400}, {x: nodo.x + 400, y: nodo.y + 400}], segni: segnoTesto(es, nodo, "📍", {size: 90, dy: -30})});
  };
  return q;
};

function domande(r){
  const q = [];
  for (let giro = 0; giro < 30 && q.length < 6; giro++){
    const es = creaEscursione(String(r()));
    const bivi = es.nodi.filter(n => daQui(es, n.id).length >= 3);
    if (!bivi.length) continue;
    const nodo = r.scegli(bivi), ff = frecce(es, nodo), fig = cartelloSvg(nodo, ff), numeri = ff.map(f => f.s.numero);
    // 1. quale sentiero prendo?
    const f1 = r.scegli(ff), meta = r.scegli(f1.mete);
    q.push(conCarta(domandaScelta(r, {testo: `Sei al bivio 📍 <b>${nodo.nome}</b> e vuoi andare a <b>${meta.nodo.nome}</b>. Quale sentiero prendi?`, figura: fig,
      opzioni: numeri.map(n => ({t: `Il ${n}`, ok: n === f1.s.numero})), spiega: `Sul cartello ${meta.nodo.nome} è sulla freccia del <b>${f1.s.numero}</b>.`}), es, nodo));
    // 2. a che ora arrivo?
    const f2 = r.scegli(ff), m2 = f2.mete.at(-1), part = 8 * 60 + 15 * r.intero(12), arr = part + Math.max(5, Math.round(m2.min / 5) * 5);
    const ore = [arr, arr + 15, arr - 15, arr + 30].map(orario);
    q.push(conCarta(domandaScelta(r, {testo: `Partite dal bivio 📍 alle <b>${orario(part)}</b>. Secondo il cartello, a che ora arrivate a <b>${m2.nodo.nome}</b>?`, figura: fig,
      opzioni: ore.map((o, i) => ({t: o, ok: i === 0})), spiega: `Il cartello dice ${orette(m2.min)}: ${orario(part)} + ${orette(m2.min)} = <b>${orario(arr)}</b>, senza contare le soste.`}), es, nodo));
    // 3. verso dove parte, sulla carta? (oppure: quanto ci mette un gruppo più lento)
    if (q.length % 3 === 2 && r() < 0.6){
      const f3 = r.scegli(ff), d = dir8(azimut(nodo, puntoA(f3.t.punti, 250)));
      const altre = r.mescola(DIREZIONI.filter(x => x !== d)).slice(0, 3);
      q.push(conCarta(domandaScelta(r, {testo: `Sulla carta (nord in alto), verso quale direzione parte dal bivio 📍 il <b>sentiero ${f3.s.numero}</b>?`, figura: fig,
        opzioni: [d, ...altre].map((x, i) => ({t: x.nome, ok: i === 0})), spiega: `Il ${f3.s.numero} parte verso <b>${d.nome}</b>. Il cartello dice dove porta, la carta dice da che parte: controllali insieme prima di partire.`}), es, nodo));
    } else {
      const f3 = r.scegli(ff), m3 = f3.mete[0], t = Math.max(5, Math.round(m3.min / 5) * 5), lento = Math.round(t * 1.5 / 5) * 5;
      q.push(conCarta(domandaScelta(r, {testo: `Il cartello dice <b>${orette(m3.min)}</b> per ${m3.nodo.nome}. Il vostro gruppo è lento: ci mette la <b>metà in più</b> del tempo scritto. Quanto ci mettete?`, figura: fig,
        opzioni: [...new Map([lento, t, lento + 15, lento + 30, t + 5].map((x, i) => [orette(x), {t: orette(x), ok: i === 0}])).values()].slice(0, 4), spiega: `I tempi dei cartelli sono per un escursionista medio, senza soste. Metà in più di ${orette(t)}: <b>${orette(lento)}</b>.`}), es, nodo));
    }
  }
  return q.slice(0, 6);
}

export function avvia(el, api){
  eseguiQuiz(el, api, {domande: domande(casuale()), minimo: 4});
}
