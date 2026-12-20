// Sezione 12 · Allenamento «Cammina con la carta in mano» (simulazione, da soli)
// Il cammino va da solo lungo una rete di sentieri verso una meta. Sopra c'è il sentiero davanti a te; sotto la carta
// in mano, con la bussola da pollice. La carta è ferma rispetto a chi cammina: quando il sentiero gira, la carta non è
// più orientata e l'ago della bussola non è più parallelo ai meridiani.
//   - Per orientarla si gira il polso: con il telefono vero (sensore di rotazione) o con i tasti ↺ ↻.
//   - Ci si ferma solo ai punti di riferimento (ponte, fontana, bosco…) e ai bivi.
//     Al punto: si orienta la carta e si tocca la carta dove si è (il pollice). Risposta subito.
//     Al bivio: si tocca nella vista il sentiero da prendere; è facile solo con la carta orientata.
// Angoli (in senso orario): h = dove guarda chi cammina nel mondo, psi = di quanto è girato il telefono rispetto a chi
// cammina, giro0 = come è stampata la carta sullo schermo. Il nord della carta nel mondo è h + psi + giro0: la carta è
// orientata quando è 0. L'ago, disegnato sulla carta, punta a -(h + psi + giro0).
import { casuale } from '../motore/caso.js';
import { creaRete, reteSvg, lungo } from './12-rete.js';

const VERSO = [{ via: [0, 3], meta: 'E1' }, { via: [0, 1, 4], meta: 'E2' }, { via: [0, 1, 2], meta: 'F' }];
const POLLICE_OK = 70, CARTA_OK = 30, TICK = 100;
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const azimut = (a, b) => ((Math.atan2(b.x - a.x, b.y - a.y) * 180) / Math.PI + 360) % 360;
// «il rifugio» → «al rifugio», «la malga» → «alla malga»
const a = (nome) => nome.replace(/^il /, 'al ').replace(/^la /, 'alla ').replace(/^l'/, "all'");
const rel = (g) => ((((g + 540) % 360) + 360) % 360) - 180;
const sen = (g) => Math.sin((g * Math.PI) / 180), cos = (g) => Math.cos((g * Math.PI) / 180);

export function avvia(el, api) {
  const r = casuale(), rete = creaRete(r), T = rete.tratti;
  const v = r.scegli(VERSO), via = v.via.map((i) => T[i]), meta = rete.mete[v.meta];
  let k = 0, s = 0, veloce = false, ultimaCosa = -1, errori = 0, timer = null;
  const controlli = []; // {x, y, pollice (null ai bivi), carta, cosa}
  let pollice = { ...rete.nodi.P };
  const posizione = () => lungo(via[k], Math.min(1, s / via[k].lunghezza));
  // la direzione del cammino: lisciata su ±40 m, così le curvette del disegno non fanno saltare tutto
  const direzione = () => {
    const L = via[k].lunghezza, p = lungo(via[k], Math.max(0, s - 40) / L), q = lungo(via[k], Math.min(L, s + 40) / L);
    return azimut(p, q);
  };
  const giro0 = -direzione(); // all'inizio la carta è orientata e il sentiero punta in alto
  let psi = 0, sensore = false, zero = null, psiZero = 0, ultimoAlpha = null;
  // mentre si cammina la carta gira in mano (si guarda il sentiero, non la carta): a ogni tratto un giro nuovo,
  // così a ogni punto di riferimento la carta va riorientata. deriva va da derivaDa a derivaA nei primi metri.
  let deriva = 0, derivaDa = 0, derivaA = 0, sPartenza = 0;
  const DERIVA_M = 70;
  const errore = () => rel(direzione() + psi + giro0 + deriva); // quanto è storta la carta

  el.innerHTML = `<div class="cm">
      <div class="quiz-testa"><span>Verso ${meta.icona} ${meta.nome}</span><span class="cm-conti">Bivi sbagliati: 0</span></div>
      <div class="cm-vista"></div>
      <p class="cm-msg" aria-live="polite"></p>
      <p class="centro"><button class="btn primario" id="cmVai">▶ Cammina</button> <button class="btn" id="cmVeloce">🐢 Piano</button></p>
      <div class="cm-carta-box"><svg class="cm-carta" viewBox="-12 -10 124 124" role="img" aria-label="La carta in mano, con il pollice e la bussola da pollice"><g class="cm-giro"></g></svg></div>
      <p class="centro cm-tasti"><button class="btn piccolo" data-g="-15" aria-label="Gira il polso a sinistra di 15 gradi">↺ 15°</button><button class="btn piccolo" data-g="-5" aria-label="Gira il polso a sinistra di 5 gradi">↺ 5°</button>
        <button class="btn piccolo" data-g="5" aria-label="Gira il polso a destra di 5 gradi">↻ 5°</button><button class="btn piccolo" data-g="15" aria-label="Gira il polso a destra di 15 gradi">↻ 15°</button></p>
      <p class="centro"><button class="btn piccolo" id="cmSensore">📱 Gira il telefono vero</button></p>
      <p class="hint cm-aiuto">Mentre cammini guardi il sentiero e la carta ti gira in mano; anche quando il sentiero gira, la carta non è più orientata: l'ago della bussola da pollice non è più parallelo alle righe blu (i meridiani). A ogni punto di riferimento gira il polso (↺ ↻) finché l'ago è parallelo, con il rosso verso la N: la carta è orientata e il sentiero sulla carta va in alto, come davanti a te.</p>
    </div>`;
  const $ = (q) => el.querySelector(q), svg = $('.cm-carta'), gGiro = $('.cm-giro');
  const fogliaRete = reteSvg(rete).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
  const meridiani = [0, 20, 40, 60, 80, 100].map((x) => `<line x1="${x}" y1="-2" x2="${x}" y2="110" stroke="#1f78c8" stroke-opacity=".45" stroke-width=".5"/>`).join('')
    + '<g transform="translate(96 4)"><path d="M0,-4 L2,2 L0,1 L-2,2 Z" fill="#c62828"/><text y="6.5" font-size="4" font-weight="700" text-anchor="middle">N</text></g>';

  // ---------------------------------------------------------------- la carta in mano
  let segno = ''; // dov'eri davvero, dopo una risposta
  const disegnaCarta = () => {
    const ruota = giro0 + deriva + (sensore ? 0 : psi), ago = -(direzione() + psi + giro0 + deriva);
    const px = pollice.x / 10, py = 100 - pollice.y / 10;
    gGiro.setAttribute('transform', `rotate(${ruota.toFixed(1)} 50 52)`);
    gGiro.innerHTML = `${fogliaRete}${meridiani}${segno}
      <g transform="translate(${px.toFixed(1)} ${py.toFixed(1)})" class="cm-pollice">
        <text y="2" font-size="7" text-anchor="middle">👍</text>
        <g transform="translate(0 9)"><circle r="5" fill="#ffffffdd" stroke="#555" stroke-width=".4"/>
          <g transform="rotate(${ago.toFixed(1)})"><path d="M0,-4.3 L1.2,0 L-1.2,0 Z" fill="#d32f2f"/><path d="M0,4.3 L1.2,0 L-1.2,0 Z" fill="#eee" stroke="#999" stroke-width=".2"/></g></g>
      </g>`;
  };
  el.querySelectorAll('[data-g]').forEach((b) => (b.onclick = () => { psi = rel(psi + Number(b.dataset.g)); disegnaCarta(); }));

  // ---------------------------------------------------------------- il polso con il telefono vero
  // alpha cresce girando il telefono in senso antiorario; psi è in senso orario
  const su = (e) => {
    if (e.alpha == null) return;
    ultimoAlpha = e.alpha;
    if (!sensore || zero == null) return;
    psi = rel(psiZero - (e.alpha - zero));
    disegnaCarta();
  };
  const chiedePermesso = window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission === 'function';
  let ascolto = false;
  const ascolta = () => { if (!ascolto) { addEventListener('deviceorientation', su); ascolto = true; } };
  const smetti = () => { removeEventListener('deviceorientation', su); ascolto = false; };
  $('#cmSensore').onclick = async () => {
    if (sensore) { // si torna ai tasti: la carta resta girata com'era
      sensore = false;
      $('#cmSensore').textContent = '📱 Gira il telefono vero';
      $('.cm-tasti').hidden = false;
      disegnaCarta();
      return;
    }
    try {
      if (chiedePermesso && (await DeviceOrientationEvent.requestPermission()) !== 'granted') throw new Error('no');
    } catch (e) {
      return msg('Senza il permesso per il sensore di rotazione si usano i tasti ↺ ↻.');
    }
    ascolta();
    await new Promise((ok) => setTimeout(ok, 400));
    if (ultimoAlpha == null) return msg('Il sensore di rotazione non risponde (sui computer di solito non c\'è): usa i tasti ↺ ↻.');
    sensore = true;
    zero = ultimoAlpha;
    psiZero = psi;
    $('#cmSensore').textContent = '⌨️ Usa i tasti';
    $('.cm-tasti').hidden = true;
    msg('Tieni il telefono <b>in piano</b>, come una carta, e giralo con il polso. Se lo schermo si gira da solo, blocca la rotazione dello schermo.');
    disegnaCarta();
  };

  // ---------------------------------------------------------------- la vista: il sentiero davanti
  const disegnaVista = (bivio = null) => {
    const h = direzione();
    let s2 = `<svg viewBox="0 0 100 56" class="cm-vista-svg" role="img" aria-label="Il sentiero davanti a te">
      <rect width="100" height="18" fill="#cfe6f5"/><rect y="18" width="100" height="38" fill="#b9d89a"/>`;
    const lim = (g) => Math.max(-80, Math.min(80, g));
    const ramo = (g, lun) => {
      const x2 = 50 + sen(lim(g)) * 46, y2 = 54 - cos(lim(g)) * lun, d = `M50,56 Q50,44 ${x2.toFixed(1)},${y2.toFixed(1)}`;
      return `<path d="${d}" fill="none" stroke="transparent" stroke-width="20" pointer-events="stroke"/>
        <path d="${d}" fill="none" stroke="#c9a46a" stroke-width="7" stroke-linecap="round"/>
        <path d="${d}" fill="none" stroke="#e2c58f" stroke-width="4" stroke-linecap="round"/>`;
    };
    if (bivio) {
      bivio.forEach((b, i) => {
        const x = (50 + sen(lim(b.a)) * 40).toFixed(1), y = 54 - cos(lim(b.a)) * 30;
        s2 += `<g class="cm-ramo" data-r="${i}" role="button" tabindex="0" aria-label="Il sentiero ${b.a < 0 ? 'di sinistra' : 'di destra'}" style="cursor:pointer">${ramo(b.a, 34)}
          <circle cx="${x}" cy="${y.toFixed(1)}" r="6" fill="#ffffffaa" stroke="#1f6fb3" stroke-width="1"/>
          <text x="${x}" y="${(y + 2).toFixed(1)}" font-size="5" text-anchor="middle">👆</text></g>`;
      });
    } else {
      // dove va il sentiero tra 80 m
      const L = via[k].lunghezza, p = posizione(), avanti = lungo(via[k], Math.min(1, (s + 80) / L));
      const g = dist(p, avanti) > 5 ? rel(azimut(p, avanti) - h) : 0;
      s2 += ramo(g, 36);
      // la prossima cosa, se è vicina
      const prossima = via[k].cose.find((c) => c.t * L > s + 2);
      const d = prossima ? prossima.t * L - s : Infinity;
      if (d < 160) {
        const f = 1 - d / 160;
        s2 += `<text x="${(50 + sen(lim(g)) * 46 * (1 - f)).toFixed(1)}" y="${(54 - cos(lim(g)) * 36 * (1 - f) + 2).toFixed(1)}" font-size="${(5 + f * 7).toFixed(1)}" text-anchor="middle">${prossima.icona}</text>`;
      }
      if (k === via.length - 1 && L - s < 160) s2 += `<text x="${(50 + sen(g) * 40).toFixed(1)}" y="${(20 + (L - s) / 12).toFixed(1)}" font-size="${(12 - (L - s) / 25).toFixed(1)}" text-anchor="middle">${meta.icona}</text>`;
    }
    $('.cm-vista').innerHTML = s2 + '</svg>';
  };

  // ---------------------------------------------------------------- frasi della risposta
  const msg = (t) => ($('.cm-msg').innerHTML = t);
  const fraseCarta = (e) => {
    if (Math.abs(e) <= CARTA_OK) return '✅ carta orientata';
    const q = Math.abs(e) > 150 ? 'tutta girata (sottosopra)' : `storta di circa ${Math.round(Math.abs(e) / 5) * 5}°`;
    return `❌ carta ${q}: guarda l'ago e i meridiani`;
  };

  // ---------------------------------------------------------------- il cammino
  const tasto = $('#cmVai');
  const ferma = () => { clearInterval(timer); timer = null; };
  const parti = () => {
    if (timer) return;
    segno = '';
    // il giro della carta in mano in questo tratto: tra 50° e 140°, a destra o a sinistra
    // scelto così che alla prossima fermata la carta sia storta davvero (50°–140°), qualunque giro faccia il sentiero
    const L = via[k].lunghezza, prossima = via[k].cose.find((c) => c.t * L > s + 2), sFerma = prossima ? prossima.t * L : L;
    const p1 = lungo(via[k], Math.max(0, sFerma - 40) / L), p2 = lungo(via[k], Math.min(L, sFerma + 40) / L);
    const storta = (r() < 0.5 ? -1 : 1) * (50 + r.intero(19) * 5), voluta = storta - (azimut(p1, p2) + psi + giro0);
    derivaDa = deriva;
    derivaA = deriva + rel(voluta - deriva);
    sPartenza = s;
    disegnaCarta();
    tasto.hidden = true;
    msg('Cammini… guardi il sentiero, e la carta ti gira in mano.');
    timer = setInterval(passo, TICK);
  };
  // al punto di riferimento: si orienta la carta e si tocca dove si è
  let aspettaPollice = null;
  const fermatiA = (c) => {
    ferma();
    aspettaPollice = c;
    msg(`${c.frase} ${c.icona}. <b>Fermati</b>: orienta la carta e tocca la carta dove sei (il pollice 👍).`);
  };
  svg.addEventListener('pointerdown', (e) => {
    if (!aspettaPollice) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const p = pt.matrixTransform(gGiro.getScreenCTM().inverse());
    pollice = { x: p.x * 10, y: (100 - p.y) * 10 };
    const vero = posizione(), d = dist(pollice, vero), err = errore(), c = aspettaPollice;
    aspettaPollice = null;
    controlli.push({ ...vero, pollice: d <= POLLICE_OK, carta: Math.abs(err) <= CARTA_OK, cosa: c.nome });
    const okP = d <= POLLICE_OK;
    if (!okP) {
      segno = `<circle cx="${(vero.x / 10).toFixed(1)}" cy="${(100 - vero.y / 10).toFixed(1)}" r="4" fill="none" stroke="#2e7d32" stroke-width="1"/>`;
      pollice = { ...vero };
    }
    disegnaCarta();
    msg(`${okP ? '✅ pollice al posto giusto' : `❌ pollice lontano ${Math.round(d / 10) * 10} m: eri nel cerchio verde`} · ${fraseCarta(err)}.`);
    tasto.textContent = '▶ Avanti';
    tasto.hidden = false;
  });

  function passo() {
    if (!el.isConnected) { ferma(); smetti(); return; }
    const tr = via[k], L = tr.lunghezza;
    s = Math.min(L, s + (veloce ? 9 : 5));
    const f = Math.min(1, Math.max(0, (s - sPartenza) / DERIVA_M));
    deriva = derivaDa + (derivaA - derivaDa) * f * f * (3 - 2 * f);
    disegnaVista();
    disegnaCarta(); // l'ago si sposta quando il sentiero gira
    for (let i = 0; i < tr.cose.length; i++) {
      const c = tr.cose[i], id = k * 10 + i;
      if (s >= c.t * L && ultimaCosa < id) { ultimaCosa = id; s = c.t * L; deriva = derivaA; disegnaVista(); disegnaCarta(); return fermatiA(c); }
    }
    if (s < L) return;
    if (k === via.length - 1) return arrivo();
    bivio();
  }

  function bivio() {
    ferma();
    const nodo = via[k].a, usciti = T.filter((x) => x.da === nodo), h = direzione();
    const rami = r.mescola(usciti).map((t) => ({ t, a: rel(azimut(lungo(t, 0), lungo(t, 0.3)) - h) })).sort((x, y) => x.a - y.a);
    msg('Sei a un <b>bivio</b>. Orienta la carta, poi tocca nella vista il sentiero da prendere.');
    disegnaVista(rami);
    let primo = true;
    el.querySelectorAll('.cm-ramo').forEach((g) => {
      const scegli = () => {
        const scelto = rami[Number(g.dataset.r)].t, err = errore();
        if (primo) { controlli.push({ ...posizione(), pollice: null, carta: Math.abs(err) <= CARTA_OK, cosa: 'il bivio' }); primo = false; }
        if (scelto === via[k + 1]) {
          pollice = { ...posizione() };
          k++;
          s = 0;
          deriva = derivaA;
          msg(`✅ Sentiero giusto · ${fraseCarta(err)}.`);
          disegnaVista();
          disegnaCarta();
          tasto.textContent = '▶ Avanti';
          tasto.hidden = false;
        } else {
          errori++;
          $('.cm-conti').textContent = `Bivi sbagliati: ${errori}`;
          msg(`❌ Dopo un po' non trovi quello che ti aspettavi: torni al bivio. ${Math.abs(err) > CARTA_OK ? 'La carta non era orientata: guarda l\'ago e girala.' : 'Guarda bene la carta.'} Scegli di nuovo.`);
        }
      };
      g.__t = rami[Number(g.dataset.r)].t;
      g.onclick = scegli;
      g.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); scegli(); } };
    });
  }

  function arrivo() {
    ferma();
    smetti();
    const n = controlli.reduce((t, c) => t + 1 + (c.pollice !== null), 0);
    const giusti = controlli.reduce((t, c) => t + c.carta + (c.pollice === true), 0), pc = Math.round((100 * giusti) / n);
    const stelle = pc >= 90 && !errori ? 3 : pc >= 75 && errori <= 1 ? 2 : pc >= 60 ? 1 : 0;
    const bene = (c) => c.carta && c.pollice !== false;
    const segni = controlli.map((c) => `<text x="${(c.x / 10).toFixed(1)}" y="${(100 - c.y / 10 + 1.5).toFixed(1)}" font-size="4.5" text-anchor="middle">${bene(c) ? '✅' : '❌'}</text>`).join('');
    el.innerHTML = `<div class="cm"><div class="msg ${stelle ? 'bene' : 'avviso'}"><b>${meta.icona} Arrivato ${a(meta.nome)}!</b> Controlli giusti: <b>${pc}%</b> (${giusti} su ${n}) · bivi sbagliati: ${errori}.</div>
      <div class="carta-box">${reteSvg(rete).replace('</svg>', `${segni}</svg>`)}</div>
      <ul class="hint">${controlli.map((c) => `<li>${c.cosa}: ${c.pollice === null ? '' : `pollice ${c.pollice ? '✓' : '✗ lontano'} · `}carta ${c.carta ? '✓ orientata' : '✗ storta'}</li>`).join('')}</ul>
      <p class="centro"><button class="btn primario" id="cmFine">Avanti →</button></p></div>`;
    $('#cmFine').onclick = () => api.fine({ stelle, superato: stelle > 0, messaggio: `Controlli giusti ${pc}%, bivi sbagliati ${errori}.${stelle ? '' : ' Serve almeno il 60%.'}` });
  }

  // per i test automatici: dove sei sullo schermo, quanto è storta la carta, quale sentiero è giusto
  if (window.__TRIANGOLA_TEST) window.__TRIANGOLA_TEST.cm = {
    errore, giusto: () => via[k + 1],
    schermo: () => { const p = posizione(), pt = svg.createSVGPoint(); pt.x = p.x / 10; pt.y = 100 - p.y / 10; const q = pt.matrixTransform(gGiro.getScreenCTM()); return { x: q.x, y: q.y }; },
    ramoGiusto: () => [...el.querySelectorAll('.cm-ramo')].findIndex((g) => g.__t === via[k + 1]),
  };
  tasto.onclick = parti;
  $('#cmVeloce').onclick = () => { veloce = !veloce; $('#cmVeloce').textContent = veloce ? '🐇 Svelto' : '🐢 Piano'; };
  disegnaCarta();
  disegnaVista();
  msg(`Sei al parcheggio 🅿️, con la carta orientata e il pollice sul parcheggio. Vai ${a(meta.nome)} ${meta.icona}: premi ▶ Cammina. Ti fermi a ogni punto di riferimento e a ogni bivio: lì riorienta la carta.`);
}
