// Sezione 26 · Allenamento «Misura il sentiero vero» (da soli)
// Come «Misura il sentiero» della sezione 23, ma su una carta vera: un sentiero vero, segnato in giallo, da A a B.
// Si tocca il sentiero punto per punto (il curvimetro segna i centimetri della carta stampata) e si scrivono i
// metri. I punti si trascinano e se ne aggiungono in mezzo trascinando la linea, come nella sezione 23
// (motore/apezzi.js); il primo punto (A) resta fermo. Va bene il 10%. Funziona con le carte che hanno i «sentieri» (si disegnano nella pagina #/calibra/<id>,
// pulsante «🥾 Traccia un sentiero»); finché non ce n'è una, dice che la carta è in attesa.
import { casuale } from '../motore/caso.js';
import { eseguiQuiz } from '../motore/quiz.js';
import { tastierino } from '../motore/tasti.js';
import { vistaCarta, distanzaM, centimetri } from '../motore/cartareale.js';
import { cartaPronta, num } from './26-comune.js';
import { aPezzi } from '../motore/apezzi.js';
import { comeSiUsa } from './23-misura.js';

const adatta = (c) => c.scala && c.metriPerPixel && (c.sentieri || []).some((s) => s.punti.length >= 3);
const cm1 = (v) => v.toLocaleString('it-IT', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const pt = (q) => (Array.isArray(q) ? { x: q[0], y: q[1] } : q);
const lungo = (c, pts) => pts.slice(1).reduce((s, p, i) => s + distanzaM(c, pts[i], p), 0);

function domanda(r, c) {
  const s = r.scegli(c.sentieri.filter((x) => x.punti.length >= 3));
  const punti = (r() < 0.5 ? s.punti : [...s.punti].reverse()).map(pt);
  const A = punti[0], B = punti.at(-1), vero = lungo(c, punti), aria = distanzaM(c, A, B);
  return {
    testo: `Quanto è lungo il <b>sentiero ${s.numero || ''}</b>${s.nome ? ` («${s.nome}»)` : ''} da A a B? Toccalo sulla carta <b>punto per punto</b>: il curvimetro segna i centimetri. Poi scrivi i <b>metri</b> (scala 1:${num(c.scala)}).`,
    disegna(corpo, rispondi) {
      corpo.innerHTML = `<div class="carta-box"></div><p class="misura-letta centro">📏 Curvimetro: 0,0 cm</p><p class="hint centro">${comeSiUsa()}</p>
        <p class="centro"><button class="btn piccolo" id="togli">↩️ Togli l'ultimo</button><button class="btn piccolo" id="via">🔁 Ricomincia</button></p><div class="tastiera-box"></div>`;
      let fatti = [A];
      const base = [{ linea: punti, colore: '#ffd34d' }, { ...A, testo: 'A' }, { ...B, testo: 'B' }];
      const lettura = corpo.querySelector('.misura-letta');
      const ridisegna = () => {
        v.disegna([...base, ...(fatti.length > 1 ? [{ linea: fatti }] : []), ...fatti.slice(1).map((q) => ({ ...q, testo: '·' }))]);
        lettura.innerHTML = `📏 Curvimetro: <b>${cm1(centimetri(c, lungo(c, fatti)))} cm</b>`;
      };
      const v = vistaCarta(corpo.querySelector('.carta-box'), c, { segni: base, onTocco: (p) => { if (pz.presa >= 0) return; fatti.push(p); ridisegna(); } });
      const dentro = (p) => ({ x: Math.min(c.larghezza, Math.max(0, p.x)), y: Math.min(c.altezza, Math.max(0, p.y)) });
      const pz = aPezzi({ box: v.box, punto: v.punto, unitaPerPixel: v.unitaPerPixel, punti: () => fatti, fissi: () => 1, dentro, onMuovi: ridisegna, onFine: ridisegna });
      v.lascia = pz.lascia;
      corpo.querySelector('#togli').onclick = () => { if (fatti.length > 1) fatti.pop(); ridisegna(); };
      corpo.querySelector('#via').onclick = () => { fatti = [A]; ridisegna(); };
      tastierino(corpo.querySelector('.tastiera-box'), {
        cifre: 5,
        unita: ' m',
        onInvio: (n) =>
          rispondi(Math.abs(n - vero) <= vero * 0.1,
            `Il sentiero è lungo circa <b>${num(Math.round(vero / 10) * 10)} m</b> (${cm1(centimetri(c, vero))} cm sulla carta); in linea d'aria ${num(Math.round(aria / 10) * 10)} m.`),
      });
    },
  };
}

export async function avvia(el, api) {
  const c = await cartaPronta(el, adatta, { cosa: 'questo allenamento (servono i sentieri disegnati sulla carta)' });
  if (!c) return;
  const r = casuale();
  eseguiQuiz(el, api, { domande: [...Array(3)].map(() => domanda(r, c)), minimo: 2 });
}
