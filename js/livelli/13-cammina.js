// Sezione 13 · Allenamento «Cammina con la carta in mano» (simulazione, da soli)
// Un sentiero dal parcheggio a una meta, con due bivi e tre punti di riferimento. Il sentiero curva un po' dappertutto,
// ma a ogni punto di riferimento e a ogni bivio cambia direzione di molto (55°–120°).
// Sopra c'è la vista: il sentiero davanti a te. Sotto c'è la carta in mano, con il pollice 👍 e la bussola da pollice.
// Lo schermo è come la carta in mano: in alto c'è «davanti a te», come nella vista. Mentre cammini la carta resta
// ferma; quando a un punto o a un bivio prendi la nuova direzione, giri tu e la carta con te, e l'ago della bussola
// da pollice (che punta sempre al nord magnetico) non è più parallelo alle righe blu (qui sono le linee del nord
// magnetico, come sulle carte da orienteering: niente correzioni): come nell'animazione della teoria.
//   - Si orienta girando la carta: con i tasti ↺ ↻ la carta gira sullo schermo. Con il telefono vero (sensore di
//     rotazione) il telefono È la carta: la carta resta ferma sullo schermo e gira con la mano; la vista del
//     sentiero (in un oblò rotondo) e l'ago girano al contrario, così restano fermi rispetto alla stanza come il
//     sentiero vero davanti a te. fisico = di quanto è girato il telefono da quando si usa il sensore.
//     Quando è orientata, il sentiero che stai facendo va in alto e la carta è girata come la vista: al bivio
//     quello che è a destra sulla carta è a destra anche davanti a te.
//   - Ai punti di riferimento: riorienti la carta e tocchi dove sei (il pollice). Risposta subito.
//   - Ai bivi: riorienti la carta e tocchi nella vista il sentiero da prendere.
// Alla partenza guardi l'inizio del sentiero (la vista) e la carta è con il nord in alto, NON orientata: prima di
// camminare la si orienta (il primo controllo, «la partenza»); finché non è orientata non si parte.
// Il sentiero parte in una direzione qualsiasi (almeno 40° lontano dal nord), da un punto qualsiasi della carta.
// Angoli in senso orario, sullo schermo. hCorpo = direzione del tratto che stai facendo; hInizio = dove guardi alla
// partenza (l'inizio del sentiero). psi = di quanto hai girato la carta (all'inizio hInizio: carta col nord in alto). La carta è girata di −hInizio + psi, il nord
// del mondo (l'ago) è a −hCorpo: la carta è orientata quando hCorpo − hInizio + psi = 0.
import { legendaNord } from '../motore/nord.js';
import { casuale } from '../motore/caso.js';
import { reteSvg, lungo, COSE, METE } from './13-rete.js';
import { numeroSentiero } from './13-segni.js';

const POLLICE_OK = 70, CARTA_OK = 30, TICK = 100;
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const azimut = (a, b) => ((Math.atan2(b.x - a.x, b.y - a.y) * 180) / Math.PI + 360) % 360;
// «il rifugio» → «al rifugio», «la malga» → «alla malga»
const a = (nome) => nome.replace(/^il /, 'al ').replace(/^la /, 'alla ').replace(/^l'/, "all'");
const rel = (g) => ((((g + 540) % 360) + 360) % 360) - 180;
const sen = (g) => Math.sin((g * Math.PI) / 180), cos = (g) => Math.cos((g * Math.PI) / 180);
const verso = (p, h, L) => ({ x: p.x + sen(h) * L, y: p.y + cos(h) * L });
const fuori = (p) => p.x < 80 || p.x > 920 || p.y < 80 || p.y > 920;
// due segmenti si incrociano?
const incrocia = (p1, p2, p3, p4) => {
  const d = (a1, b1, c1) => (b1.x - a1.x) * (c1.y - a1.y) - (b1.y - a1.y) * (c1.x - a1.x);
  return d(p1, p2, p3) * d(p1, p2, p4) < 0 && d(p3, p4, p1) * d(p3, p4, p2) < 0;
};
// un pezzo di sentiero da p a q che curva un po' (le curve in mezzo), con i due capi esatti
const curvo = (r, p, q) => {
  const L = dist(p, q), nx = -(q.y - p.y) / L, ny = (q.x - p.x) / L, pts = [];
  for (let i = 1; i < 5; i++) { const t = i / 5, w = (r() * 2 - 1) * 16; pts.push({ x: p.x + (q.x - p.x) * t + nx * w, y: p.y + (q.y - p.y) * t + ny * w }); }
  return [...pts, q];
};
const lunghezza = (pts) => pts.slice(1).reduce((s, p, i) => s + dist(pts[i], p), 0);

// Il sentiero: P → (A) → B1 → (B) → B2 → (C) → meta, più un sentiero laterale a ogni bivio. Ogni pezzo dritto
// («gamba») è lungo 160–240 m; tra una gamba e la successiva si gira di 55°–120°, a destra o a sinistra.
export function creaSentiero(r) {
  for (let prova = 0; prova < 2000; prova++) {
    const P = { x: 150 + r.intero(700), y: 150 + r.intero(700) };
    const V = [P], H = [];
    // la prima direzione: qualsiasi, ma almeno 40° lontana dal nord (così la carta col nord in alto va girata)
    let h = 40 + r.intero(281), ok = true;
    for (let i = 0; i < 6 && ok; i++) {
      if (i) h = (h + (r() < 0.5 ? -1 : 1) * (55 + r.intero(66)) + 360) % 360;
      const q = verso(V[i], h, 160 + r.intero(81));
      if (fuori(q) || V.slice(0, -1).some((v) => dist(v, q) < 150)) ok = false;
      for (let j = 0; j + 1 < i && ok; j++) if (incrocia(V[j], V[j + 1], V[i], q)) ok = false;
      V.push(q);
      H.push(h);
    }
    if (!ok) continue;
    // i sentieri laterali ai bivi (V[2] e V[4]): ben diversi dal sentiero che continua e da quello da cui arrivi
    const laterale = (i) => {
      for (let t = 0; t < 40; t++) {
        const hl = r.intero(360);
        if (Math.abs(rel(hl - H[i])) < 60 || Math.abs(rel(hl - H[i - 1] - 180)) < 55) continue;
        const q = verso(V[i], hl, 250 + r.intero(100));
        if (fuori(q) || V.some((v) => v !== V[i] && dist(v, q) < 150)) continue;
        if (V.slice(1).some((v, j) => j + 1 !== i && j !== i && incrocia(V[j], v, V[i], q))) continue;
        return q;
      }
      return null;
    };
    const E1 = laterale(2), E2 = E1 && laterale(4);
    if (!E2 || incrocia(V[2], E1, V[4], E2)) continue;
    // i tratti come in 13-rete.js, così la carta si disegna con reteSvg
    const nums = new Set();
    const nuovo = () => { let n; do n = numeroSentiero(r); while (nums.has(n)); nums.add(n); return n; };
    const nP = nuovo(), cose = r.mescola(COSE);
    const tratto = (id, da, aa, pezzi, numero) => {
      const punti = [pezzi[0][0]];
      for (const [p, q] of pezzi) punti.push(...curvo(r, p, q));
      return { id, numero, da, a: aa, punti, lunghezza: lunghezza(punti), cose: [] };
    };
    const T = [
      tratto(0, 'P', 'B1', [[V[0], V[1]], [V[1], V[2]]], nP),
      tratto(1, 'B1', 'B2', [[V[2], V[3]], [V[3], V[4]]], nP),
      tratto(2, 'B2', 'F', [[V[4], V[5]], [V[5], V[6]]], nP),
      tratto(3, 'B1', 'E1', [[V[2], E1]], nuovo()),
      tratto(4, 'B2', 'E2', [[V[4], E2]], nuovo()),
    ];
    // il punto di riferimento è proprio dove il sentiero gira; le gambe: fin dove (frazione) e in che direzione
    for (let i = 0; i < 3; i++) {
      const tr = T[i], d1 = lunghezza([V[2 * i], ...tr.punti.slice(1, 6)]), t = d1 / tr.lunghezza;
      tr.cose = [{ ...cose[i], t, ...V[2 * i + 1] }];
      tr.gambe = [{ fino: t, h: H[2 * i] }, { fino: 1, h: H[2 * i + 1] }];
    }
    T[3].cose = [{ ...cose[3], t: 0.55, ...lungo(T[3], 0.55) }];
    T[4].cose = [{ ...cose[4], t: 0.55, ...lungo(T[4], 0.55) }];
    const mete = r.mescola(METE);
    return { tratti: T, nodi: { P, B1: V[2], B2: V[4], F: V[6], E1, E2 }, mete: { F: mete[0], E1: mete[1], E2: mete[2] } };
  }
  throw new Error('sentiero non trovato');
}

// opz.prova (era la prova finale della sezione 13 fino alla 0.15.x): si supera con almeno l'85% dei controlli e nessun bivio
// sbagliato; 3 stelle solo con tutto giusto.
export function avvia(el, api, opz = {}) {
  const prova = !!opz.prova;
  const r = casuale(), rete = creaSentiero(r), T = rete.tratti;
  const via = [T[0], T[1], T[2]], meta = rete.mete.F;
  let k = 0, s = 0, veloce = false, ultimaCosa = -1, errori = 0, timer = null;
  const controlli = []; // {x, y, pollice (null ai bivi), carta, cosa}
  let pollice = { ...rete.nodi.P };
  const posizione = () => lungo(via[k], Math.min(1, s / via[k].lunghezza));
  // la direzione del sentiero qui (per la vista): lisciata su ±40 m
  const direzione = () => {
    const L = via[k].lunghezza, p = lungo(via[k], Math.max(0, s - 40) / L), q = lungo(via[k], Math.min(L, s + 40) / L);
    return azimut(p, q);
  };
  // la direzione del tratto che stai facendo: cambia solo quando lasci un punto di riferimento o un bivio
  const hCorpo = () => via[k].gambe.find((g) => s <= g.fino * via[k].lunghezza + 0.5).h;
  // alla partenza guardi dalla macchina, non verso il sentiero: appena parti giri, e la carta con te
  const hInizio = via[0].gambe[0].h; // alla partenza guardi l'inizio del sentiero
  let psi = hInizio, sensore = false, zero = null, psiZero = 0, ultimoAlpha = null;
  let ramiOra = null, sceltaRamo = null; // al bivio: i sentieri nella vista e cosa fare quando se ne tocca uno
  let vis = hInizio; // la direzione disegnata per l'ago: va verso hCorpo un po' alla volta, così si vede girare
  const errore = () => rel(hCorpo() - hInizio + psi); // quanto è storta la carta

  el.innerHTML = `<div class="cm">
      <div class="quiz-testa"><span>Verso ${meta.icona} ${meta.nome}</span><span class="cm-conti">Bivi sbagliati: 0</span></div>
      <div class="cm-vista"></div>
      <p class="cm-msg" aria-live="polite"></p>
      <p class="centro"><button class="btn primario" id="cmVai">▶ Cammina</button> <button class="btn" id="cmVeloce">🐢 Piano</button></p>
      <div class="cm-carta-box"><svg class="cm-carta" viewBox="-12 -10 124 124" role="img" aria-label="La carta in mano, con il pollice e la bussola da pollice"><g class="cm-giro"></g></svg></div>
      <p class="centro cm-tasti"><button class="btn piccolo" data-g="-15" aria-label="Gira la carta a sinistra di 15 gradi">↺ 15°</button><button class="btn piccolo" data-g="-5" aria-label="Gira la carta a sinistra di 5 gradi">↺ 5°</button>
        <button class="btn piccolo" data-g="5" aria-label="Gira la carta a destra di 5 gradi">↻ 5°</button><button class="btn piccolo" data-g="15" aria-label="Gira la carta a destra di 15 gradi">↻ 15°</button></p>
      <p class="centro"><button class="btn piccolo" id="cmSensore">📱 Gira il telefono vero</button></p>
      <p class="msg avviso cm-piano" hidden>📱 Tieni il telefono in piano, schermo verso il cielo: inclinato il sensore sbaglia.</p>
      ${legendaNord({ vero: false, magnetico: false, righe: 'magnetico' })}
      <p class="hint cm-aiuto">Mentre cammini la carta resta ferma in mano. Quando a un punto di riferimento o a un bivio prendi la nuova direzione, giri tu e la carta con te: l'ago della bussola da pollice non è più parallelo alle righe blu (le linee del nord magnetico, come sulle carte da orienteering). Al punto successivo riorientala: girala (↺ ↻) finché l'ago è parallelo alle righe blu, con il rosso verso la N. Così il sentiero che fai va in alto e la carta è girata come quello che vedi.</p>
    </div>`;
  const $ = (q) => el.querySelector(q), svg = $('.cm-carta'), gGiro = $('.cm-giro');
  const fogliaRete = reteSvg(rete).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
  const meridiani = [0, 20, 40, 60, 80, 100].map((x) => `<line x1="${x}" y1="-2" x2="${x}" y2="110" stroke="#1f78c8" stroke-opacity=".45" stroke-width=".5"/>`).join('');

  // ---------------------------------------------------------------- la carta in mano
  let segno = ''; // dov'eri davvero, dopo una risposta
  const fisico = () => (sensore ? psi - psiZero : 0); // il giro fatto girando davvero il telefono
  const disegnaCarta = () => {
    const ruota = -hInizio + psi - fisico(), ago = hInizio - vis - psi; // l'ago, sulla carta: sullo schermo punta a −vis
    const px = pollice.x / 10, py = 100 - pollice.y / 10;
    gGiro.setAttribute('transform', `rotate(${ruota.toFixed(1)} 50 52)`);
    gGiro.innerHTML = `${fogliaRete}${meridiani}${segno}
      <g transform="translate(${px.toFixed(1)} ${py.toFixed(1)})" class="cm-pollice">
        <text y="2" font-size="7" text-anchor="middle">👍</text>
        <g transform="translate(0 9)"><circle r="5" fill="#ffffffdd" stroke="#555" stroke-width=".4"/>
          <g transform="rotate(${ago.toFixed(1)})"><path d="M0,-4.3 L1.2,0 L-1.2,0 Z" fill="#d32f2f"/><path d="M0,4.3 L1.2,0 L-1.2,0 Z" fill="#eee" stroke="#999" stroke-width=".2"/></g></g>
      </g>`;
  };
  // l'ago disegnato raggiunge un po' alla volta la direzione vera (al massimo 15° a passo)
  // mentre cammini l'ago segue le curve del sentiero: la direzione degli ultimi 30 m (dove stai andando adesso,
  // senza anticipare la svolta). Ai punti di riferimento e ai bivi si ferma sulla direzione del tratto (hCorpo),
  // quella su cui si controlla la carta.
  const direzioneQui = () => {
    const L = via[k].lunghezza, s1 = Math.max(s, 30), p = lungo(via[k], (s1 - 30) / L), q = lungo(via[k], Math.min(L, s1) / L);
    return dist(p, q) > 1 ? azimut(p, q) : hCorpo();
  };
  const avvicina = () => { const d = rel(direzioneQui() - vis); vis += Math.max(-15, Math.min(15, d)); };
  el.querySelectorAll('[data-g]').forEach((b) => (b.onclick = () => { psi = rel(psi + Number(b.dataset.g)); disegnaCarta(); }));

  // ---------------------------------------------------------------- il polso con il telefono vero
  // alpha cresce girando il telefono in senso antiorario; psi è in senso orario
  const su = (e) => {
    if (e.alpha == null) return;
    ultimoAlpha = e.alpha;
    if (!sensore || zero == null) return;
    psi = rel(psiZero - (e.alpha - zero));
    // il sensore misura bene solo con il telefono in piano
    const storto = Math.abs(e.beta || 0) > 35 || Math.abs(e.gamma || 0) > 35;
    $('.cm-piano').hidden = !storto;
    disegnaCarta();
    disegnaVista(ramiOra);
  };
  const chiedePermesso = window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission === 'function';
  let ascolto = false;
  const ascolta = () => { if (!ascolto) { addEventListener('deviceorientation', su); ascolto = true; } };
  const smetti = () => { removeEventListener('deviceorientation', su); ascolto = false; };
  $('#cmSensore').onclick = async () => {
    if (sensore) { // si torna ai tasti: la carta resta girata com'era rispetto alla stanza
      sensore = false;
      $('#cmSensore').textContent = '📱 Gira il telefono vero';
      $('.cm-tasti').hidden = false;
      $('.cm-piano').hidden = true;
      $('.cm-vista').classList.remove('oblo');
      disegnaCarta();
      disegnaVista(ramiOra);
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
    $('.cm-vista').classList.add('oblo');
    msg('Il telefono è la carta. Tienilo <b>in piano</b>, con lo schermo verso il cielo, e giralo come un volante appoggiato sul tavolo, <b>senza inclinarlo</b>. La vista del sentiero resta ferma come il sentiero vero: quando la carta è orientata, i sentieri vanno come nella vista. Se lo schermo si gira da solo, blocca la rotazione dello schermo.');
    disegnaCarta();
    disegnaVista(ramiOra);
  };

  // ---------------------------------------------------------------- la vista: il sentiero davanti
  const disegnaVista = (bivio = null) => {
    const h = direzione(), oblo = sensore;
    // con il telefono vero la vista è un oblò rotondo che gira al contrario del telefono: resta ferma nella stanza
    let s2 = oblo
      ? `<svg viewBox="0 -22 100 100" class="cm-vista-svg" role="img" aria-label="Il sentiero davanti a te">
        <defs><clipPath id="cmOblo"><circle cx="50" cy="28" r="49"/></clipPath></defs><g clip-path="url(#cmOblo)"><g transform="rotate(${(-fisico()).toFixed(1)} 50 28)">
        <rect x="-60" y="-140" width="220" height="158" fill="#cfe6f5"/><rect x="-60" y="18" width="220" height="150" fill="#b9d89a"/>`
      : `<svg viewBox="0 0 100 56" class="cm-vista-svg" role="img" aria-label="Il sentiero davanti a te">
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
    if (oblo) s2 += '</g></g><circle cx="50" cy="28" r="49" fill="none" stroke="#26241f" stroke-width="1.2"/>';
    $('.cm-vista').innerHTML = s2 + '</svg>';
  };

  // ---------------------------------------------------------------- frasi della risposta
  const msg = (t) => ($('.cm-msg').innerHTML = t);
  const fraseCarta = (e) => {
    if (Math.abs(e) <= CARTA_OK) return '✅ carta orientata';
    const q = Math.abs(e) > 150 ? 'tutta girata (sottosopra)' : `storta di circa ${Math.round(Math.abs(e) / 5) * 5}°`;
    return `❌ carta ${q}: guarda l'ago e le righe blu`;
  };

  // ---------------------------------------------------------------- il cammino
  const tasto = $('#cmVai');
  const ferma = () => { clearInterval(timer); timer = null; };
  let partito = false;
  const parti = () => {
    if (timer) return;
    // prima di partire: la carta va orientata (è il primo controllo)
    if (!partito) {
      const err = errore(), ok = Math.abs(err) <= CARTA_OK;
      if (!controlli.length) controlli.push({ ...rete.nodi.P, pollice: null, carta: ok, cosa: 'la partenza' });
      if (!ok) return msg(`${fraseCarta(err)}. Prima di partire orienta la carta: girala finché l'ago è parallelo alle righe blu, con il rosso verso la N. Il sentiero che vedi davanti deve andare in alto anche sulla carta. Poi premi di nuovo ▶ Cammina.`);
      partito = true;
    }
    segno = '';
    disegnaCarta();
    tasto.hidden = true;
    msg('Cammini…');
    timer = setInterval(passo, TICK);
  };
  // al punto di riferimento: si orienta la carta e si tocca dove si è
  let aspettaPollice = null;
  const fermatiA = (c) => {
    ferma();
    aspettaPollice = c;
    msg(`${c.frase} ${c.icona}. <b>Fermati</b>: riorienta la carta e tocca la carta dove sei (il pollice 👍).`);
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
    avvicina();
    disegnaVista();
    disegnaCarta();
    for (let i = 0; i < tr.cose.length; i++) {
      const c = tr.cose[i], id = k * 10 + i;
      if (s >= c.t * L && ultimaCosa < id) {
        ultimaCosa = id;
        s = c.t * L;
        vis = hCorpo();
        disegnaVista();
        disegnaCarta();
        return fermatiA(c);
      }
    }
    if (s < L) return;
    if (k === via.length - 1) return arrivo();
    bivio();
  }

  function bivio() {
    ferma();
    vis = hCorpo();
    disegnaCarta();
    // i sentieri nella vista rispetto alla direzione del tratto: così con la carta orientata vanno come sulla carta
    const nodo = via[k].a, usciti = T.filter((x) => x.da === nodo), h = hCorpo();
    const rami = r.mescola(usciti).map((t) => ({ t, a: rel(azimut(lungo(t, 0), lungo(t, 0.3)) - h) })).sort((x, y) => x.a - y.a);
    ramiOra = rami;
    msg('Sei a un <b>bivio</b>. Riorienta la carta: quando è orientata, i sentieri sulla carta vanno come quelli che vedi. Poi tocca nella vista il sentiero da prendere.');
    disegnaVista(rami);
    let primo = true;
    sceltaRamo = (i) => {
        const scelto = rami[i].t, err = errore();
        if (primo) { controlli.push({ ...posizione(), pollice: null, carta: Math.abs(err) <= CARTA_OK, cosa: 'il bivio' }); primo = false; }
        if (scelto === via[k + 1]) {
          pollice = { ...posizione() };
          k++;
          s = 0;
          ramiOra = null;
          sceltaRamo = null;
          msg(`✅ Sentiero giusto · ${fraseCarta(err)}. Ora giri sul sentiero nuovo, e la carta con te: guarda l'ago.`);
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
  }
  const vista = $('.cm-vista');
  vista.addEventListener('click', (e) => { const g = e.target.closest('.cm-ramo'); if (g && sceltaRamo) sceltaRamo(Number(g.dataset.r)); });
  vista.addEventListener('keydown', (e) => {
    const g = e.target.closest('.cm-ramo');
    if (g && sceltaRamo && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); sceltaRamo(Number(g.dataset.r)); }
  });

  function arrivo() {
    ferma();
    smetti();
    const n = controlli.reduce((t, c) => t + 1 + (c.pollice !== null), 0);
    const giusti = controlli.reduce((t, c) => t + c.carta + (c.pollice === true), 0), pc = Math.round((100 * giusti) / n);
    const stelle = prova
      ? (errori ? 0 : pc === 100 ? 3 : pc >= 92 ? 2 : pc >= 85 ? 1 : 0)
      : pc >= 90 && !errori ? 3 : pc >= 75 && errori <= 1 ? 2 : pc >= 60 ? 1 : 0;
    const bene = (c) => c.carta && c.pollice !== false;
    const segni = controlli.map((c) => `<text x="${(c.x / 10).toFixed(1)}" y="${(100 - c.y / 10 + 1.5).toFixed(1)}" font-size="4.5" text-anchor="middle">${bene(c) ? '✅' : '❌'}</text>`).join('');
    el.innerHTML = `<div class="cm"><div class="msg ${stelle ? 'bene' : 'avviso'}"><b>${meta.icona} Arrivato ${a(meta.nome)}!</b> Controlli giusti: <b>${pc}%</b> (${giusti} su ${n}) · bivi sbagliati: ${errori}.</div>
      <div class="carta-box">${reteSvg(rete).replace('</svg>', `${segni}</svg>`)}</div>
      <ul class="hint">${controlli.map((c) => `<li>${c.cosa}: ${c.pollice === null ? '' : `pollice ${c.pollice ? '✓' : '✗ lontano'} · `}carta ${c.carta ? '✓ orientata' : '✗ storta'}</li>`).join('')}</ul>
      <p class="centro"><button class="btn primario" id="cmFine">Avanti →</button></p></div>`;
    $('#cmFine').onclick = () => api.fine({ stelle, superato: stelle > 0, messaggio: `Controlli giusti ${pc}%, bivi sbagliati ${errori}.${stelle ? '' : prova ? ' Per la prova servono almeno l\'85% e nessun bivio sbagliato.' : ' Serve almeno il 60%.'}` });
  }

  // per i test automatici: quanto è storta la carta, dove sei sullo schermo, quale sentiero è giusto al bivio
  if (window.__TRIANGOLA_TEST) window.__TRIANGOLA_TEST.cm = {
    errore,
    schermo: () => { const p = posizione(), pt = svg.createSVGPoint(); pt.x = p.x / 10; pt.y = 100 - p.y / 10; const q = pt.matrixTransform(gGiro.getScreenCTM()); return { x: q.x, y: q.y }; },
    // al bivio: per ogni sentiero, l'angolo sulla carta (sullo schermo, 0 = in alto) e quello nella vista
    // al bivio: per ogni sentiero, l'angolo sullo schermo sulla carta e nella vista (la vista gira con il sensore)
    rami: () => (ramiOra || []).map((x) => {
      const sch = (q) => { const pt = svg.createSVGPoint(); pt.x = q.x / 10; pt.y = 100 - q.y / 10; return pt.matrixTransform(gGiro.getScreenCTM()); };
      const p0 = sch(lungo(x.t, 0)), p1 = sch(lungo(x.t, 0.3));
      return { carta: (Math.atan2(p1.x - p0.x, p0.y - p1.y) * 180) / Math.PI, vista: rel(x.a - fisico()) };
    }),
    ramoGiusto: () => (ramiOra ? ramiOra.findIndex((x) => x.t === via[k + 1]) : -1),
  };
  tasto.onclick = parti;
  $('#cmVeloce').onclick = () => { veloce = !veloce; $('#cmVeloce').textContent = veloce ? '🐇 Svelto' : '🐢 Piano'; };
  disegnaCarta();
  disegnaVista();
  msg(`Sei al parcheggio 🅿️, davanti all'inizio del sentiero (lo vedi qui sopra), con il pollice sul parcheggio. La carta ce l'hai con il nord in alto: <b>non è orientata</b>. Prima di partire <b>orientala</b> (↺ ↻ o il telefono vero) finché l'ago è parallelo ai meridiani: il sentiero davanti a te va in alto anche sulla carta. Vai ${a(meta.nome)} ${meta.icona}: quando la carta è orientata, premi ▶ Cammina. Ti fermi a ogni punto di riferimento e a ogni bivio: lì riorienta la carta.`);
}
