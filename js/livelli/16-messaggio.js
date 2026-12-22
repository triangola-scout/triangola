// Sezione 16 · Missione «Tre punti a 6 cifre» (in coppia)
// I due telefoni hanno la stessa carta con il reticolo chilometrico (dal codice partita). Il navigatore vede tre
// stelle numerate: legge le coordinate a 6 cifre di ognuna e le detta. L'esploratore ha la carta senza stelle: tocca i
// tre punti, in ordine. Ogni punto è giusto se cade nel quadratino di 100 m delle coordinate (con un po' di margine).
// Il telefono dell'esploratore sa com'è andata e mostra il codice risultato. Stelle: 3 giusti → 3, 2 → 2, 1 → 1.

import { generatore } from '../motore/caso.js';
import { foglioUtm, utmSvg, seiCifre, daSvgUtm, puntoSvg } from '../motore/coordinate.js';

export function prepara(codice, prefisso = '16.m1', n = 3) {
  const r = generatore(`${prefisso}-${codice}`), fg = foglioUtm(r);
  const stelle = [];
  while (stelle.length < n) {
    const p = { e: fg.e0 * 1000 + 300 + r.intero(34) * 100 + 30 + r.intero(40), n: fg.n0 * 1000 + 300 + r.intero(34) * 100 + 30 + r.intero(40) };
    if (stelle.every((q) => Math.hypot(q.e - p.e, q.n - p.n) > 800)) stelle.push(p);
  }
  return { fg, stelle };
}

export function missioneUtm(el, api, { prefisso = '16.m1', n = 3, prova = null, titolo = 'Tre punti a 6 cifre' } = {}) {
  const { fg, stelle } = prepara(api.codice, prefisso, n);
  if (api.ruolo === 'nav') {
    el.innerHTML = `<div class="missione">
        <div class="quiz-testa"><span>${titolo}</span><span>Codice ${api.codice}</span></div>
        <p class="domanda">Sulla tua carta ci sono ${n} stelle numerate. Leggi le <b>coordinate a 6 cifre</b> di ognuna (prima la Est, poi la Nord) e dettale all'esploratore, una alla volta: lui le cerca sulla sua carta, che non ha le stelle.</p>
        <div class="coord-box">${utmSvg(fg, { punti: stelle.map((p, i) => ({ ...p, testo: `⭐${i + 1}`, colore: '#c9581f' })) })}</div>
        <div id="risultato"></div>
      </div>`;
    return api.chiediRisultato(el.querySelector('#risultato'), `Quando l'esploratore ha segnato tutti i punti, sul suo telefono compare un <b>codice risultato</b> di 4 cifre. Fattelo dire e scrivilo qui.`);
  }
  let k = 0;
  const fatti = [];
  el.innerHTML = `<div class="missione">
      <div class="quiz-testa"><span>${titolo}</span><span>Codice ${api.codice}</span></div>
      <p class="domanda">Il navigatore ti detta le coordinate a 6 cifre di ${n} punti. Per ognuno, <b>tocca sulla carta</b> dove sta: prima trova la riga della Est (i numeri in alto) e i decimi verso destra, poi quella della Nord (a sinistra) e i decimi verso l'alto.</p>
      <p class="centro m-cosa" aria-live="polite"></p>
      <div class="coord-box"></div>
      <div class="m-esito" aria-live="polite"></div>
    </div>`;
  const box = el.querySelector('.coord-box');
  const disegna = () => {
    box.innerHTML = utmSvg(fg, { punti: fatti.map((t, i) => ({ ...t, testo: `${i + 1}`, colore: '#1f6fb3' })) });
    el.querySelector('.m-cosa').innerHTML = k < n ? `Punto <b>${k + 1}</b> di ${n}: tocca dove ti dice il navigatore.` : '';
  };
  box.onclick = (e) => {
    if (k >= n) return;
    fatti.push(daSvgUtm(fg, puntoSvg(box.querySelector('svg'), e)));
    k++; disegna();
    if (k < n) return;
    box.onclick = null;
    const giusti = stelle.map((p, i) => { const q = { e: Math.floor(p.e / 100) * 100 + 50, n: Math.floor(p.n / 100) * 100 + 50 }, t = fatti[i]; return Math.abs(t.e - q.e) <= 110 && Math.abs(t.n - q.n) <= 110; });
    const quanti = giusti.filter(Boolean).length;
    box.innerHTML = utmSvg(fg, { punti: [...stelle.map((p, i) => ({ ...p, testo: `⭐${i + 1}`, colore: '#2e7d32' })), ...fatti.map((t, i) => ({ ...t, testo: `${i + 1}`, colore: giusti[i] ? '#1f6fb3' : '#c62828' }))] });
    const elenco = stelle.map((p, i) => `${i + 1}: <b>${seiCifre(p.e, p.n)}</b> ${giusti[i] ? '✅' : `❌ (tu: ${seiCifre(fatti[i].e, fatti[i].n)})`}`).join('<br>');
    const superato = prova ? quanti >= prova.giusti : quanti >= 2;
    el.querySelector('.m-esito').innerHTML = `<div class="msg ${superato ? 'bene' : 'avviso'}">${elenco}</div><p class="centro"><button class="btn primario grande-btn" id="fine">Vedi il risultato</button></p>`;
    el.querySelector('#fine').onclick = () => api.fine({ stelle: superato ? Math.min(3, quanti - (n - 3)) : 0, superato, messaggio: `${quanti} punti giusti su ${n}.${!superato ? ` Ne servono almeno ${prova ? prova.giusti : 2}.` : ''}` });
  };
  disegna();
}

export const avvia = (el, api) => missioneUtm(el, api);
