// Lezione 25.1 · Allenamento «La bussola con la vite» (da soli)
// Alcune bussole hanno la vite della declinazione: gira la casa rispetto alle linee meridiane. Regolata una volta
// sulla declinazione del posto, «rosso nella casa» porta la N della ghiera sul nord vero: l'azimut all'indice è già
// quello della carta, e la declinazione NON va più corretta a mano (altrimenti si sbaglia del doppio).
// Domande:
//   1. Regola la vite sulla declinazione del posto (tasti da 1°, scala viola in fondo alla capsula).
//   2. Con la vite regolata, prendi l'azimut di una cosa nel panorama e scrivi l'azimut da tracciare sulla carta.
//   3. La trappola: vite regolata, all'indice c'è un numero: che azimut tracci sulla carta?
//   4. Cambi zona: cosa fai con la vite?
//   5. Come la 2, con la declinazione dalla parte opposta.
// Si supera con 4 su 5.
import { casuale } from '../motore/caso.js';
import { eseguiQuiz, domandaScelta } from '../motore/quiz.js';
import { bussolaSvg, scenaConBussola, scarto } from '../motore/bussola.js';

const norm = (g) => ((Math.round(g) % 360) + 360) % 360;
const tre = (g) => String(norm(g)).padStart(3, '0');
// «il faro» → «del faro», «la cima» → «della cima»
const di = (n) => n.replace(/^il /, 'del ').replace(/^la /, 'della ');
const nomeD = (d) => (d === 0 ? '0°' : `${Math.abs(d)}° ${d > 0 ? 'est' : 'ovest'}`);
const LUOGHI = [['il campanile', '⛪'], ['la cima', '⛰️'], ['il traliccio', '🗼'], ['il rifugio', '🛖'], ['la torre', '🏰'], ['il faro', '🗼']];

// 1. regolare la vite
function regola(r) {
  const D = (r() < 0.5 ? -1 : 1) * (2 + r.intero(9));
  let v = (r() < 0.5 ? -1 : 1) * r.intero(12);
  if (v === D) v = -D;
  return {
    testo: `Sei in un posto dove la declinazione è di <b>${nomeD(D)}</b>. <b>Regola la vite</b> della bussola: la coda della casa deve indicare ${Math.abs(D)}° sulla scala viola, dalla parte ${D > 0 ? 'della <b>E</b>' : 'della <b>O</b>'}.`,
    disegna(corpo, rispondi) {
      corpo.innerHTML = `<div class="vite-bussola"></div>
        <p class="centro">Vite <button class="btn piccolo" data-v="-1" aria-label="Vite: un grado verso ovest">⟲ 1° (O)</button> <button class="btn piccolo" data-v="1" aria-label="Vite: un grado verso est">(E) 1° ⟳</button></p>
        <p class="centro vite-lettura" aria-live="polite"></p>
        <p class="centro"><button class="btn primario" id="fatto">Fatto</button></p>`;
      const box = corpo.querySelector('.vite-bussola');
      const disegna = () => {
        box.innerHTML = bussolaSvg({ ago: 70, ghiera: 0, gradi: true, vite: v }).replace(/viewBox="[^"]*"/, 'viewBox="-52 -27 104 104"');
        corpo.querySelector('.vite-lettura').textContent = `La vite segna ${nomeD(v)}.`;
      };
      corpo.querySelectorAll('[data-v]').forEach((b) => (b.onclick = () => { v = Math.max(-30, Math.min(30, v + Number(b.dataset.v))); disegna(); }));
      disegna();
      if (window.__TRIANGOLA_TEST) window.__TRIANGOLA_TEST.vite = { D, imposta: (x) => { v = x; disegna(); } };
      corpo.querySelector('#fatto').onclick = () => {
        corpo.querySelectorAll('button').forEach((b) => (b.disabled = true));
        rispondi(v === D, v === D
          ? `Giusto: la vite è a ${nomeD(D)}. Da qui in poi, in questa zona, rosso nella casa e leggi: niente più conti.`
          : `La vite segnava ${nomeD(v)}, ma la declinazione è ${nomeD(D)}${v === -D ? ': dalla parte sbagliata. Est verso la E, ovest verso la O' : ''}.`);
      };
    },
  };
}

// 2 e 5. prendere l'azimut con la vite regolata e scrivere quello della carta
function rileva(r, segno) {
  const D = segno * (3 + r.intero(9));
  const [nome, icona] = r.scegli(LUOGHI), vero = 5 + r.intero(70) * 5 + r.intero(5);
  const altri = r.mescola(LUOGHI.filter((x) => x[0] !== nome)).slice(0, 2);
  const oggetti = [
    { id: 0, icona, nome, gradi: vero, distanza: 30 },
    ...altri.map(([n, i], k) => ({ id: k + 1, icona: i, nome: n, gradi: norm(vero + (k ? -1 : 1) * (60 + r.intero(80))), distanza: 40 })),
  ];
  return {
    testo: `La vite della tua bussola è regolata sulla declinazione di qui, <b>${nomeD(D)}</b>. Prendi l'azimut ${di(nome)} ${icona} (quello con il ❓): girati, rosso nella casa, leggi all'indice. Poi scrivi l'<b>azimut da tracciare sulla carta</b>.`,
    disegna(corpo, rispondi) {
      corpo.innerHTML = `<div class="vite-scena"></div>
        <p class="centro">Azimut sulla carta: <input type="text" inputmode="numeric" maxlength="3" size="4" class="vite-az" aria-label="Azimut sulla carta" placeholder="000">° <button class="btn primario" id="fatto">OK</button></p>`;
      const sc = scenaConBussola(corpo.querySelector('.vite-scena'), r, { oggetti, gradi: true, declinazione: D, vite: D, ghiera: 5 * r.intero(72), inizio: norm(vero + 100 + r.intero(160)) });
      sc.pano.evidenzia(0, 'domanda');
      if (window.__TRIANGOLA_TEST) window.__TRIANGOLA_TEST.vite = { D, vero, bussola: sc.bussola, pano: sc.pano };
      corpo.querySelector('#fatto').onclick = () => {
        const n = Number(corpo.querySelector('.vite-az').value);
        if (!corpo.querySelector('.vite-az').value.trim() || Number.isNaN(n)) return;
        const g = sc.bussola.ghiera(), casa = sc.bussola.rossoInCasa(4), letto = scarto(g, vero) <= 3;
        let spiega;
        if (!casa || !letto) spiega = `L'azimut ${di(nome)} non era preso bene: con la vite regolata, puntandolo e con il rosso nella casa, all'indice c'era <b>${tre(vero)}°</b>.`;
        else if (scarto(n, vero) <= 3) spiega = `Giusto: con la vite regolata l'azimut all'indice è già quello della carta, <b>${tre(vero)}°</b>. Nessun conto.`;
        else if (scarto(n, vero + D) <= 3 || scarto(n, vero - D) <= 3) spiega = `Hai corretto la declinazione anche a mano: la vite l'aveva già fatto! Così sbagli di ${Math.abs(D)}°. Con la vite regolata, sulla carta va proprio il numero all'indice: <b>${tre(g)}°</b>.`;
        else spiega = `All'indice c'era ${tre(g)}°: con la vite regolata è già l'azimut della carta.`;
        corpo.querySelectorAll('button, input').forEach((b) => (b.disabled = true));
        sc.pano.distruggi?.();
        rispondi(casa && letto && scarto(n, vero) <= 3, spiega);
      };
    },
  };
}

// 3. la trappola: con la vite regolata non si corregge di nuovo
function trappola(r) {
  const D = (r() < 0.5 ? -1 : 1) * (4 + r.intero(8)), g = 20 + r.intero(300);
  return domandaScelta(r, {
    testo: `La vite della tua bussola è regolata su <b>${nomeD(D)}</b>, la declinazione di qui. Hai preso l'azimut di un campanile con il rosso nella casa: all'indice c'è <b>${tre(g)}°</b>. Che azimut tracci sulla carta?`,
    opzioni: [{ t: `${tre(g)}°`, ok: true }, { t: `${tre(g + D)}°`, ok: false }, { t: `${tre(g - D)}°`, ok: false }, { t: `${tre(g + 180)}°`, ok: false }],
    spiega: `La vite ha già messo la N della ghiera sul nord vero: il numero all'indice va sulla carta così com'è, <b>${tre(g)}°</b>. ${D > 0 ? 'Aggiungere' : 'Togliere'} ancora ${Math.abs(D)}° vorrebbe dire correggere due volte.`,
  });
}

// 4. cambiare zona
function zona(r) {
  const v = (r() < 0.5 ? -1 : 1) * (2 + r.intero(6)), D = -v + (r() < 0.5 ? 1 : -1);
  return domandaScelta(r, {
    testo: `La vite è regolata su <b>${nomeD(v)}</b>. Vai in campo in una zona lontana, dove la declinazione è <b>${nomeD(D)}</b>. Che cosa fai?`,
    opzioni: [
      { t: `Regolo la vite su ${nomeD(D)} e poi uso la bussola senza conti`, ok: true },
      { t: 'Lascio la vite com\'è: la declinazione è uguale dappertutto', ok: false },
      { t: `Lascio la vite su ${nomeD(v)} e correggo a mano ${nomeD(D)} sulla ghiera`, ok: false },
      { t: 'Tolgo la vite: in quella zona non serve', ok: false },
    ],
    spiega: `La declinazione cambia da un posto all'altro (e negli anni): quando cambi zona, o la carta è di tanti anni prima, si <b>regola di nuovo la vite</b> sulla declinazione di quel posto (${nomeD(D)}). Con la vite giusta, niente conti.`,
  });
}

export function avvia(el, api) {
  const r = casuale(), segno = r() < 0.5 ? -1 : 1;
  eseguiQuiz(el, api, { domande: [regola(r), rileva(r, segno), trappola(r), zona(r), rileva(r, -segno)], minimo: 4 });
}
