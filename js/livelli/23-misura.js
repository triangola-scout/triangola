// Sezione 23 · Allenamento «Misura il sentiero» (da soli)
// Il curvimetro (o il filo): si tocca il sentiero punto per punto da 🅰️ a 🅱️, e lo strumento segna i centimetri
// sulla carta. I punti si trascinano per correggerli, come con il righello a pezzi della sezione 21. Poi si scrive la lunghezza vera in metri (1:25.000: 1 cm = 250 m). Più i punti sono fitti nelle
// curve, più la misura è giusta. Va bene un errore fino al 10%. Ogni domanda su una carta nuova.
// Esporta anche curvimetro(), usato da «Pianifica l'uscita».

import {casuale} from "../motore/caso.js";
import {eseguiQuiz} from "../motore/quiz.js";
import {tastierino} from "../motore/tasti.js";
import {creaEscursione, vistaCarta, tratta, lunghezza, distanza, segnoLinea, segnoTesto, SCALA} from "../motore/escursione.js";

const cmDi = m => m / (SCALA / 100);
const num = v => v.toLocaleString("it-IT", {minimumFractionDigits: 1, maximumFractionDigits: 1});

// Il curvimetro su una vista: è lo stesso «righello a pezzi» della sezione 21 (motore/righello.js), con un nome
// suo. Si misura a pezzi lungo il sentiero:
//   - toccare la carta aggiunge un punto in fondo;
//   - trascinare un punto già messo lo sposta (si corregge un pezzo già fatto);
//   - trascinare la linea a metà di un pezzo ci aggiunge un punto in mezzo (per seguire meglio una curva);
//   - trascinare la carta fuori dalla linea la sposta, come sempre; due dita ingrandiscono;
//   - «togli l'ultimo» e «ricomincia».
// Il primo punto, se c'è (da: 🅰️), resta fermo. La lettura è in cm sulla carta, sopra la carta (anche a schermo
// intero). base(): la carta senza la linea (evidenzia, segni…). nome: "curvimetro" (dalla sezione 23) o "righello"
// (sezione 20, prima che il curvimetro abbia un nome).
export function curvimetro(vista, es, base, {da = null, onCambia = () => {}, nome = "curvimetro"} = {}){
  const etichetta = nome === "righello" ? "Righello" : "Curvimetro";
  const ARANCIO = "#ef6c00";
  const fissi = () => (da ? 1 : 0);         // i punti che non si spostano (🅰️)
  let punti = da ? [da] : [], presa = -1;
  const Y = y => (es.lato - y).toFixed(1);
  // la linea e le prese, in un gruppo suo: mentre si trascina si ridisegna solo lui
  const dentroLinea = () => {
    if (!punti.length) return "";
    const k = vista.pxPerMetro(), r = 9 / k, R = 16 / k;
    return segnoLinea(es, punti, {colore: ARANCIO, largo: Math.max(10, 4 / k)}) +
      punti.map((p, i) => `<circle cx="${p.x.toFixed(1)}" cy="${Y(p.y)}" r="${(i === presa ? R : r).toFixed(1)}" fill="${ARANCIO}" fill-opacity="${i === presa ? .6 : 1}" stroke="#fff" stroke-width="${(2.5 / k).toFixed(1)}" pointer-events="none"/>`).join("");
  };
  const metri = () => (punti.length > 1 ? lunghezza(punti) : 0);
  const leggi = () => { vista.info.innerHTML = `<span>📏 ${etichetta}: <b>${num(cmDi(metri()))} cm</b></span>`; };
  const disegna = () => {
    const b = base();
    vista.disegna({...b, segni: (b.segni || "") + `<g class="curvi">${dentroLinea()}</g>`});
    leggi();
    onCambia(metri());
  };
  const soloLinea = () => {
    const g = vista.box.querySelector("g.curvi");
    if (g) g.innerHTML = dentroLinea(); else disegna();
    leggi();
  };

  // Un dito che cade su un punto (o sulla linea) è del curvimetro: la carta non si sposta e non è un tocco.
  vista.lascia = e => {
    if (!punti.length) return false;
    const p = vista.metri(e), dito = 24 / vista.pxPerMetro();
    let i = -1, best = dito;
    punti.forEach((q, k) => { const d = distanza(q, p); if (k >= fissi() && d < best){ best = d; i = k; } });
    if (i < 0) for (let k = 1; k < punti.length; k++){
      const a = punti[k - 1], b = punti[k], dx = b.x - a.x, dy = b.y - a.y, L2 = dx * dx + dy * dy || 1;
      const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / L2));
      if (t > .1 && t < .9 && Math.hypot(a.x + t * dx - p.x, a.y + t * dy - p.y) < dito * .7){ punti.splice(k, 0, p); i = k; break; }
    }
    if (i < 0) return false;
    presa = i;
    try { vista.box.setPointerCapture(e.pointerId); } catch (err) { /* niente */ }
    soloLinea();
    return true;
  };
  vista.box.addEventListener("pointermove", e => {
    if (presa < 0) return;
    const p = vista.metri(e);
    punti[presa] = {x: Math.min(es.lato, Math.max(0, p.x)), y: Math.min(es.lato, Math.max(0, p.y))};
    soloLinea();
  });
  const lascia = () => { if (presa < 0) return; presa = -1; disegna(); };
  vista.box.addEventListener("pointerup", lascia);
  vista.box.addEventListener("pointercancel", lascia);

  vista.comandi.innerHTML = `<button type="button" class="btn piccolo" data-c="togli">↩️ Togli l'ultimo</button><button type="button" class="btn piccolo" data-c="via">🔁 Ricomincia</button>`;
  vista.comandi.querySelector('[data-c="togli"]').onclick = () => { if (punti.length > fissi()) punti.pop(); disegna(); };
  vista.comandi.querySelector('[data-c="via"]').onclick = () => { punti = da ? [da] : []; disegna(); };
  disegna();
  return {
    aggiungi(p){ if (presa >= 0) return; punti.push(p); disegna(); },
    ricomincia(nuovo){ da = nuovo; punti = da ? [da] : []; disegna(); },
    metri,
    ridisegna: disegna,
  };
}

// come si usa: una riga sotto la carta, uguale in tutti i livelli che usano il curvimetro (o il righello)
export const comeSiUsa = (nome = "curvimetro") => `📏 Tocca il sentiero per mettere i punti del ${nome}. Un punto già messo si <b>trascina</b> per spostarlo; trascinando la linea a metà ne aggiungi uno in mezzo. Fuori dalla linea, trascini la carta; con due dita (o + −) la ingrandisci; ⛶ la mette a schermo intero.`;

function domanda(r){
  const es = creaEscursione(String(r()));
  const lunghi = es.sentieri.filter(s => s.lunghezza >= 800 && s.lunghezza <= 3200);
  const s = r.scegli(lunghi.length ? lunghi : es.sentieri), t = tratta(es, s, r() < 0.5 ? s.a : s.b);
  const A = t.punti[0], B = t.punti.at(-1), vero = Math.round(t.lunghezza / 10) * 10, aria = Math.round(distanza(A, B) / 10) * 10;
  return {
    testo: `Quanto è lungo il <b>sentiero ${s.numero}</b> da 🅰️ (${t.da.nome}) a 🅱️ (${t.a.nome})? Toccalo sulla carta <b>punto per punto</b>, seguendo le curve: il curvimetro segna i centimetri. Poi scrivi i <b>metri</b> (1:25.000 → 1 cm = 250 m).`,
    disegna(corpo, rispondi){
      corpo.innerHTML = `<div class="esc-qui"></div><p class="hint centro">${comeSiUsa()}</p><div class="tastiera-box"></div>`;
      const base = () => ({evidenzia: [{punti: t.punti}], segni: segnoTesto(es, A, "🅰️", {size: 80, dy: -40}) + segnoTesto(es, B, "🅱️", {size: 80, dy: -40})});
      let curvi = null;
      const vista = vistaCarta(corpo.querySelector(".esc-qui"), es, {...base(), inquadra: t.punti, onTocco: p => curvi && curvi.aggiungi(p)});
      curvi = curvimetro(vista, es, base, {da: A});
      tastierino(corpo.querySelector(".tastiera-box"), {cifre: 4, unita: " m", onInvio: n => {
        const err = Math.abs(n - vero) / vero;
        const misurato = curvi.metri();
        rispondi(err <= 0.1, `Il sentiero è lungo circa <b>${vero} m</b> (${num(cmDi(vero))} cm sulla carta); in linea d'aria sono ${aria} m: il sentiero è più lungo del ${Math.round((vero / aria - 1) * 100)}%.${misurato > 0 ? ` Il tuo curvimetro segnava ${num(cmDi(misurato))} cm, cioè ${Math.round(misurato / 10) * 10} m.` : ""} ${err <= 0.1 ? "" : "Va bene fino al 10% di errore: segui bene le curve, con punti fitti dove gira."}`);
      }});
    },
  };
}

export function avvia(el, api){
  const r = casuale();
  eseguiQuiz(el, api, {domande: [...Array(4)].map(() => domanda(r)), minimo: 3});
}
