// Sezione 23 · Allenamento «Segui con il pollice» (da soli)
// Il pollice sulla carta: lo tieni dove sei e lo sposti man mano che cammini, così sai sempre dove sei. Il percorso
// è in giallo; a ogni passo leggi cosa succede («cammini 20 minuti sul 4», «arrivi a quota 1250», «superi la
// fonte») e tocchi la carta dove metti il pollice, stimando a occhio (niente righello né curvimetro). Nei passi a
// tempo si dice se si sale o si scende e c'è il riquadro con la regola dei tempi. Va bene se sei a meno di 200 m dal
// punto vero.

import {casuale} from "../motore/caso.js";
import {eseguiQuiz} from "../motore/quiz.js";
import {vistaCarta, puntoA, distanza, segnoTesto, segnoCerchio, minuti, suGiu, EQUI} from "../motore/escursione.js";
import {quota} from "../motore/rilievo.js";
import {percorsoLungo} from "./23-tappe.js";

const TOLL = 200;
// Qui il punto si stima a occhio: niente righello né curvimetro, come quando cammini con la carta in mano.
const A_OCCHIO = `👍 Qui si stima <b>a occhio</b>: non c'è il righello né il curvimetro, come quando cammini con la carta in mano e sposti il pollice. Aiutati con la barra della scala, in basso a sinistra. Va bene se sei a meno di ${TOLL} m dal punto giusto.`;
// Per i passi a tempo: la regola dei tempi del gioco (la stessa della teoria e di «Calcola i tempi»), da usare al contrario.
const REGOLA = `<div class="ricorda">⏱️ <b>Regola dei tempi</b>: 15 minuti per ogni km, più 15 minuti ogni 100 m di salita, più 5 minuti ogni 100 m di discesa.<br>Al contrario: in piano, in 15 minuti fai circa 1 km; in salita molto meno, in discesa poco meno.</div>`;
const cento = m => Math.max(100, Math.round(m / 100) * 100);

// le tappe del racconto: punti lungo il percorso, con una frase che dice come ci arrivi
function racconto(r, es, tratte){
  const passi = [];
  tratte.forEach((t, k) => {
    const L = t.lunghezza;
    // un punto a metà strada (o due se la tratta è lunga), descritto a tempo, a distanza o con la quota
    const frazioni = L > 1600 ? [0.35, 0.72] : [0.5];
    let fatto = 0;
    for (const f of frazioni){
      const m = L * f, p = puntoA(t.punti, m);
      const sg = suGiu(es.ril, tagliaTra(t.punti, fatto, m)), tmin = Math.max(2, Math.round(minuti(m - fatto, sg.su, sg.giu)));
      const z = Math.round(quota(es.ril, p) / 10) * 10;
      let modo = r.scegli(["tempo", "metri", "quota"]);
      const da = fatto === 0 ? `da ${t.da.nome}` : "dall'ultimo punto";
      // per i minuti serve sapere se si sale o si scende: la regola dei tempi cambia
      const come = sg.su < EQUI && sg.giu < EQUI ? "quasi in piano" : sg.su >= 2 * sg.giu ? "in salita" : sg.giu >= 2 * sg.su ? "in discesa" : "un po' su e un po' giù";
      let frase = modo === "tempo" ? `Cammini circa <b>${tmin} minuti</b> sul sentiero ${t.sentiero.numero} ${da}, <b>${come}</b>${tmin <= 10 ? "" : ", a passo normale"}.`
        : modo === "metri" ? `Fai circa <b>${cento(m - fatto)} m</b> sul sentiero ${t.sentiero.numero} ${da}.`
        : `Sul sentiero ${t.sentiero.numero}, ${sg.su >= sg.giu ? "salendo" : "scendendo"}, arrivi a <b>quota ${z} m</b> circa.`;
      // la quota dice dove sei solo se il pezzo va sempre in su (o sempre in giù) e cambia abbastanza
      if (modo === "quota" && (Math.min(sg.su, sg.giu) > 5 || Math.abs(z - quota(es.ril, puntoA(t.punti, fatto))) < 2 * EQUI)){
        frase = `Fai circa <b>${cento(m - fatto)} m</b> sul sentiero ${t.sentiero.numero} ${da}.`;
        modo = "metri";
      }
      passi.push({p, frase, modo});
      fatto = m;
    }
    passi.push({p: t.a, modo: "bivio", frase: k < tratte.length - 1 ? `Arrivi a un bivio: sei a <b>${t.a.nome}</b>.` : `Arrivi alla meta, <b>${t.a.nome}</b>.`});
  });
  return passi;
}
function tagliaTra(punti, a, b){
  const out = [puntoA(punti, a)];
  let fatti = 0;
  for (let i = 1; i < punti.length; i++){
    fatti += distanza(punti[i - 1], punti[i]);
    if (fatti > a && fatti < b) out.push(punti[i]);
  }
  out.push(puntoA(punti, b));
  return out;
}

export function avvia(el, api){
  const r = casuale();
  const {es, tratte} = percorsoLungo(r);
  const passi = racconto(r, es, tratte).slice(0, 8);
  const tutti = tratte.flatMap(t => t.punti), partenza = tratte[0].da, meta = tratte.at(-1).a;
  const pollici = []; // dove hai messo il pollice, passo dopo passo
  const segniBase = () => segnoTesto(es, partenza, "🏁", {size: 80, dy: -40}) + segnoTesto(es, meta, "🚩", {size: 80, dy: -40});
  const domande = passi.map((ps, i) => ({
    testo: `${i === 0 ? `Parti da 🏁 <b>${partenza.nome}</b>. ` : ""}${ps.frase} <b>Dove metti il pollice?</b> Stimalo a occhio e tocca la carta.`,
    disegna(corpo, rispondi){
      corpo.innerHTML = `${ps.modo === "tempo" ? REGOLA : ""}<div class="esc-qui"></div><p class="hint centro">${A_OCCHIO}</p>`;
      const prima = pollici.length ? pollici.at(-1) : partenza;
      let fatto = false;
      const vista = vistaCarta(corpo.querySelector(".esc-qui"), es, {evidenzia: [{punti: tutti}], segni: segniBase() + segnoTesto(es, prima, "👍", {size: 90, dy: 30}), inquadra: tutti, onTocco: p => {
        if (fatto) return;
        fatto = true;
        const d = distanza(p, ps.p), ok = d <= TOLL;
        pollici.push(ps.p);
        vista.disegna({evidenzia: [{punti: tutti}], segni: segniBase() + segnoCerchio(es, ps.p, {r: TOLL, colore: "#2e7d32", largo: 10}) + segnoTesto(es, p, "👍", {size: 90, dy: 30})});
        rispondi(ok, ok ? `Sì: il pollice è a ${Math.round(d / 10) * 10} m dal punto giusto (nel cerchio verde).` : `Il punto giusto è nel cerchio verde: sei a ${Math.round(d / 10) * 10} m. Al prossimo passo il pollice ripartirà da lì.`);
      }});
    },
  }));
  eseguiQuiz(el, api, {domande, minimo: Math.ceil(domande.length * 0.7)});
}
