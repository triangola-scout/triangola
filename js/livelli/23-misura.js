// Sezione 23 · Allenamento «Misura il sentiero» (da soli)
// Il curvimetro (o il filo): si tocca il sentiero punto per punto da 🅰️ a 🅱️, e lo strumento segna i centimetri
// sulla carta. Poi si scrive la lunghezza vera in metri (1:25.000: 1 cm = 250 m). Più i punti sono fitti nelle
// curve, più la misura è giusta. Va bene un errore fino al 10%. Ogni domanda su una carta nuova.
// Esporta anche curvimetro(), usato da «Pianifica l'uscita».

import {casuale} from "../motore/caso.js";
import {eseguiQuiz} from "../motore/quiz.js";
import {tastierino} from "../motore/tasti.js";
import {creaEscursione, vistaCarta, tratta, lunghezza, distanza, segnoLinea, segnoTesto, SCALA} from "../motore/escursione.js";

const cmDi = m => m / (SCALA / 100);
const num = v => v.toLocaleString("it-IT", {minimumFractionDigits: 1, maximumFractionDigits: 1});

// Il curvimetro su una vista: i punti toccati, la lettura in cm (sopra la carta, anche a schermo intero) e i
// pulsanti «togli l'ultimo» e «ricomincia». base(): la carta senza la spezzata (evidenzia, segni…).
export function curvimetro(vista, es, base, {da = null, onCambia = () => {}} = {}){
  let punti = da ? [da] : [];
  const disegna = () => {
    const b = base();
    vista.disegna({...b, segni: (b.segni || "") + (punti.length ? segnoLinea(es, punti, {colore: "#ef6c00", largo: 10, punto: true}) : "")});
    const m = punti.length > 1 ? lunghezza(punti) : 0;
    vista.info.innerHTML = `<span>📏 Curvimetro: <b>${num(cmDi(m))} cm</b></span>`;
    onCambia(m);
  };
  vista.comandi.innerHTML = `<button type="button" class="btn piccolo" data-c="togli">↩️ Togli l'ultimo</button><button type="button" class="btn piccolo" data-c="via">🔁 Ricomincia</button>`;
  vista.comandi.querySelector('[data-c="togli"]').onclick = () => { if (punti.length > (da ? 1 : 0)) punti.pop(); disegna(); };
  vista.comandi.querySelector('[data-c="via"]').onclick = () => { punti = da ? [da] : []; disegna(); };
  disegna();
  return {
    aggiungi(p){ punti.push(p); disegna(); },
    ricomincia(nuovo){ da = nuovo; punti = da ? [da] : []; disegna(); },
    metri: () => (punti.length > 1 ? lunghezza(punti) : 0),
    ridisegna: disegna,
  };
}

function domanda(r){
  const es = creaEscursione(String(r()));
  const lunghi = es.sentieri.filter(s => s.lunghezza >= 800 && s.lunghezza <= 3200);
  const s = r.scegli(lunghi.length ? lunghi : es.sentieri), t = tratta(es, s, r() < 0.5 ? s.a : s.b);
  const A = t.punti[0], B = t.punti.at(-1), vero = Math.round(t.lunghezza / 10) * 10, aria = Math.round(distanza(A, B) / 10) * 10;
  return {
    testo: `Quanto è lungo il <b>sentiero ${s.numero}</b> da 🅰️ (${t.da.nome}) a 🅱️ (${t.a.nome})? Toccalo sulla carta <b>punto per punto</b>, seguendo le curve: il curvimetro segna i centimetri. Poi scrivi i <b>metri</b> (1:25.000 → 1 cm = 250 m).`,
    disegna(corpo, rispondi){
      corpo.innerHTML = `<div class="esc-qui"></div><p class="hint centro">Trascina la carta per spostarla, due dita (o + −) per ingrandire, ⛶ per vederla a schermo intero.</p><div class="tastiera-box"></div>`;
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
