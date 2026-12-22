// Sezione 13 · Missione «Carta in mano, voce al compagno» (in coppia)
// La rete di sentieri di «Il pollice sulla carta» (13-rete.js), uguale sui due telefoni (dal codice partita).
//   - Navigatore: ha la carta, con la meta. Non vede dove va l'esploratore: lo segue a voce con il pollice
//     (tocca la carta dove l'esploratore dice di essere). Ai bivi gli dice quale sentiero prendere: «prendi il 258».
//   - Esploratore: non ha la carta. Cammina (il cammino va da solo) e vede solo il sentiero, le cose che incontra
//     e, ai bivi, i segnavia con il numero di ogni sentiero. Dice al navigatore dove si trova («sono al ponte») e,
//     ai bivi, che numeri vede. Tocca il sentiero che il navigatore gli dice.
// Se l'esploratore arriva a una meta sbagliata, torna al bivio (un errore). Alla meta giusta: 0 errori → 3 stelle,
// 1 → 2, 2 → 1; con più di 2 errori la missione non è superata. Il risultato lo sa l'esploratore (codice risultato).
import { generatore } from '../motore/caso.js';
import { creaRete, reteSvg, lungo } from './13-rete.js';

const PERCORSI = { F: [0, 1, 2], E1: [0, 3], E2: [0, 1, 4] };
const a = (nome) => nome.replace(/^il /, 'al ').replace(/^la /, 'alla ').replace(/^l'/, "all'");
const dist = (p, q) => Math.hypot(p.x - q.x, p.y - q.y);
const azimut = (p, q) => ((Math.atan2(q.x - p.x, q.y - p.y) * 180) / Math.PI + 360) % 360;
const rel = (g) => ((((g + 540) % 360) + 360) % 360) - 180;
const sen = (g) => Math.sin((g * Math.PI) / 180), cos = (g) => Math.cos((g * Math.PI) / 180);

function scena(codice) {
  const r = generatore(`13.m1-${codice}`), rete = creaRete(r);
  const k = r.scegli(['F', 'E1', 'E2']);
  return { rete, chiave: k, meta: rete.mete[k] };
}

export function avvia(el, api) {
  const S = scena(api.codice);
  if (api.ruolo === 'nav') return navigatore(el, api, S);
  return esploratore(el, api, S);
}

// --------------------------------------------------------------------------- navigatore
function navigatore(el, api, { rete, chiave, meta }) {
  const N = rete.nodi[chiave];
  let pollice = { ...rete.nodi.P };
  el.innerHTML = `<div class="missione">
      <p>Porta l'esploratore ${a(meta.nome)} ${meta.icona} (cerchio verde). Lui non ha la carta: vede solo il sentiero, le cose che incontra e, ai bivi, i <b>numeri</b> dei sentieri.</p>
      <ul class="hint"><li>Quando ti dice dove è («sono al ponte»), <b>tocca la carta</b> in quel punto: è il tuo pollice 👍.</li>
        <li>Ai bivi fatti dire i numeri che vede e digli quale prendere: «prendi il <b>…</b>».</li></ul>
      <div class="carta-box guida-carta"></div>
      <div id="risultato"></div>
    </div>`;
  const box = el.querySelector('.guida-carta');
  const disegna = () => {
    const segni = `<circle cx="${(N.x / 10).toFixed(1)}" cy="${(100 - N.y / 10).toFixed(1)}" r="5.5" fill="none" stroke="#2e7d32" stroke-width="1.2"/>`
      + `<text x="${(pollice.x / 10).toFixed(1)}" y="${(100 - pollice.y / 10 + 2.5).toFixed(1)}" font-size="7" text-anchor="middle">👍</text>`;
    box.innerHTML = reteSvg(rete).replace('</svg>', `${segni}</svg>`);
    box.querySelector('svg').onclick = (e) => {
      const svg = box.querySelector('svg'), pt = svg.createSVGPoint();
      pt.x = e.clientX; pt.y = e.clientY;
      const p = pt.matrixTransform(svg.getScreenCTM().inverse());
      pollice = { x: p.x * 10, y: (100 - p.y) * 10 };
      disegna();
    };
  };
  disegna();
  api.chiediRisultato(el.querySelector('#risultato'), 'Quando l\'esploratore arriva alla meta, sul suo telefono compare un <b>codice risultato</b> di 4 cifre. Fattelo dire e scrivilo qui.');
}

// --------------------------------------------------------------------------- esploratore
// A ogni bivio si vedono tutti i sentieri che ci arrivano, tranne quello da cui vieni: per quello c'è
// «↩︎ Torna indietro». Così ci si può correggere se il navigatore si accorge che avete sbagliato.
// Errore = prendere, in avanti, un sentiero che non è sul percorso della meta (tornare indietro non è un errore).
function esploratore(el, api, { rete, chiave, meta }) {
  const T = rete.tratti, giusti = PERCORSI[chiave];
  // un tratto percorso al contrario
  const rovescio = (x) => ({ ...x, da: x.a, a: x.da, punti: [...x.punti].reverse(), cose: x.cose.map((c) => ({ ...c, t: 1 - c.t })), indietro: true, orig: x });
  let tr = T[0], s = 0, errori = 0, timer = null;
  const viste = new Set();
  el.innerHTML = `<div class="missione cm">
      <p>Non hai la carta: ce l'ha il navigatore, e sa dove andare. Racconta dove sei e, ai bivi, che numeri vedi.</p>
      <div class="cm-vista"></div>
      <p class="cm-msg" aria-live="polite"></p>
      <p class="centro"><button class="btn primario" id="gVai">▶ Cammina</button> <button class="btn" id="gIndietro" hidden>↩︎ Torna indietro</button></p>
    </div>`;
  const $ = (q) => el.querySelector(q), msg = (t) => ($('.cm-msg').innerHTML = t), tasto = $('#gVai'), indietro = $('#gIndietro');
  const posizione = () => lungo(tr, Math.min(1, s / tr.lunghezza));
  const direzione = () => {
    const L = tr.lunghezza, p = lungo(tr, Math.max(0, s - 40) / L), q = lungo(tr, Math.min(L, s + 40) / L);
    return azimut(p, q);
  };
  // la vista: il sentiero davanti, o i sentieri del bivio con il segnavia e il numero
  const vista = (rami = null) => {
    let v = `<svg viewBox="0 0 100 56" class="cm-vista-svg" role="img" aria-label="Il sentiero davanti a te"><rect width="100" height="18" fill="#cfe6f5"/><rect y="18" width="100" height="38" fill="#b9d89a"/>`;
    const lim = (g) => Math.max(-75, Math.min(75, g));
    const ramo = (g, lun) => { const x2 = 50 + sen(lim(g)) * 46, y2 = 54 - cos(lim(g)) * lun; return `M50,56 Q50,44 ${x2.toFixed(1)},${y2.toFixed(1)}`; };
    const strada = (d) => `<path d="${d}" fill="none" stroke="#c9a46a" stroke-width="7" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#e2c58f" stroke-width="4" stroke-linecap="round"/>`;
    if (rami) {
      rami.forEach((b, i) => {
        const x = 50 + sen(lim(b.a)) * 38, y = 54 - cos(lim(b.a)) * 28;
        v += `<g class="cm-ramo" data-r="${i}" data-t="${b.t.orig ? b.t.orig.id : b.t.id}" data-i="${b.t.indietro ? 1 : 0}" role="button" tabindex="0" aria-label="Il sentiero numero ${b.t.numero}" style="cursor:pointer">${strada(ramo(b.a, 34))}
          <rect x="${(x - 9).toFixed(1)}" y="${(y - 6).toFixed(1)}" width="18" height="11" fill="transparent"/>
          <rect x="${(x - 7).toFixed(1)}" y="${(y - 5).toFixed(1)}" width="14" height="8" rx="1" fill="#fff" stroke="#c62828" stroke-width=".8"/>
          <rect x="${(x - 7).toFixed(1)}" y="${(y - 5).toFixed(1)}" width="14" height="2.2" fill="#c62828"/><rect x="${(x - 7).toFixed(1)}" y="${(y + 0.8).toFixed(1)}" width="14" height="2.2" fill="#c62828"/>
          <text x="${x.toFixed(1)}" y="${(y + 0.6).toFixed(1)}" font-size="3.6" font-weight="700" text-anchor="middle">${b.t.numero}</text></g>`;
      });
    } else {
      const L = tr.lunghezza, p = posizione(), avanti = lungo(tr, Math.min(1, (s + 80) / L));
      const g = dist(p, avanti) > 5 ? rel(azimut(p, avanti) - direzione()) : 0;
      v += strada(ramo(g, 36));
      const prossima = tr.cose.filter((c) => c.t * L > s + 2).sort((x, y) => x.t - y.t)[0], d = prossima ? prossima.t * L - s : Infinity;
      if (d < 160) { const f = 1 - d / 160; v += `<text x="${(50 + sen(lim(g)) * 46 * (1 - f)).toFixed(1)}" y="${(54 - cos(lim(g)) * 36 * (1 - f) + 2).toFixed(1)}" font-size="${(5 + f * 7).toFixed(1)}" text-anchor="middle">${prossima.icona}</text>`; }
    }
    $('.cm-vista').innerHTML = v + '</svg>';
  };
  const ferma = () => { clearInterval(timer); timer = null; };
  const cammina = () => { ferma(); tasto.hidden = true; indietro.hidden = true; msg('Cammini…'); timer = setInterval(passo, 100); };
  // prende un tratto (già nel verso giusto) da dove sei
  const prendi = (x) => {
    if (!x.indietro && !giusti.includes(x.id)) errori++;
    tr = x; s = 0;
    cammina();
  };
  function passo() {
    if (!el.isConnected) return ferma();
    const L = tr.lunghezza;
    s = Math.min(L, s + 7);
    vista();
    for (const c of tr.cose) {
      const id = `${(tr.orig || tr).id}-${c.nome}-${tr.indietro ? 'i' : 'a'}`;
      if (s >= c.t * L && !viste.has(id)) {
        viste.add(id);
        ferma();
        s = c.t * L;
        vista();
        msg(`${c.frase} ${c.icona}. <b>Dillo al navigatore</b>, poi vai avanti.`);
        tasto.textContent = '▶ Avanti';
        tasto.hidden = false;
        return;
      }
    }
    if (s < L) return;
    ferma();
    if (rete.mete[tr.a]) return arrivo(tr.a);
    bivio(tr.a);
  }
  // al nodo: tutti i sentieri che ci arrivano, tranne quello da cui vieni
  function bivio(nodo) {
    const venuto = tr.orig || tr, h = direzione();
    const opzioni = [
      ...T.filter((x) => x.da === nodo && x !== venuto),
      ...T.filter((x) => x.a === nodo && x !== venuto).map(rovescio),
    ];
    const rami = opzioni.map((x) => ({ t: x, a: rel(azimut(lungo(x, 0), lungo(x, 0.3)) - h) })).sort((x, y) => x.a - y.a);
    msg(nodo === 'P' ? 'Sei di nuovo al parcheggio 🅿️. Dillo al navigatore.' : 'Sei a un <b>bivio</b>. Di\' al navigatore che numeri vedi sui segnavia, poi tocca il sentiero che ti dice.');
    vista(rami);
    indietro.hidden = false;
    indietro.onclick = () => prendi(tr.indietro ? tr.orig : rovescio(tr));
    el.querySelectorAll('.cm-ramo').forEach((g) => {
      const scegli = () => prendi(rami[Number(g.dataset.r)].t);
      g.onclick = scegli;
      g.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); scegli(); } };
    });
  }
  function arrivo(k) {
    const m = rete.mete[k];
    if (k === chiave) {
      const stelle = errori === 0 ? 3 : errori === 1 ? 2 : errori === 2 ? 1 : 0;
      msg(`${m.icona} Sei arrivato ${a(m.nome)}: è la meta!`);
      $('.cm-vista').insertAdjacentHTML('afterend', '<p class="centro"><button class="btn primario" id="gFine">Vedi il risultato</button></p>');
      $('#gFine').onclick = () => api.fine({ stelle, superato: stelle > 0, messaggio: `Arrivati ${a(meta.nome)} con ${errori} ${errori === 1 ? 'sentiero sbagliato' : 'sentieri sbagliati'}.${stelle ? '' : ' Si può sbagliare al massimo due volte.'}` });
      return;
    }
    msg(`${m.icona} Sei arrivato ${a(m.nome)}, ma non è la meta del navigatore! Diglielo e torna indietro.`);
    indietro.hidden = false;
    indietro.onclick = () => prendi(rovescio(tr));
  }
  tasto.onclick = cammina;
  vista();
  msg('Sei al parcheggio 🅿️, all\'inizio del sentiero. Dillo al navigatore e parti.');
  if (window.__TRIANGOLA_TEST) window.__TRIANGOLA_TEST.guida = { chiave, giusti };
}
