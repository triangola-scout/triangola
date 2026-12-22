// Sezione 18 · Missione «Sono qui: ti do le polari» (in coppia)
// L'esploratore ha la carta con il punto dove si trova (🔵) e misura con il goniometro le sue coordinate polari da un
// punto noto (azimut e distanza, dal punto noto verso di sé). Le detta. Il navigatore ha la stessa carta senza il
// punto: dal punto noto traccia azimut e distanza e segna 🧒 dove pensa che sia. Il telefono del navigatore misura
// l'errore: entro 40 m ★★★, 80 m ★★, 130 m ★; oltre, non superata. Tutti e due misurano sulla stessa carta, con il
// goniometro: l'angolo sulla griglia, senza correzioni (la bussola non c'entra).

import { generatore } from '../motore/caso.js';
import { creaCampo, campoSvg, dist } from '../motore/campo.js';
import { cartaNavigatore } from '../motore/missione.js';
import { utmPer } from './campo-missione.js';

const da = (n) => n.replace(/^il /, 'dal ').replace(/^la /, 'dalla ').replace(/^l'/, "dall'").replace(/^lo /, 'dallo ');

export function scena(codice, prefisso = '18.m2') {
  const r = generatore(`${prefisso}-${codice}`);
  for (let t = 0; t < 200; t++) {
    const campo = creaCampo(r, { ruotata: false, densita: 0.12, minimo: 6 });
    const noti = campo.punti.filter((p) => { const d = dist(p, campo.partenza); return d > 250 && d < 750; });
    if (noti.length) return { campo, noto: r.scegli(noti) };
  }
  throw new Error('scena non trovata');
}

export function avvia(el, api) {
  const { campo, noto } = scena(api.codice);
  if (api.ruolo === 'esp') {
    el.innerHTML = `<div class="missione">
        <div class="quiz-testa"><span>Sono qui: ti do le polari</span><span>Codice ${api.codice}</span></div>
        <p class="domanda">Sei nel punto blu 🔵. Misura con il <b>📐 goniometro</b> le tue coordinate polari partendo <b>${da(noto.nome)}</b> ${noto.icona}: tocca prima ${noto.nome} (il centro), poi il punto blu. Detta al navigatore l'<b>azimut</b> e la <b>distanza</b>: «${da(noto.nome)}, 230°, 450 metri».</p>
        <p class="hint">Misurate tutti e due sulla stessa carta: l'angolo sulla griglia va bene così, senza correzioni (la bussola qui non serve).</p>
        <div class="nav-carta"></div>
        <div id="risultato"></div>
      </div>`;
    cartaNavigatore(el.querySelector('.nav-carta'), campo, { partenza: true, bandiera: false, esploratore: false, utm: utmPer('18.m2', api.codice) });
    return api.chiediRisultato(el.querySelector('#risultato'), 'Quando il navigatore ha segnato dove sei, sul suo telefono compare un <b>codice risultato</b> di 4 cifre. Fattelo dire e scrivilo qui.');
  }
  el.innerHTML = `<div class="missione">
      <div class="quiz-testa"><span>Sono qui: ti do le polari</span><span>Codice ${api.codice}</span></div>
      <p class="domanda">L'esploratore ti detta le sue coordinate polari partendo <b>${da(noto.nome)}</b> ${noto.icona}. Con il <b>📐 goniometro</b> tocca ${noto.nome}, poi gira finché l'angolo è quello detto e conta la distanza; poi con <b>🧒 Segna l'esploratore</b> metti il segno e premi il tasto qui sotto.</p>
      <p class="hint">Misurate tutti e due sulla stessa carta: si usa l'angolo sulla griglia, senza correzioni. La lettura del goniometro dice anche la distanza.</p>
      <div class="nav-carta"></div>
      <p class="centro"><button class="btn primario grande-btn" id="ecco">🧒 L'esploratore è qui</button></p>
      <div id="esito" aria-live="polite"></div>
    </div>`;
  const utm = utmPer('18.m2', api.codice);
  const carta = cartaNavigatore(el.querySelector('.nav-carta'), campo, { partenza: false, bandiera: false, utm });
  el.querySelector('#ecco').onclick = () => {
    const m = carta.marcatore();
    if (!m) { el.querySelector('#esito').innerHTML = `<div class="msg avviso">Prima segna con «🧒 Segna l'esploratore» dove pensi che sia.</div>`; return; }
    const e = dist(m, campo.partenza), stelle = e <= 40 ? 3 : e <= 80 ? 2 : e <= 130 ? 1 : 0;
    el.querySelector('.nav-carta').innerHTML = `<div class="campo-box">${campoSvg(campo, { partenza: true, bandiera: false, utm, segni: [{ ...m, testo: '🧒', grande: true }] })}</div>`;
    el.querySelector('#ecco').remove();
    el.querySelector('#esito').innerHTML = `<div class="msg ${stelle ? 'bene' : 'avviso'}">L'esploratore era nel punto blu 🔵: il tuo segno è a <b>${Math.round(e)} m</b>.</div><p class="centro"><button class="btn primario grande-btn" id="fine">Vedi il risultato</button></p>`;
    el.querySelector('#fine').onclick = () => api.fine({ stelle, superato: stelle > 0, messaggio: `Posizione trovata a ${Math.round(e)} m.${stelle ? '' : ' Serve stare entro 130 m.'}` });
  };
}
