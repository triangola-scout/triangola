// Sezione 12 · Missione da soli «Cammina con la carta in mano» (simulazione)
// Si cammina su una rete di sentieri verso una meta. Sopra si vede il sentiero davanti; sotto c'è la carta che si
// tiene in mano: è ferma rispetto a chi cammina, quindi quando il sentiero gira la carta non è più orientata.
// Mentre si cammina bisogna:
//   - riorientare la carta (↺ ↻) finché il sentiero sulla carta punta in avanti (verso l'alto);
//   - tenere il pollice 👍 (si trascina, o si tocca la carta) sul punto dove si è;
//   - ai bivi scegliere il sentiero toccandolo nella vista.
// A ogni cosa che si passa e a ogni bivio il gioco controlla di nascosto pollice (entro 70 m) e carta (entro 30°).
// Il risultato: la percentuale di controlli giusti e i bivi sbagliati.
import { casuale } from '../motore/caso.js';
import { creaRete, reteSvg, lungo } from './12-rete.js';

const VERSO = [{ via: [0, 3], meta: 'E1' }, { via: [0, 1, 4], meta: 'E2' }, { via: [0, 1, 2], meta: 'F' }];
const POLLICE_OK = 70, CARTA_OK = 30, TICK = 120;
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const azimut = (a, b) => ((Math.atan2(b.x - a.x, b.y - a.y) * 180) / Math.PI + 360) % 360;
// «il rifugio» → «al rifugio», «la malga» → «alla malga»
const a = (nome) => nome.replace(/^il /, 'al ').replace(/^la /, 'alla ').replace(/^l'/, "all'");
const rel = (g) => ((((g + 540) % 360) + 360) % 360) - 180;

export function avvia(el, api) {
  const r = casuale(), rete = creaRete(r), T = rete.tratti;
  const v = r.scegli(VERSO), via = v.via.map((i) => T[i]), meta = rete.mete[v.meta];
  // stato del cammino
  let k = 0, s = 0, fermo = true, veloce = false, ultimaCosa = -1, errori = 0, attesa = 0;
  const controlli = []; // {x, y, pollice, carta, cosa}
  let pollice = { ...rete.nodi.P };
  const posizione = () => lungo(via[k], Math.min(1, s / via[k].lunghezza));
  // la direzione del cammino: lisciata su ±40 m, così le curvette del disegno non fanno saltare tutto
  const direzione = () => {
    const L = via[k].lunghezza, a = lungo(via[k], Math.max(0, s - 40) / L), b = lungo(via[k], Math.min(L, s + 40) / L);
    return azimut(a, b);
  };
  let giro = -direzione(); // rotazione della carta sullo schermo: è orientata quando giro = -direzione

  el.innerHTML = `<div class="cm">
      <div class="quiz-testa"><span>Verso ${meta.icona} ${meta.nome}</span><span class="cm-conti">Bivi sbagliati: 0</span></div>
      <div class="cm-vista"></div>
      <p class="cm-msg" aria-live="polite"></p>
      <p class="centro"><button class="btn primario" id="cmVai">▶ Cammina</button> <button class="btn" id="cmVeloce">🐢 Piano</button></p>
      <div class="cm-carta-box"><svg class="cm-carta" viewBox="-12 -10 124 124" role="img" aria-label="La carta in mano: girala e tieni il pollice dove sei"><g class="cm-giro"></g></svg></div>
      <p class="centro cm-tasti"><button class="btn piccolo" data-g="-15" aria-label="Gira la carta a sinistra di 15 gradi">↺ 15°</button><button class="btn piccolo" data-g="-5" aria-label="Gira la carta a sinistra di 5 gradi">↺ 5°</button>
        <button class="btn piccolo" data-g="5" aria-label="Gira la carta a destra di 5 gradi">↻ 5°</button><button class="btn piccolo" data-g="15" aria-label="Gira la carta a destra di 15 gradi">↻ 15°</button></p>
      <p class="hint">Gira la carta finché il sentiero che stai facendo punta <b>in alto</b>, come davanti a te. Tocca o trascina sulla carta per spostare il pollice 👍 dove sei. Ai bivi tocca nella vista il sentiero da prendere.</p>
    </div>`;
  const $ = (q) => el.querySelector(q), svg = $('.cm-carta'), gGiro = $('.cm-giro');
  const fogliaRete = reteSvg(rete).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');

  // ---------------------------------------------------------------- la carta in mano
  const disegnaCarta = () => {
    gGiro.setAttribute('transform', `rotate(${giro} 50 52)`);
    gGiro.innerHTML = `${fogliaRete}<text x="${pollice.x / 10}" y="${100 - pollice.y / 10 + 2}" font-size="7" text-anchor="middle" class="cm-pollice">👍</text>`;
  };
  // dal tocco alle coordinate della carta (metri)
  const inMetri = (e) => {
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const p = pt.matrixTransform(gGiro.getScreenCTM().inverse());
    return { x: p.x * 10, y: (100 - p.y) * 10 };
  };
  let trascina = false;
  svg.addEventListener('pointerdown', (e) => { trascina = true; svg.setPointerCapture(e.pointerId); pollice = inMetri(e); disegnaCarta(); });
  svg.addEventListener('pointermove', (e) => { if (trascina) { pollice = inMetri(e); disegnaCarta(); } });
  svg.addEventListener('pointerup', () => { trascina = false; });
  el.querySelectorAll('[data-g]').forEach((b) => (b.onclick = () => { giro = (giro + Number(b.dataset.g)) % 360; disegnaCarta(); }));

  // ---------------------------------------------------------------- la vista: il sentiero davanti
  const disegnaVista = (bivio = null) => {
    const h = direzione();
    let s2 = `<svg viewBox="0 0 100 56" class="cm-vista-svg" role="img" aria-label="Il sentiero davanti a te">
      <rect width="100" height="18" fill="#cfe6f5"/><rect y="18" width="100" height="38" fill="#b9d89a"/>`;
    const ramo = (a, lungo2, cl = '') => {
      const ar = (Math.max(-80, Math.min(80, a)) * Math.PI) / 180, x2 = 50 + Math.sin(ar) * 46, y2 = 54 - Math.cos(ar) * lungo2;
      return `<path d="M50,56 Q50,44 ${x2.toFixed(1)},${y2.toFixed(1)}" fill="none" stroke="transparent" stroke-width="20" pointer-events="stroke"/>
        <path d="M50,56 Q50,44 ${x2.toFixed(1)},${y2.toFixed(1)}" fill="none" stroke="#c9a46a" stroke-width="7" stroke-linecap="round" class="${cl}"/>
        <path d="M50,56 Q50,44 ${x2.toFixed(1)},${y2.toFixed(1)}" fill="none" stroke="#e2c58f" stroke-width="4" stroke-linecap="round" class="${cl}"/>`;
    };
    if (bivio) {
      bivio.forEach((b, i) => {
        s2 += `<g class="cm-ramo" data-r="${i}" role="button" aria-label="Il sentiero ${b.a < 0 ? 'di sinistra' : 'di destra'}" style="cursor:pointer">${ramo(b.a, 34)}
          <circle cx="${(50 + Math.sin((Math.max(-80, Math.min(80, b.a)) * Math.PI) / 180) * 40).toFixed(1)}" cy="${(54 - Math.cos((Math.max(-80, Math.min(80, b.a)) * Math.PI) / 180) * 30).toFixed(1)}" r="6" fill="#ffffffaa" stroke="#1f6fb3" stroke-width="1"/>
          <text x="${(50 + Math.sin((Math.max(-80, Math.min(80, b.a)) * Math.PI) / 180) * 40).toFixed(1)}" y="${(56 - Math.cos((Math.max(-80, Math.min(80, b.a)) * Math.PI) / 180) * 30).toFixed(1)}" font-size="5" text-anchor="middle">👆</text></g>`;
      });
    } else {
      // dove va il sentiero tra 80 m
      const L = via[k].lunghezza, p = posizione(), avanti = lungo(via[k], Math.min(1, (s + 80) / L));
      const a = dist(p, avanti) > 5 ? rel(azimut(p, avanti) - h) : 0;
      s2 += ramo(a, 36);
      // la prossima cosa, se è vicina
      const prossima = via[k].cose.find((c) => c.t * L > s + 2);
      const d = prossima ? prossima.t * L - s : Infinity;
      if (d < 160) {
        const f = 1 - d / 160, ar = (Math.max(-80, Math.min(80, a)) * Math.PI) / 180;
        s2 += `<text x="${(50 + Math.sin(ar) * 46 * (1 - f) + (f * 0)).toFixed(1)}" y="${(54 - Math.cos(ar) * 36 * (1 - f) + 2).toFixed(1)}" font-size="${(5 + f * 7).toFixed(1)}" text-anchor="middle">${prossima.icona}</text>`;
      }
      if (k === via.length - 1 && L - s < 160) s2 += `<text x="${(50 + Math.sin((a * Math.PI) / 180) * 40).toFixed(1)}" y="${(20 + (L - s) / 12).toFixed(1)}" font-size="${(12 - (L - s) / 25).toFixed(1)}" text-anchor="middle">${meta.icona}</text>`;
    }
    s2 += '</svg>';
    $('.cm-vista').innerHTML = s2;
  };

  // ---------------------------------------------------------------- i controlli nascosti
  const controlla = (cosa) => {
    const p = posizione(), errCarta = Math.abs(rel(giro + direzione()));
    controlli.push({ ...p, pollice: dist(pollice, p) <= POLLICE_OK, carta: errCarta <= CARTA_OK, cosa });
  };

  // ---------------------------------------------------------------- il cammino
  let timer = null;
  const ferma = () => { fermo = true; clearInterval(timer); $('#cmVai').textContent = '▶ Cammina'; };
  const parti = () => {
    if (!fermo) return ferma();
    fermo = false;
    $('#cmVai').textContent = '⏸ Fermati';
    timer = setInterval(passo, TICK);
  };
  const msg = (t) => ($('.cm-msg').innerHTML = t);
  function passo() {
    if (!el.isConnected) return clearInterval(timer);
    if (attesa > 0) { attesa--; return; }
    const tr = via[k], L = tr.lunghezza;
    s = Math.min(L, s + (veloce ? 8 : 4));
    // le cose lungo il tratto
    tr.cose.forEach((c, i) => {
      const id = k * 10 + i;
      if (s >= c.t * L && ultimaCosa < id) { ultimaCosa = id; controlla(c.nome); msg(`Passi ${c.nome} ${c.icona}.`); attesa = 8; }
    });
    disegnaVista();
    if (s >= L) {
      if (k === via.length - 1) return arrivo();
      // il bivio
      ferma();
      controlla('il bivio');
      const nodo = tr.a, usciti = T.filter((x) => x.da === nodo), h = direzione();
      const rami = r.mescola(usciti).map((t) => ({ t, a: rel(azimut(lungo(t, 0), lungo(t, 0.3)) - h) })).sort((x, y) => x.a - y.a);
      msg('Sei a un <b>bivio</b>. Guarda la carta (orientata!) e tocca il sentiero da prendere.');
      $('#cmVai').disabled = true;
      disegnaVista(rami);
      el.querySelectorAll('.cm-ramo').forEach((g) => (g.onclick = () => {
        const scelto = rami[Number(g.dataset.r)].t;
        if (scelto === via[k + 1]) {
          k++; s = 0;
          msg(`Hai preso il sentiero ${rami.length === 2 ? (Number(g.dataset.r) === 0 ? 'di sinistra' : 'di destra') : ''}: avanti!`);
          $('#cmVai').disabled = false;
          disegnaVista();
          disegnaCarta();
        } else {
          errori++;
          $('.cm-conti').textContent = `Bivi sbagliati: ${errori}`;
          msg("❌ Dopo un po' ti accorgi che non trovi quello che ti aspettavi: torni al bivio. Riorienta la carta e scegli di nuovo.");
        }
      }));
    }
  }

  function arrivo() {
    ferma();
    controlla(meta.nome);
    const n = controlli.length * 2, giusti = controlli.reduce((t, c) => t + c.pollice + c.carta, 0), pc = Math.round((100 * giusti) / n);
    const stelle = pc >= 90 && !errori ? 3 : pc >= 75 && errori <= 1 ? 2 : pc >= 60 ? 1 : 0;
    const segni = controlli.map((c) => `<text x="${c.x / 10}" y="${100 - c.y / 10 + 1.5}" font-size="4.5" text-anchor="middle">${c.pollice && c.carta ? '✅' : '❌'}</text>`).join('');
    el.innerHTML = `<div class="cm"><div class="msg ${stelle ? 'bene' : 'avviso'}"><b>${meta.icona} Arrivato ${a(meta.nome)}!</b> Controlli giusti: <b>${pc}%</b> (${giusti} su ${n}) · bivi sbagliati: ${errori}.</div>
      <div class="carta-box">${reteSvg(rete).replace('</svg>', `${segni}</svg>`)}</div>
      <ul class="hint">${controlli.map((c) => `<li>${c.cosa}: pollice ${c.pollice ? '✓' : '✗ lontano'} · carta ${c.carta ? '✓ orientata' : '✗ storta'}</li>`).join('')}</ul>
      <p class="centro"><button class="btn primario" id="cmFine">Avanti →</button></p></div>`;
    $('#cmFine').onclick = () => api.fine({ stelle, superato: stelle > 0, messaggio: `Controlli giusti ${pc}%, bivi sbagliati ${errori}.${stelle ? '' : ' Serve almeno il 60%.'}` });
  }

  $('#cmVai').onclick = parti;
  $('#cmVeloce').onclick = () => { veloce = !veloce; $('#cmVeloce').textContent = veloce ? '🐇 Svelto' : '🐢 Piano'; };
  disegnaCarta();
  disegnaVista();
  msg(`Sei al parcheggio 🅿️, con la carta orientata e il pollice sul parcheggio. Vai ${a(meta.nome)} ${meta.icona}: premi ▶ Cammina.`);
}
