// Sezione 17 · Allenamento «Che cima è quella?» (da soli)
// Tutta la catena, da soli: dal panorama alla carta.
//   1. Come esploratore: sei nel punto 📌. Nel panorama c'è una cosa lontana con il ❓: ti giri finché è davanti a te
//      e giri la ghiera finché il rosso è nella casa. All'indice c'è il suo azimut MAGNETICO (lente sull'indice).
//      Puoi scriverlo nel taccuino, se vuoi.
//   2. Come navigatore: la stessa bussola (con la ghiera com'era) va sulla carta, come in «Traccia l'azimut sulla
//      carta»: correggi l'indice per l'angolo rete–magnetico (dalla bussola alla carta: est si aggiunge, ovest si toglie),
//      appoggi la bussola sul perno, la giri con la N della ghiera in alto e le linee parallele alle righe blu.
//   3. Tocchi la lettera dove arriva la freccia di direzione: è la cosa che vedevi.
// Domande 1–2 senza correzione, 3 con l'angolo rete–magnetico scritto (e il promemoria), 4–5 con lo schemino del
// margine. Si supera con 4 su 5. Se la lettera è sbagliata, la risposta dice in quale passaggio: rilevamento,
// correzione, bussola sulla carta.

import { casuale } from '../motore/caso.js';
import { scenaConBussola, scarto } from '../motore/bussola.js';
import { eseguiQuiz } from '../motore/quiz.js';
import { prepara, giocaCarta, nordDomanda, nordBase } from './17-perno.js';
import { notaNord, nomeAngolo } from '../motore/nord.js';
import { nomeCorr, perBase, notaFreccia } from '../motore/nord.js';

const ICONE = { chiesa: '⛪', rifugio: '🛖', vetta: '⛰️', edificio: '🏚️', sorgente: '💧', ponte: '🌉' };
const norm = (g) => ((Math.round(g) % 360) + 360) % 360;
const tre = (g) => String(norm(g)).padStart(3, '0');
const da = (n) => n.replace(/^il /, 'dal ').replace(/^la /, 'dalla ').replace(/^l'/, "dall'");
const maiuscola = (s) => s.charAt(0).toUpperCase() + s.slice(1);

function domanda(r, i, base = false) {
  const st = prepara(r), m = st.meta;
  // 1–2 niente da correggere, 3 l'angolo rete–magnetico scritto, 4–5 lo schemino (D qui è l'angolo rete–magnetico)
  const modo = base || i < 2 ? 0 : i === 2 ? 1 : 2, { C, Dd, G } = nordDomanda(r, modo);
  // nelle basi (sezione 15): dalla 3ª domanda la cartina ha la freccia del nord ruotata di X, che fa la parte di D
  const nb = base ? nordBase(r, st, i) : null, D = base ? nb.D : G, mag = base ? nb.mag : norm(m.az - D);
  const nomeD = nomeCorr(base, D);
  const segno = D > 0 ? '+' : '−';
  // nel panorama: le cose segnate sulla carta, al loro azimut vero, più piccole se più lontane
  const oggetti = st.mete.map((x, k) => ({
    id: k, icona: ICONE[x.tipo] || '🏠', nome: x.nome, gradi: x.az,
    distanza: Math.hypot(x.x - st.perno.x, x.y - st.perno.y) / 20,
  }));
  const idMeta = st.mete.indexOf(m);
  return {
    testo: perBase(base, `${i === 0 ? '<b>1.</b> Sei nel punto 📌. Girati verso la cosa con il ❓ e prendine l\'azimut: rosso nella casa, poi leggi nella lente sull\'indice. <b>2.</b> Premi «🗺️ Porta l\'azimut sulla carta»: la bussola resta com\'è, la appoggi sul perno e la giri con la N della ghiera in alto. <b>3.</b> Tocca la lettera dove arriva la freccia: che cos\'è? ' : ''}`
      + `${maiuscola(da(st.perno.nome))} 📌 vedi qualcosa di lontano (❓). Che cos'è?`
      + (modo === 1 ? ` Angolo rete–magnetico <b>${nomeD}</b>: dalla bussola alla carta, est si <b>aggiunge</b>, ovest si <b>toglie</b>.` : modo === 2 ? ' Sulla carta c\'è lo schemino del margine: trova tu l\'angolo rete–magnetico.' : '') + (base && nb.X ? ` La cartina è disegnata con la freccia del nord ruotata, <b>X = ${String(nb.X).padStart(3, '0')}°</b>.` : '')),
    disegna(corpo, rispondi0) {
      const rispondi = (ok, t) => rispondi0(ok, perBase(base, t));
      // fase 1: l'esploratore
      corpo.innerHTML = `<div class="cima-scena"></div>
        <p class="centro taccuino">📒 Taccuino: <input type="text" inputmode="numeric" maxlength="3" size="4" aria-label="L'azimut che hai letto" placeholder="000">°
          <span class="hint">(se vuoi, scrivi l'azimut che leggi)</span></p>
        <p class="centro"><button class="btn primario" id="allaCarta">🗺️ Porta l'azimut sulla carta</button></p>`;
      const sc = scenaConBussola(corpo.querySelector('.cima-scena'), r, {
        oggetti, gradi: true, declinazione: D, ghiera: 5 * r.intero(72), inizio: norm(m.az + 90 + r.intero(180)),
      });
      sc.pano.evidenzia(idMeta, 'domanda');
      if (window.__TRIANGOLA_TEST) window.__TRIANGOLA_TEST.cima = { st, D, mag, fase: 1, bussola: sc.bussola, pano: sc.pano };
      corpo.querySelector('#allaCarta').onclick = () => {
        const letto = corpo.querySelector('.taccuino input').value.trim();
        st.g = sc.bussola.ghiera(); // la stessa bussola, con la ghiera com'era
        sc.pano.distruggi();
        corpo.innerHTML = `<p class="msg">${letto ? `📒 Nel taccuino hai scritto <b>${letto}°</b>. ` : ''}La bussola ha la ghiera come l'hai lasciata.${modo ? ' Correggi l\'indice per l\'angolo rete–magnetico.' : ''}</p><div class="cima-carta"></div>`;
        if (window.__TRIANGOLA_TEST) window.__TRIANGOLA_TEST.cima.fase = 2;
        // quando all'indice non c'è l'azimut vero: dove si è sbagliato?
        const ghieraSbagliata = (g) => {
          if (D && scarto(g, mag) <= 2) return `All'indice è rimasto l'azimut magnetico, ${tre(mag)}°. Dalla bussola alla carta, con l'angolo rete–magnetico di ${nomeD}, si ${D > 0 ? 'aggiunge' : 'toglie'}: ${tre(mag)}° ${segno} ${Math.abs(D)}° = <b>${tre(m.az)}°</b>.`;
          if (D && scarto(g, mag - D) <= 2) return `Hai corretto al contrario: dalla bussola alla carta, est si aggiunge e ovest si toglie. Era ${tre(mag)}° ${segno} ${Math.abs(D)}° = <b>${tre(m.az)}°</b>.`;
          return `Il rilevamento non tornava: l'azimut magnetico di quella cosa era <b>${tre(mag)}°</b>${D ? `, sulla carta ${tre(mag)}° ${segno} ${Math.abs(D)}° = <b>${tre(m.az)}°</b>` : ''}; all'indice c'era ${tre(g)}°. Mettila proprio sulla linea rossa del panorama e il rosso dell'ago nella casa.`;
        };
        giocaCarta(corpo.querySelector('.cima-carta'), st, { D, mag, rispondi, ghieraSbagliata, base, nota: base ? notaFreccia(nb.X, 'carta') : modo ? notaNord(modo, C, Dd, { verso: 'carta' }) : '' });
      };
    },
  };
}

// base: true = la sezione 15 (le basi): due domande con il nord in alto, tre con la freccia del nord ruotata di X
export function avvia(el, api, { base = false } = {}) {
  const r = casuale();
  eseguiQuiz(el, api, { domande: Array.from({ length: 5 }, (_, i) => domanda(r, i, base)), minimo: 4 });
}
