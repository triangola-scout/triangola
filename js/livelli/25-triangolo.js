// Lezione 25.9 · Missione «Il triangolo d'errore» (in coppia)
// L'esploratore è vicino a un traliccio della linea elettrica ⚡: l'ago è deviato di 12°–18° e tutti i suoi azimut sono
// sbagliati. Il navigatore traccia le rette dai punti alti: invece di incontrarsi in un punto fanno un triangolo
// grande (il «triangolo d'errore»). Capisce che qualcosa non va e chiede all'esploratore se ha metallo vicino.
// L'esploratore si allontana dal traliccio (80 m, il telefono gli dice verso dove) e rileva di nuovo: ora le rette si
// incontrano. Il navigatore segna dove si trova adesso l'esploratore; il suo telefono misura l'errore e dà il codice:
// entro 40 m ★★★, 80 m ★★, 130 m ★. Carta vera, con il reticolato UTM e l'angolo rete–magnetico.

import { generatore } from '../motore/caso.js';
import { creaCampo, campoSvg, dist, urtoIn, visibili, LATO } from '../motore/campo.js';
import { cartaNavigatore } from '../motore/missione.js';
import { scenaConBussola } from '../motore/bussola.js';
import { nomeAngolo } from '../motore/nord.js';
import { utmPer } from './campo-missione.js';

const PUNTI_CARD = ['nord', 'nord-est', 'est', 'sud-est', 'sud', 'sud-ovest', 'ovest', 'nord-ovest'];
const verso = (g) => PUNTI_CARD[Math.round((((g % 360) + 360) % 360) / 45) % 8];

export function scena(codice, prefisso = '25.9.m1') {
  const r = generatore(`${prefisso}-${codice}`);
  for (let t = 0; t < 300; t++) {
    const campo = creaCampo(r, { ruotata: 'convergenza', densita: 0.1, minimo: 4 });
    const p0 = { x: 250 + r.intero(500), y: 250 + r.intero(500) };
    const a = r.intero(360), dT = 12 + r.intero(6);
    const tr = { x: p0.x + Math.sin((a * Math.PI) / 180) * dT, y: p0.y + Math.cos((a * Math.PI) / 180) * dT };
    const via = (a + 180) % 360, p1 = { x: p0.x + Math.sin((via * Math.PI) / 180) * 80, y: p0.y + Math.cos((via * Math.PI) / 180) * 80 };
    const libero = (p) => p.x > 60 && p.y > 60 && p.x < LATO - 60 && p.y < LATO - 60 && !urtoIn(campo, p, 6);
    if (![p0, p1, tr].every(libero)) continue;
    if (campo.punti.some((q) => dist(q, p0) < 150 || dist(q, p1) < 150)) continue;
    campo.punti.push({ id: 'tr', icona: '⚡', nome: 'il traliccio', alto: false, ...tr });
    const s = r() < 0.5 ? -1 : 1, dev = s * (12 + r.intero(7));
    return { campo, p0, p1, dev, via, inizio: r.intero(36) * 10 };
  }
  throw new Error('scena non trovata');
}

export function avvia(el, api) {
  const { campo, p0, p1, dev, via, inizio } = scena(api.codice);
  const G = campo.X + campo.D, utm = utmPer('25.9.m1', api.codice);
  if (api.ruolo === 'esp') {
    let pos = p0, mosso = false, sc = null;
    el.innerHTML = `<div class="missione">
        <div class="quiz-testa"><span>Il triangolo d'errore</span><span>Codice ${api.codice}</span></div>
        <p class="domanda">Il navigatore non sa dove sei. Rileva gli <b>azimut dei punti alti</b> (rosso nella casa, leggi l'indice) e dettali. Se il navigatore ti dice che le rette non tornano, guardati intorno: c'è qualcosa di metallo vicino?</p>
        <div class="tri-scena"></div>
        <p class="centro"><button class="btn" id="via">🚶 Allontanati dal traliccio</button></p>
        <p class="centro tri-nota" aria-live="polite"></p>
        <div id="risultato"></div>
      </div>`;
    const disegna = () => {
      const dir = sc ? sc.pano.direzione() : inizio, g = sc ? sc.bussola.ghiera() : 0;
      if (sc) sc.pano.distruggi();
      sc = scenaConBussola(el.querySelector('.tri-scena'), generatore(`21.9.m1-${api.codice}-vista`), { oggetti: visibili(campo, pos, { conBandiera: false }), gradi: true, inizio: dir, ghiera: g, declinazione: campo.D + (mosso ? 0 : dev), seme: `${api.codice}-t` });
    };
    el.querySelector('#via').onclick = () => {
      if (mosso) return;
      mosso = true; pos = p1;
      el.querySelector('#via').disabled = true;
      el.querySelector('.tri-nota').innerHTML = `Ti sei allontanato di <b>80 m</b> dal traliccio, verso <b>${verso(via)}</b>. Ora rileva di nuovo gli azimut e dettali al navigatore.`;
      disegna();
    };
    disegna();
    return api.chiediRisultato(el.querySelector('#risultato'), 'Quando il navigatore ha segnato dove sei, sul suo telefono compare un <b>codice risultato</b> di 4 cifre. Fattelo dire e scrivilo qui.');
  }
  el.innerHTML = `<div class="missione">
      <div class="quiz-testa"><span>Il triangolo d'errore</span><span>Codice ${api.codice}</span></div>
      <p class="domanda">Fatti dettare gli azimut di <b>tre punti alti</b>, correggili (angolo rete–magnetico <b>${nomeAngolo(G)}</b>: dalla bussola alla carta ${G > 0 ? 'si aggiunge' : G < 0 ? 'si toglie' : 'niente'}), fai il reciproco e traccia le tre rette. Se non si incontrano in un punto ma fanno un <b>triangolo grande</b>, qualcosa disturba le misure: chiedi all'esploratore che cosa ha vicino, fallo spostare e rifai. Poi segna 🧒 dove si trova <b>adesso</b> e premi il tasto.</p>
      <div class="nav-carta"></div>
      <p class="centro"><button class="btn primario grande-btn" id="ecco">🧒 L'esploratore è qui</button></p>
      <div id="esito" aria-live="polite"></div>
    </div>`;
  const carta = cartaNavigatore(el.querySelector('.nav-carta'), campo, { partenza: false, bandiera: false, rette: true, utm });
  el.querySelector('#ecco').onclick = () => {
    const m = carta.marcatore();
    if (!m) { el.querySelector('#esito').innerHTML = `<div class="msg avviso">Prima segna con «🧒 Segna l'esploratore» (o con «Segna qui» dal goniometro) dove pensi che sia.</div>`; return; }
    const e = dist(m, p1), stelle = e <= 40 ? 3 : e <= 80 ? 2 : e <= 130 ? 1 : 0;
    el.querySelector('.nav-carta').innerHTML = `<div class="campo-box">${campoSvg(campo, { partenza: false, bandiera: false, utm, rette: carta.rette(), segni: [{ ...m, testo: '🧒', grande: true }, { ...p1, testo: '⭐', grande: true }, { ...p0, testo: '✖️' }] })}</div>`;
    el.querySelector('#ecco').remove();
    el.querySelector('#esito').innerHTML = `<div class="msg ${stelle ? 'bene' : 'avviso'}">L'esploratore era nella ⭐ (all'inizio era nella ✖️, vicino al traliccio, dove l'ago sbagliava di ${Math.abs(dev)}°). Il tuo segno è a <b>${Math.round(e)} m</b>.${stelle ? '' : ' Le rette tracciate con le misure disturbate portano lontano: con un triangolo grande, prima si cerca la causa.'}</div><p class="centro"><button class="btn primario grande-btn" id="fine">Vedi il risultato</button></p>`;
    el.querySelector('#fine').onclick = () => api.fine({ stelle, superato: stelle > 0, messaggio: `Posizione trovata a ${Math.round(e)} m.${stelle ? '' : ' Serve stare entro 130 m.'}` });
  };
}
