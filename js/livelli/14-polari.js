// Sezione 14 · Allenamento «Le coordinate polari» (da soli)
// Coordinate polari: da un punto noto, un azimut e una distanza («dal campanile 120°, 400 m»). Carta col nord in alto.
// 6 domande, se ne superano con 5:
//   2 × «dove arrivi?»: dal punto noto, azimut e distanza → tocca la lettera giusta (le altre: reciproco, distanza
//       sbagliata, azimut sbagliato);
//   2 × «da lì a qui»: vedi il punto noto a X°, a D m → le tue polari partendo da lui (il reciproco!);
//   2 × «leggi le polari»: misura con il goniometro (tocca la carta) azimut e distanza di P dal punto noto, poi scegli.

import { casuale } from '../motore/caso.js';
import { eseguiQuiz, domandaScelta } from '../motore/quiz.js';

const L = 1600, PX = 300, k = PX / L, M = 30;          // carta di 1,6 km in 300 px
const norm = (g) => ((Math.round(g) % 360) + 360) % 360;
const tre = (g) => String(norm(g)).padStart(3, '0');
const v = (g) => ({ x: Math.sin((g * Math.PI) / 180), y: Math.cos((g * Math.PI) / 180) });
const XY = (p) => ({ x: M + p.x * k, y: M + PX - p.y * k });
const NOTI = [{ icona: '⛪', nome: 'il campanile' }, { icona: '🛖', nome: 'il rifugio' }, { icona: '🗼', nome: 'il ripetitore' }, { icona: '🌉', nome: 'il ponte' }];
const da = (n) => n.replace(/^il /, 'dal ').replace(/^la /, 'dalla ').replace(/^l'/, "dall'");
const dentro = (p) => p.x > 60 && p.y > 60 && p.x < L - 60 && p.y < L - 60;

function cartaSvg(noto, lettere = [], { gon = null, P = null } = {}) {
  let s = `<svg viewBox="0 0 ${PX + 2 * M} ${PX + 2 * M + 24}" class="coord-svg" role="img" aria-label="Carta con il nord in alto" font-family="system-ui, sans-serif">`;
  s += `<rect x="${M}" y="${M}" width="${PX}" height="${PX}" fill="#f6f1e3" stroke="#26241f" stroke-width="1.5"/>`;
  for (let i = 1; i < 4; i++) s += `<line x1="${M + (i * PX) / 4}" y1="${M}" x2="${M + (i * PX) / 4}" y2="${M + PX}" stroke="#1f78c8" stroke-opacity=".35"/><line x1="${M}" y1="${M + (i * PX) / 4}" x2="${M + PX}" y2="${M + (i * PX) / 4}" stroke="#1f78c8" stroke-opacity=".35"/>`;
  s += `<g transform="translate(${M + PX - 16} ${M + 26})"><line y1="10" y2="-10" stroke="#c62828" stroke-width="3"/><polygon points="0,-17 6,-7 -6,-7" fill="#c62828"/><text y="-20" font-size="11" font-weight="700" text-anchor="middle" fill="#c62828">N</text></g>`;
  const n = XY(noto);
  s += `<text x="${n.x}" y="${n.y + 9}" font-size="24" text-anchor="middle">${noto.icona}</text>`;
  for (const q of lettere) { const p = XY(q); s += `<circle cx="${p.x}" cy="${p.y}" r="10" fill="${q.giusta ? '#2e7d32' : '#fff'}" stroke="#c62828" stroke-width="1.6"/><text x="${p.x}" y="${p.y + 5}" font-size="13" font-weight="700" text-anchor="middle" fill="${q.giusta ? '#fff' : '#c62828'}">${q.lettera}</text>`; }
  if (P) { const p = XY(P); s += `<circle cx="${p.x}" cy="${p.y}" r="6" fill="#c62828" stroke="#fff" stroke-width="2"/><text x="${p.x + 9}" y="${p.y - 8}" font-size="15" font-weight="700" fill="#c62828">P</text>`; }
  if (gon) {
    const b = XY(gon), az = norm((Math.atan2(gon.x - noto.x, gon.y - noto.y) * 180) / Math.PI), d = Math.hypot(gon.x - noto.x, gon.y - noto.y);
    s += `<circle cx="${n.x}" cy="${n.y}" r="46" fill="#fff" fill-opacity=".45" stroke="#26241f" stroke-width=".8"/><line x1="${n.x}" y1="${n.y}" x2="${n.x}" y2="${n.y - 46}" stroke="#26241f" stroke-dasharray="3 3"/>`;
    s += `<line x1="${n.x}" y1="${n.y}" x2="${b.x}" y2="${b.y}" stroke="#c9581f" stroke-width="2.5"/><circle cx="${b.x}" cy="${b.y}" r="4" fill="#c9581f"/>`;
    s += `<text x="${M + PX}" y="${M + PX + 40}" font-size="13" font-weight="700" text-anchor="end" fill="#c9581f">📐 ${tre(az)}° · ${Math.round(d / 10) * 10} m</text>`;
  }
  s += `<g transform="translate(${M} ${M + PX + 14})"><rect width="${500 * k}" height="5" fill="#26241f"/><text y="20" font-size="10">0</text><text x="${500 * k}" y="20" font-size="10" text-anchor="middle">500 m</text></g>`;
  return s + `</svg>`;
}

function posto(r) {
  const noto = { ...r.scegli(NOTI), x: 650 + r.intero(300), y: 650 + r.intero(300) };
  return noto;
}

function doveArrivi(r) {
  for (;;) {
    const noto = posto(r), az = 5 * r.intero(72), d = 300 + 50 * r.intero(6);
    const at = (g, dd) => ({ x: noto.x + v(g).x * dd, y: noto.y + v(g).y * dd });
    const candidati = [at(az, d), at(az + 180, d), at(az, d * 1.8), at(az + (r() < 0.5 ? 70 : -70), d)];
    if (!candidati.every(dentro)) continue;
    const lettere = r.mescola(['A', 'B', 'C', 'D']);
    const qs = candidati.map((p, i) => ({ ...p, lettera: lettere[i] }));
    return domandaScelta(r, {
      testo: `${da(noto.nome).replace(/^./, (c) => c.toUpperCase())} ${noto.icona}: <b>${tre(az)}°, ${d} m</b>. Dove arrivi? (nord in alto; la barra in basso è lunga 500 m)`,
      figura: cartaSvg(noto, qs),
      opzioni: ['A', 'B', 'C', 'D'].map((t) => ({ t, ok: t === qs[0].lettera })),
      spiega: `Dal punto noto si va <b>all'azimut ${tre(az)}°</b> per <b>${d} m</b>: è la <b>${qs[0].lettera}</b>. La ${qs[1].lettera} è dalla parte opposta (il reciproco), la ${qs[2].lettera} è troppo lontana, la ${qs[3].lettera} è in un'altra direzione.`,
    });
  }
}

function daLiAQui(r) {
  const noto = r.scegli(NOTI), az = 5 * r.intero(72), d = 200 + 100 * r.intero(8), rec = norm(az + 180);
  return domandaScelta(r, {
    testo: `Da dove sei vedi ${noto.nome} ${noto.icona} a <b>${tre(az)}°</b>, a <b>${d} m</b>. Che coordinate polari hai tu, partendo ${da(noto.nome)}?`,
    opzioni: [{ t: `${tre(rec)}°, ${d} m`, ok: true }, { t: `${tre(az)}°, ${d} m` }, { t: `${tre(rec)}°, ${d * 2} m` }, { t: `${tre(norm(az + 90))}°, ${d} m` }],
    spiega: `Tu guardi ${noto.nome} a ${tre(az)}°; ${noto.nome} vede te dalla parte opposta, al <b>reciproco</b>: ${tre(az)} ${az < 180 ? '+' : '−'} 180 = <b>${tre(rec)}°</b>. La distanza è la stessa: <b>${tre(rec)}°, ${d} m</b>.`,
  });
}

function leggi(r) {
  let noto, P, az, d;
  do { noto = posto(r); az = r.intero(360); d = 250 + r.intero(450); P = { x: noto.x + v(az).x * d, y: noto.y + v(az).y * d }; } while (!dentro(P));
  const dd = Math.round(d / 50) * 50, a5 = norm(Math.round(az / 5) * 5);
  const opzioni = [{ t: `${tre(a5)}°, ${dd} m`, ok: true }, { t: `${tre(a5 + 180)}°, ${dd} m` }, { t: `${tre(a5)}°, ${dd + 300} m` }, { t: `${tre(360 - a5)}°, ${dd} m` }]
    .filter((o, i, a) => a.findIndex((x) => x.t === o.t) === i);
  let gon = null;
  return {
    testo: `Misura le coordinate polari di <b>P</b> partendo ${da(noto.nome)} ${noto.icona}: tocca la carta su P (il goniometro è già sul punto noto), poi scegli.`,
    disegna(corpo, rispondi) {
      corpo.innerHTML = `<div class="coord-box"></div><div class="scelte colonna">${r.mescola(opzioni).map((o) => `<button class="btn scelta" data-ok="${o.ok ? 1 : 0}">${o.t}</button>`).join('')}</div>`;
      const box = corpo.querySelector('.coord-box');
      const disegna = () => (box.innerHTML = cartaSvg(noto, [], { gon, P }));
      box.onclick = (e) => {
        const svg = box.querySelector('svg'), pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
        const q = pt.matrixTransform(svg.getScreenCTM().inverse());
        gon = { x: (q.x - M) / k, y: (M + PX - q.y) / k }; disegna();
      };
      disegna();
      corpo.querySelectorAll('.scelta').forEach((b) => (b.onclick = () => {
        corpo.querySelectorAll('.scelta').forEach((x) => { x.disabled = true; if (x.dataset.ok === '1') x.classList.add('giusta'); });
        const ok = b.dataset.ok === '1'; if (!ok) b.classList.add('sbagliata');
        box.onclick = null; gon = P; disegna();
        rispondi(ok, `P è a <b>${tre(az)}°</b>, a circa <b>${Math.round(d / 10) * 10} m</b> ${da(noto.nome)}: le coordinate polari sono <b>${tre(a5)}°, ${dd} m</b> (arrotondate). Si parte sempre <b>dal punto noto</b> verso il punto da dire.`);
      }));
    },
  };
}

export const domandePolari = (r) => [doveArrivi(r), daLiAQui(r), leggi(r)];

export function avvia(el, api) {
  const r = casuale();
  eseguiQuiz(el, api, { domande: [doveArrivi(r), daLiAQui(r), leggi(r), doveArrivi(r), daLiAQui(r), leggi(r)], minimo: 5 });
}
