// Vista dall'alto: una rosa dei venti con il nord in alto e chi gioca al centro.
//   rosaSvg({oggetti, centro, evidenzia, posti, ruota})  → stringa SVG
//   oggetti: [{id, icona, gradi}]   posti: true = mostra gli 8 posti toccabili (data-posto="gradi")
//   ruota: gradi di cui è ruotato il disegno (0 = nord in alto)

import {DIREZIONI, punto} from "./direzioni.js";

export function rosaSvg({oggetti = [], centro = "🧒", evidenzia = null, posti = false, etichette = true, ruota = 0, extra = ""} = {}){
  let s = `<svg viewBox="-120 -120 240 240" class="rosa-svg" role="img" aria-label="Vista dall'alto con il nord in alto">`;
  s += `<circle r="104" fill="#fffdf7" stroke="#26241f" stroke-width="1.2"/>`;
  s += `<g transform="rotate(${ruota})">`;
  for (const d of DIREZIONI){
    const a = punto(d.gradi, 104), b = punto(d.gradi, d.gradi % 90 ? 96 : 92);
    s += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#26241f" stroke-width="${d.gradi % 90 ? 1 : 2}"/>`;
    if (etichette){ const t = punto(d.gradi, 113); s += `<text x="${t.x}" y="${t.y + 4}" font-size="${d.gradi % 90 ? 9 : 12}" font-weight="700" text-anchor="middle" fill="${d.gradi ? "#26241f" : "#c62828"}" transform="rotate(${-ruota} ${t.x} ${t.y})">${d.sigla}</text>`; }
    s += `<line x1="0" y1="0" x2="${punto(d.gradi, 90).x}" y2="${punto(d.gradi, 90).y}" stroke="#e4dcc8" stroke-width="1" stroke-dasharray="2 3"/>`;
    if (posti){ const p = punto(d.gradi, 72); s += `<circle class="posto" data-posto="${d.gradi}" cx="${p.x}" cy="${p.y}" r="17" fill="#f3eee0" stroke="#b9ad90" stroke-width="1.2" stroke-dasharray="3 2"/>`; }
  }
  for (const o of oggetti){
    const p = punto(o.gradi, 72);
    if (evidenzia === o.id) s += `<circle cx="${p.x}" cy="${p.y}" r="21" fill="#ffd36b" stroke="#c9581f" stroke-width="2.5"/>`;
    s += `<text x="${p.x}" y="${p.y + 9}" font-size="26" text-anchor="middle" transform="rotate(${-ruota} ${p.x} ${p.y})" pointer-events="none">${o.icona}</text>`;
  }
  s += extra;
  s += `</g><text x="0" y="10" font-size="28" text-anchor="middle">${centro}</text></svg>`;
  return s;
}
