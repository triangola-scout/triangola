// Sezione 1 · Allenamento «Dove sorge il sole?» (da soli, lupetti)
// Solo due cose: il sole sorge a est e tramonta a ovest. Cinque domande: le due «a parole», più tre a caso tra
// il disegno dell'alba o del tramonto e il cerchio dove si tocca il punto giusto.
// (Il sole a mezzogiorno, l'ombra, il bastone e le stelle sono nella sezione 3, per il reparto.)

import {casuale} from "../motore/caso.js";
import {eseguiQuiz, domandaScelta} from "../motore/quiz.js";
import {punto} from "../motore/direzioni.js";

const CARDINALI = [{t: "Nord", g: 0}, {t: "Est", g: 90}, {t: "Sud", g: 180}, {t: "Ovest", g: 270}];
const scelte = giusta => CARDINALI.map(c => ({t: c.t, ok: c.t === giusta}));
const SPIEGA_SORGE = "Il sole <b>sorge a est</b>: la mattina spunta da quella parte.";
const SPIEGA_TRAMONTA = "Il sole <b>tramonta a ovest</b>: la sera va giù da quella parte.";

// il paesaggio con il sole che spunta (alba) o che va giù (tramonto)
function paesaggio(alba){
  const cielo = alba ? ["#ffd9a8", "#fff3dc"] : ["#f3a27a", "#ffe0c2"];
  return `<svg viewBox="0 0 300 140" class="figura-sole" role="img" aria-label="${alba ? "Il sole spunta dietro le colline: è mattina presto" : "Il sole va giù dietro le colline: è sera"}">
    <defs><linearGradient id="cielo-${alba ? "a" : "t"}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${cielo[0]}"/><stop offset="1" stop-color="${cielo[1]}"/></linearGradient></defs>
    <rect width="300" height="140" fill="url(#cielo-${alba ? "a" : "t"})"/>
    <circle cx="150" cy="98" r="26" fill="#ffb300"/>
    <path d="M0 96 Q60 70 120 94 T240 90 T300 92 L300 140 L0 140 Z" fill="#7da35f"/>
    <path d="M0 116 Q80 100 160 116 T300 112 L300 140 L0 140 Z" fill="#6a9150"/>
    <text x="40" y="128" font-size="22">🧒</text>
    <text x="150" y="30" font-size="14" text-anchor="middle" fill="#5b3d1f" font-family="system-ui,sans-serif">${alba ? "È mattina presto" : "È sera"}</text>
  </svg>`;
}

function aParole(r, sorge){
  return domandaScelta(r, {
    testo: sorge ? "Il sole <b>sorge</b>, cioè spunta la mattina. Da che parte?" : "Il sole <b>tramonta</b>, cioè va giù la sera. Da che parte?",
    opzioni: scelte(sorge ? "Est" : "Ovest"),
    spiega: sorge ? SPIEGA_SORGE : SPIEGA_TRAMONTA,
  });
}

function figura(r, alba){
  return domandaScelta(r, {
    testo: alba ? "Il sole sta spuntando proprio davanti a te. Verso quale punto cardinale guardi?" : "Il sole sta andando giù proprio davanti a te. Verso quale punto cardinale guardi?",
    figura: paesaggio(alba),
    opzioni: scelte(alba ? "Est" : "Ovest"),
    spiega: alba ? SPIEGA_SORGE : SPIEGA_TRAMONTA,
  });
}

// un cerchio visto dall'alto, con il nord in alto: si tocca il punto dove sorge (o tramonta) il sole
function tocca(sorge){
  const giusta = sorge ? 90 : 270;
  return {
    testo: sorge ? "Il nord è in alto. <b>Tocca il punto</b> dove sorge il sole." : "Il nord è in alto. <b>Tocca il punto</b> dove tramonta il sole.",
    disegna(corpo, rispondi){
      const svg = (scelta) => {
        let s = `<svg viewBox="-120 -120 240 240" class="nord-svg" role="img" aria-label="Un prato visto dall'alto, con il nord in alto">`;
        s += `<circle r="112" fill="#a8c98a"/><circle r="112" fill="none" stroke="#7d9e62" stroke-width="2"/>`;
        s += `<text x="0" y="11" font-size="30" text-anchor="middle">🧒</text>`;
        const n = punto(0, 88);
        s += `<text x="${n.x}" y="${n.y + 9}" font-size="26" font-weight="700" text-anchor="middle" fill="#c62828" font-family="system-ui,sans-serif">N</text>`;
        for (const g of [90, 180, 270]){
          const p = punto(g, 84), fatto = scelta !== undefined;
          const col = !fatto ? "#fffdf7" : g === giusta ? "#7fd18f" : g === scelta ? "#f19a94" : "#fffdf7";
          s += `<g class="freccia${fatto ? "" : " attiva"}" data-g="${g}"><circle cx="${p.x}" cy="${p.y}" r="20" fill="${col}" stroke="#26241f" stroke-width="1.5"/>`;
          if (fatto && g === giusta) s += `<text x="${p.x}" y="${p.y + 8}" font-size="22" text-anchor="middle">${sorge ? "🌅" : "🌇"}</text>`;
          else s += `<text x="${p.x}" y="${p.y + 7}" font-size="20" text-anchor="middle" fill="#8a826f">?</text>`;
          s += `</g>`;
        }
        return s + `</svg>`;
      };
      corpo.innerHTML = svg();
      corpo.querySelectorAll(".freccia").forEach(g => g.onclick = () => {
        const scelta = Number(g.dataset.g), ok = scelta === giusta;
        corpo.innerHTML = svg(scelta);
        rispondi(ok, `${sorge ? SPIEGA_SORGE : SPIEGA_TRAMONTA} Con il nord in alto, l'est è a <b>destra</b> e l'ovest a <b>sinistra</b>.`);
      });
    },
  };
}

export function domandeSole(r){
  const sorgeFigura = r() < 0.5, sorgeTocca = r() < 0.5;
  const altre = r.mescola([figura(r, sorgeFigura), tocca(sorgeTocca), r() < 0.5 ? figura(r, !sorgeFigura) : tocca(!sorgeTocca)]);
  return [aParole(r, true), aParole(r, false), ...altre];
}

export function avvia(el, api){
  eseguiQuiz(el, api, {domande: domandeSole(casuale()), minimo: 4});
}
