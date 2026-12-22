// Sezione 17 · Allenamento «L'azimut del sentiero» (da soli)
// Al bivio: sulla carta si misura l'angolo del PRIMO tratto dritto del sentiero che porta alla meta,
// poi lo si corregge: azimut per la bussola = angolo sulla rete − G, con G = X + D l'angolo rete–magnetico.
// Cinque bivi, dal più facile: G = 0; G scritto (due volte); lo schemino, convergenza e declinazione (due volte).

import {casuale} from "../motore/caso.js";
import {norm} from "../motore/direzioni.js";
import {tastierino} from "../motore/tasti.js";
import {eseguiQuiz} from "../motore/quiz.js";
import {creaBivio, bivioSvg, puntoCarta, angoloGriglia, tre} from "../motore/sentieri.js";
import {notaNord, legendaNord, spiegaG, nomeAngolo, notaFreccia} from "../motore/nord.js";

const MODI = [0, 1, 1, 2, 2];

function domanda(r, modo, i, base = false){
  const b = creaBivio(r, {modo, base}), s = b.sentieri[b.meta], G = b.X + b.D;
  const giusta = norm(s.az - b.D);
  const passi = !G ? [] : base ? [`togli X = ${tre(G)}° (la freccia del nord è ruotata)`] : [`${modo === 2 ? `${spiegaG(b.X, b.D)}; ` : ""}${G > 0 ? `togli ${G}°` : `aggiungi ${-G}°`} (angolo rete–magnetico ${nomeAngolo(G)})`];
  const dove = base ? "sulla griglia" : "sulla rete";
  return {
    testo: `Sei al bivio e devi andare a <b>${s.meta.icona} ${s.meta.nome}</b>. Tocca la carta lungo il primo tratto del sentiero per misurarne l'angolo ${dove}, poi scrivi l'<b>azimut da mettere sulla bussola</b>.`,
    disegna(corpo, rispondi){
      let gon = null;
      corpo.innerHTML = `<div class="bivio-box"></div>${base ? legendaNord({vero: false, magnetico: false, righe: "base"}) : legendaNord({vero: !!modo, magnetico: !!modo})}${base ? notaFreccia(b.X, "bussola") : notaNord(modo, b.X, b.D, {promemoria: i === 1})}<div class="tastiera-box"></div>`;
      const box = corpo.querySelector(".bivio-box");
      const disegna = () => { box.innerHTML = bivioSvg(b, {goniometro: gon}); };
      box.onclick = e => { const svg = box.querySelector("svg"); if (!svg) return; const p = puntoCarta(svg, e); if (Math.hypot(p.x, p.y) > 8) { gon = p; disegna(); } };
      disegna();
      tastierino(corpo.querySelector(".tastiera-box"), {cifre: 3, tre: true, unita: "°", onInvio: n => {
        const d = Math.abs(((n - giusta) % 360 + 540) % 360 - 180);
        box.onclick = null;
        box.innerHTML = bivioSvg(b, {evidenzia: s.id});
        rispondi(d <= 4, `Il primo tratto verso ${s.meta.nome} è a <b>${tre(s.az + b.X)}°</b> ${dove}${passi.length ? `; poi ${passi.join(" e ")}` : ""}: sulla bussola metti <b>${tre(giusta)}°</b>.${d > 4 && Math.abs(((n - (s.az + b.X)) % 360 + 540) % 360 - 180) <= 4 && G ? (base ? " Hai dimenticato di togliere X?" : " Hai dimenticato l'angolo rete–magnetico?") : ""}`);
      }});
    },
  };
}

// base: true = la sezione 15 (le basi): due bivi con il nord in alto, tre con la freccia del nord ruotata di X
export function avvia(el, api, {base = false} = {}){
  const r = casuale();
  eseguiQuiz(el, api, {domande: (base ? [0, 0, 1, 1, 1] : MODI).map((m, i) => domanda(r, m, i, base)), minimo: 3});
}
