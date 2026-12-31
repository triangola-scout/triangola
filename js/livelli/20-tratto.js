// Sezione 20 · Allenamento «Quanto è ripido questo tratto?» (da soli)
// Su una carta escursionistica (quella della sezione 23): un pezzo di sentiero da A a B, con A e B proprio su due
// curve di livello. Si legge il dislivello contando le curve, si misura la lunghezza con il righello a pezzi (lo stesso
// strumento che dalla sezione 23 si chiama curvimetro), poi:
// pendenza = dislivello ÷ distanza × 100, e l'angolo con tan⁻¹ (c'è sulla calcolatrice 🧮).
// Va bene la pendenza con il 15% di errore (almeno 4 punti) e l'angolo entro 2° (o giusto rispetto alla tua pendenza).

import {casuale} from "../motore/caso.js";
import {eseguiQuiz} from "../motore/quiz.js";
import {tastierino} from "../motore/tasti.js";
import {creaEscursione, vistaCarta, lunghezza, segnoTesto, segnoLinea, EQUI} from "../motore/escursione.js";
import {quota} from "../motore/rilievo.js";
import {curvimetro, comeSiUsa} from "../livelli/23-misura.js";

const gradi = p => (Math.atan(p / 100) * 180) / Math.PI;
const uno = v => v.toLocaleString("it-IT", {maximumFractionDigits: 1});

// i punti in cui un sentiero passa una curva di livello, con la quota della curva
export function passaggi(es, punti){
  const out = [];
  let liv = Math.floor(quota(es.ril, punti[0]) / EQUI), fatti = 0;
  for (let i = 1; i < punti.length; i++){
    const a = punti[i - 1], b = punti[i], d = Math.hypot(b.x - a.x, b.y - a.y), n = Math.max(1, Math.ceil(d / 4));
    for (let k = 1; k <= n; k++){
      const p = {x: a.x + (b.x - a.x) * k / n, y: a.y + (b.y - a.y) * k / n}, l = Math.floor(quota(es.ril, p) / EQUI);
      if (l !== liv){ out.push({...p, quota: Math.max(l, liv) * EQUI, metri: fatti + d * k / n, i}); liv = l; }
    }
    fatti += d;
  }
  return out;
}

// tutti i tratti buoni di una carta: da una curva a un'altra, sempre in salita (o in discesa), 150–800 m
export function tratti(es){
    const cand = [];
    for (const s of es.sentieri){
      const pp = passaggi(es, s.punti);
      for (let a = 0; a < pp.length; a++) for (let b = a + 2; b < pp.length && b <= a + 8; b++){
        const A = pp[a], B = pp[b], dz = B.quota - A.quota, L = B.metri - A.metri;
        if (Math.abs(dz) < 2 * EQUI || L < 150 || L > 800) continue;
        // il tratto sale (o scende) sempre: le curve in mezzo vanno tutte nello stesso verso
        const mezzo = pp.slice(a, b + 1).map(q => q.quota);
        if (!mezzo.every((q, i) => !i || Math.sign(q - mezzo[i - 1]) === Math.sign(dz))) continue;
        const pts = [A, ...s.punti.slice(A.i, B.i), B];
        cand.push({es, s, A, B, dz, L: lunghezza(pts), pts});
      }
    }
    return cand.filter(c => Math.abs(c.dz) / c.L > 0.08);
}
function scegli(r){
  for (let k = 0; k < 40; k++){
    const buoni = tratti(creaEscursione(String(r())));
    if (buoni.length) return r.scegli(buoni);
  }
  throw new Error("20-tratto");
}

function domanda(r){
  const {es, s, A, B, dz, L, pts} = scegli(r);
  const vero = Math.abs(dz) / L * 100, ang = gradi(vero);
  return {
    testo: `Quanto è ripido il <b>sentiero ${s.numero}</b> da A a B? A e B stanno proprio su due curve di livello: conta le curve per il dislivello, misura il tratto con il 📏 righello, a pezzi lungo il sentiero (1 cm = 250 m) e calcola la <b>pendenza in %</b>. Poi l'<b>angolo in gradi</b> (🧮 calcolatrice: tan⁻¹).`,
    disegna(corpo, rispondi){
      corpo.innerHTML = `<div class="esc-qui"></div><p class="hint centro">${comeSiUsa("righello")}</p><p class="domanda piccola" id="chiedi">Pendenza: quanti <b>%</b>?</p><div class="tastiera-box"></div>`;
      const base = () => ({evidenzia: [{punti: pts, largo: 26}], segni: segnoTesto(es, A, "🅰️", {size: 70, dy: -36}) + segnoTesto(es, B, "🅱️", {size: 70, dy: -36}) + segnoLinea(es, [A], {colore: "#1565c0", largo: 9, punto: true}) + segnoLinea(es, [B], {colore: "#1565c0", largo: 9, punto: true})});
      let curvi = null;
      const vista = vistaCarta(corpo.querySelector(".esc-qui"), es, {...base(), inquadra: pts, onTocco: p => curvi && curvi.aggiungi(p)});
      curvi = curvimetro(vista, es, base, {da: A, nome: "righello"});
      const tb = corpo.querySelector(".tastiera-box");
      tastierino(tb, {cifre: 3, unita: " %", onInvio: p => {
        corpo.querySelector("#chiedi").innerHTML = `Pendenza: <b>${p}%</b>. E l'<b>angolo</b>, in gradi?`;
        tastierino(tb, {cifre: 2, unita: "°", onInvio: g => {
          const pOk = Math.abs(p - vero) <= Math.max(4, vero * 0.15);
          const gOk = Math.abs(g - ang) <= 2 || (pOk && Math.abs(g - gradi(p)) <= 1.5);
          rispondi(pOk && gOk, `Dislivello: da ${A.quota} a ${B.quota} m, cioè <b>${Math.abs(dz)} m</b> (${Math.abs(dz) / EQUI} curve). Lunghezza del tratto: circa <b>${Math.round(L / 10) * 10} m</b>. Pendenza: ${Math.abs(dz)} ÷ ${Math.round(L)} × 100 ≈ <b>${Math.round(vero)}%</b>; angolo: tan⁻¹(${uno(vero / 100)}) ≈ <b>${Math.round(ang)}°</b>.${vero > 30 ? " Sopra il 30%: un tratto davvero ripido, attenzione con il gruppo." : vero > 15 ? " Un tratto impegnativo." : ""}`);
        }});
      }});
    },
  };
}

export function avvia(el, api){
  const r = casuale();
  eseguiQuiz(el, api, {domande: [...Array(4)].map(() => domanda(r)), minimo: 3});
}
