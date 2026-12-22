// Sezione 17 · Allenamento «Dalla carta al terreno» (da soli): il contrario di «Che cima è quella?».
//   1. Come navigatore: sulla carta (nord in alto, NON orientata: l'ago non serve) ci sono il punto dove sei 📌 e la
//      meta, una lettera. Appoggi la bussola sul perno 📌 e la giri finché la freccia di direzione (e la riga a matita)
//      passa sulla meta; poi giri la ghiera finché le linee della capsula sono parallele alle righe blu, con la N in alto:
//      all'indice c'è l'azimut della carta (la bussola come goniometro).
//   2. Con l'angolo rete–magnetico, correggi l'indice: dalla carta alla bussola, est si toglie, ovest si aggiunge.
//   3. Come esploratore, sul posto: la stessa bussola (con la ghiera com'era). Ti giri finché il rosso è nella casa e
//      tocchi la bandierina 🚩 che hai davanti: sul posto ogni luogo della carta ha una bandierina, tutte uguali.
// Domande 1–2 senza correzione, 3 con l'angolo rete–magnetico scritto, 4–5 con lo schemino. Si supera con 4 su 5.
// Se si sbaglia, la risposta dice dove: bussola non sulla meta, linee storte o N in basso, correzione, scelta sul posto.

import { casuale } from '../motore/caso.js';
import { scenaConBussola, scarto, lenteSvg, lenteConScritta, rigaLuce, segnaDritta, collegaLuce } from '../motore/bussola.js';
import { eseguiQuiz } from '../motore/quiz.js';
import { prepara, scena, nordDomanda, nordBase } from './17-perno.js';
import { notaNord, nomeAngolo, legendaNord } from '../motore/nord.js';
import { nomeCorr, perBase, notaFreccia } from '../motore/nord.js';

const norm = (g) => ((Math.round(g) % 360) + 360) % 360;
const tre = (g) => String(norm(g)).padStart(3, '0');
const rel = (g) => ((((g + 540) % 360) + 360) % 360) - 180;
const da = (n) => n.replace(/^il /, 'dal ').replace(/^la /, 'dalla ').replace(/^l'/, "dall'");
const maiuscola = (s) => s.charAt(0).toUpperCase() + s.slice(1);

function domanda(r, i, base = false) {
  const st = prepara(r), m = st.meta;
  // 1–2 niente da correggere, 3 l'angolo rete–magnetico scritto, 4–5 lo schemino (D qui è l'angolo rete–magnetico)
  const modo = base || i < 2 ? 0 : i === 2 ? 1 : 2, { C, Dd, G } = nordDomanda(r, modo);
  // nelle basi (sezione 15): dalla 3ª domanda la cartina ha la freccia del nord ruotata di X, che fa la parte di D
  const nb = base ? nordBase(r, st, i) : null, D = base ? nb.D : G, mag = base ? nb.mag : norm(m.az - D);
  const nomeD = nomeCorr(base, D), segno = D > 0 ? '−' : '+';
  // sul posto: una bandierina per ogni luogo segnato sulla carta, più lontana = più piccola
  const oggetti = st.mete.map((x, k) => ({ id: k, icona: '🚩', nome: `la bandierina ${x.lettera}`, gradi: x.az, distanza: Math.hypot(x.x - st.perno.x, x.y - st.perno.y) / 20 }));
  return {
    testo: perBase(base, `${i === 0 ? '<b>1.</b> Sulla carta: appoggia la bussola sul 📌 e girala sul perno finché la freccia di direzione passa sulla meta; poi gira la ghiera finché le linee della capsula sono parallele alle righe blu del reticolo, con la <b>N in alto</b> (la carta non è orientata: l\'ago non serve). All\'indice c\'è l\'azimut. <b>2.</b> Premi «🏞️ Vai sul posto»: girati finché il rosso è nella casa e tocca la bandierina 🚩 che hai davanti. ' : ''}`
      + `${maiuscola(da(st.perno.nome))} 📌 vuoi andare a <b>${m.lettera}</b>: sul posto, quale bandierina è?`
      + (modo === 1 ? ` Angolo rete–magnetico <b>${nomeD}</b>: dalla carta alla bussola, est si <b>toglie</b>, ovest si <b>aggiunge</b>.` : modo === 2 ? ' Sotto la carta c\'è lo schemino del margine: trova tu l\'angolo rete–magnetico.' : '') + (base && nb.X ? ` La cartina è disegnata con la freccia del nord ruotata, <b>X = ${String(nb.X).padStart(3, '0')}°</b>.` : '')),
    disegna(corpo, rispondi0) {
      const rispondi = (ok, t) => rispondi0(ok, perBase(base, t));
      // fase 1: il navigatore, sulla carta
      corpo.innerHTML = `${base ? notaFreccia(nb.X, 'bussola') : modo ? notaNord(modo, C, Dd) : ''}<div class="orienta-box perno-box"></div>${legendaNord({ vero: false, magnetico: !base, righe: base ? 'base' : 'rete' })}
        <div class="lungo-sotto">${lenteConScritta()}
        <div class="orienta-comandi">
          <div><b>Ghiera</b> ${[-10, -1, 1, 10].map((p) => `<button class="btn piccolo" data-g="${p}" aria-label="Ghiera ${p > 0 ? 'più' : 'meno'} ${Math.abs(p)} gradi">${p < 0 ? `⟲ ${-p}°` : `${p}° ⟳`}</button>`).join('')}</div>
          <div><b>Bussola sul perno</b> ${[-45, -10, -1, 1, 10, 45].map((p) => `<button class="btn piccolo" data-b="${p}" aria-label="Bussola ${p > 0 ? 'più' : 'meno'} ${Math.abs(p)} gradi">${p < 0 ? `⟲ ${-p}°` : `${p}° ⟳`}</button>`).join('')}</div>
          <div><button class="btn piccolo primario" id="appoggia">📌 Appoggia la bussola</button></div>
        </div></div>
        <div class="lente-box" aria-hidden="true"></div>
        ${rigaLuce()}
        <p class="centro"><button class="btn primario" id="sulPosto">🏞️ Vai sul posto</button></p>
        <p class="hint centro avviso-terreno" aria-live="polite"></p>`;
      const box = corpo.querySelector('.perno-box'), appoggia = corpo.querySelector('#appoggia');
      const disegna = () => {
        const sc = scena(st);
        box.innerHTML = sc.svg;
        corpo.querySelector('.lente-lungo').innerHTML = sc.lente;
        segnaDritta(corpo, sc.dritta);
        corpo.querySelector('.lente-box').innerHTML = lenteSvg(st.g);
        appoggia.textContent = st.su ? '↩︎ Togli la bussola' : '📌 Appoggia la bussola';
        appoggia.classList.toggle('primario', !st.su);
        corpo.querySelectorAll('[data-b]').forEach((x) => (x.disabled = !st.su));
      };
      corpo.querySelectorAll('[data-g]').forEach((b) => (b.onclick = () => { st.g = norm(st.g + Number(b.dataset.g)); disegna(); }));
      corpo.querySelectorAll('[data-b]').forEach((b) => (b.onclick = () => { st.B = norm(st.B + Number(b.dataset.b)); disegna(); }));
      appoggia.onclick = () => { st.su = !st.su; disegna(); };
      collegaLuce(corpo, disegna);
      disegna();
      if (window.__TRIANGOLA_TEST) window.__TRIANGOLA_TEST.terreno = { st, D, mag, fase: 1 };
      corpo.querySelector('#sulPosto').onclick = () => {
        if (!st.su) { corpo.querySelector('.avviso-terreno').textContent = 'Prima appoggia la bussola sulla carta e misura l\'azimut.'; return; }
        const B = st.B, gCarta = st.g; // come era la bussola sulla carta
        // fase 2: l'esploratore, sul posto
        corpo.innerHTML = `<p class="msg">Sul posto, con la stessa bussola: la ghiera è come l'hai lasciata.${modo ? ` Angolo rete–magnetico <b>${nomeD}</b>: se non l'hai già fatto, correggi l'indice.` : ''} Girati finché il rosso è nella casa, poi <b>tocca la bandierina</b> che hai davanti.</p><div class="terreno-scena"></div>`;
        let finito = false;
        const sc = scenaConBussola(corpo.querySelector('.terreno-scena'), r, {
          oggetti, gradi: true, declinazione: D, ghiera: gCarta, inizio: norm(m.az + 90 + r.intero(180)),
          onTocca: (o) => {
            if (finito) return;
            finito = true;
            const scelta = st.mete[o.id], g = sc.bussola.ghiera(), giusta = scelta === m;
            let spiega;
            if (scarto(B, m.az) > 4) spiega = `Sulla carta la freccia di direzione non passava sulla meta ${m.lettera}: la bussola, girata sul perno, va messa con la riga a matita proprio sopra la meta (${tre(m.az)}°).`;
            else if (scarto(gCarta, B) > 150) spiega = `Sulla carta la N della ghiera era in basso: così all'indice c'era l'azimut contrario. La N della ghiera va verso il nord della carta, in alto: ${tre(m.az)}°.`;
            else if (scarto(gCarta, B) > 3 && scarto(g, mag) > 3) spiega = `Sulla carta le linee della capsula non erano parallele alle righe blu: all'indice c'era ${tre(gCarta)}°, l'azimut della carta era ${tre(m.az)}°.`;
            else if (D && scarto(g, mag) > 3 && scarto(g, m.az) <= 3) spiega = `All'indice è rimasto l'azimut della carta, ${tre(m.az)}°: sul posto, con l'angolo rete–magnetico di ${nomeD}, dalla carta alla bussola si ${D > 0 ? 'toglie' : 'aggiunge'}: ${tre(m.az)}° ${segno} ${Math.abs(D)}° = <b>${tre(mag)}°</b>.`;
            else if (D && scarto(g, mag) > 3 && scarto(g, m.az + D) <= 3) spiega = `Hai corretto al contrario: dalla carta alla bussola, est si toglie e ovest si aggiunge. Era ${tre(m.az)}° ${segno} ${Math.abs(D)}° = <b>${tre(mag)}°</b>.`;
            else if (scarto(g, mag) > 3) spiega = `All'indice c'era ${tre(g)}°, doveva esserci ${tre(mag)}°${D ? ` (${tre(m.az)}° ${segno} ${Math.abs(D)}°)` : ''}.`;
            else if (!giusta) spiega = `La bussola era a posto, ma la bandierina ${m.lettera} era un'altra: girati finché il rosso è proprio nella casa, e la bandierina giusta è quella davanti, sulla freccia di direzione.`;
            else spiega = `Giusto: ${tre(m.az)}° sulla carta${D ? `, ${tre(mag)}° sulla bussola` : ''}: con il rosso nella casa, davanti avevi la bandierina ${m.lettera}.`;
            sc.pano.evidenzia(o.id, giusta ? 'giusto' : 'sbagliato');
            if (!giusta) sc.pano.evidenzia(st.mete.indexOf(m), 'giusto');
            corpo.querySelectorAll('.cb-bussola button, .cb-pano button').forEach((b) => (b.disabled = true));
            rispondi(giusta && scarto(g, mag) <= 3, spiega);
          },
        });
        if (window.__TRIANGOLA_TEST) Object.assign(window.__TRIANGOLA_TEST.terreno, { fase: 2, bussola: sc.bussola, pano: sc.pano, B, gCarta });
      };
    },
  };
}

// base: true = la sezione 15 (le basi): due domande con il nord in alto, tre con la freccia del nord ruotata di X
export function avvia(el, api, { base = false } = {}) {
  const r = casuale();
  eseguiQuiz(el, api, { domande: Array.from({ length: 5 }, (_, i) => domanda(r, i, base)), minimo: 4 });
}
