// Sezione 17 · Allenamento «Traccia l'azimut sulla carta» (da soli)
// La bussola usata come goniometro sulla carta (nord in alto): il contrario della «bussola lungo il sentiero». Ti danno un azimut:
// All'inizio la bussola non è sulla carta (si vede tutta la carta): ce l'hai in mano, nella lente.
//   1. lo imposti all'indice, girando la ghiera;
//   2. «📌 Appoggia la bussola»: la appoggi sulla carta con il bordo posteriore della linea di direzione sul punto dove sei (il perno 📌)
//      e giri TUTTA la bussola intorno al perno finché le linee della capsula sono parallele alle righe blu del
//      reticolo, con la N della ghiera verso l'alto (il nord della carta);
//   3. la freccia di direzione ora segue l'azimut: tocchi il luogo (A, B, C…) dove arriva.
// L'ago non conta: qui la bussola fa da goniometro. La carta è appoggiata come capita, NON orientata: il nord
// magnetico (dove punta l'ago; st.nordVero, il nome è rimasto) è girato di 40°–320° rispetto al nord della carta, così
// l'ago non finisce mai nella casa quando la bussola è messa bene. Mettere l'ago nella casa sarebbe un errore (lo si
// fa solo se prima si è orientata la carta).
// Dalla 4ª domanda c'è l'angolo rete–magnetico G (motore/nord.js; qui il parametro D di giocaCarta): l'azimut l'hai
// misurato sul posto con la bussola (magnetico); sulla carta si traccia l'angolo sulla rete: est si aggiunge, ovest si
// toglie. Nella 4ª G è scritto, nella 5ª c'è lo schemino del margine.
// 5 domande, se ne superano con 4 giuste. Ogni domanda: ghiera entro 2°, linee parallele entro 3°, luogo giusto.
//
// Angoli in senso orario, 0 = in alto (nord della carta). g = lettura all'indice; B = dove punta la freccia di
// direzione sulla carta. La N della ghiera sta a B − g: è in alto quando B = g.

import { casuale } from '../motore/caso.js';
import { creaTerritorio, cartaSvg } from '../motore/carta.js';
import { bussolaSvg, scarto, lenteSvg, dritta, VERDE_DRITTA, lenteConScritta, rigaLuce, segnaDritta, collegaLuce } from '../motore/bussola.js';
import { eseguiQuiz } from '../motore/quiz.js';
import { convergenza, declinazione, notaNord, legendaNord, nomeAngolo, nomeCorr, perBase, notaFreccia, xBase } from '../motore/nord.js';

const K = 1000 / 25000;          // mm di carta per metro (carta intera 1:25.000, 100 mm)
const S = 0.21;                  // la bussola sulla carta: 208 unità × 0,21 ≈ 44 mm
const PERNO_Y = 88;              // il perno, in unità della bussola: in fondo alla linea di direzione
const maiuscola = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const LETTERE = ['A', 'B', 'C', 'D', 'E', 'F'];
const norm = (g) => ((Math.round(g) % 360) + 360) % 360;
const tre = (g) => String(norm(g)).padStart(3, '0');
const rel = (g) => ((((g + 540) % 360) + 360) % 360) - 180;
const f = (v) => v.toFixed(2);
// «la chiesa» → «dalla chiesa», «alla chiesa»; «il ponte» → «dal ponte», «al ponte»; «l'…» → «dall'…», «all'…»
const da = (n) => n.replace(/^il /, 'dal ').replace(/^la /, 'dalla ').replace(/^l'/, "dall'");
const a = (n) => n.replace(/^il /, 'al ').replace(/^la /, 'alla ').replace(/^l'/, "all'");
const azimut = (a, b) => norm((Math.atan2(b.x - a.x, b.y - a.y) * 180) / Math.PI);

// una domanda: il perno su un luogo, gli altri luoghi (almeno 3, ben separati) con una lettera; la meta è uno di loro
export function prepara(r) {
  for (let t = 0; t < 300; t++) {
    const terr = creaTerritorio(r), L = terr.luoghi.filter((l) => l.tipo !== 'lago');
    const perno = r.scegli(L);
    const altri = r.mescola(L.filter((l) => l !== perno && Math.hypot(l.x - perno.x, l.y - perno.y) > 450));
    // separati di almeno 25° visti dal perno
    const scelti = [];
    for (const l of altri) if (scelti.every((s) => Math.abs(rel(azimut(perno, s) - azimut(perno, l))) >= 25)) scelti.push(l);
    if (scelti.length < 3) continue;
    const mete = scelti.slice(0, 4).map((l, i) => ({ ...l, lettera: LETTERE[i], az: azimut(perno, l) }));
    // il nord vero rispetto alla carta (la carta non è orientata): lontano almeno 40° dal nord della carta
    const nordVero = 40 + 5 * r.intero(57);
    return { terr, perno, mete, meta: r.scegli(mete), g: 5 * r.intero(72), B: 5 * r.intero(72), su: false, nordVero };
  }
  throw new Error('carta non trovata');
}

// la scena: la carta, i meridiani, le lettere, il perno e la bussola girata di B intorno al perno
export function scena(st, { finale = false } = {}) {
  const { terr, perno, mete, g, B, su } = st, P = { x: perno.x * K, y: 100 - perno.y * K };
  // dritta: la N della ghiera (B − g) verso l'alto della carta (0°), esattamente
  const ok = !!su && !finale && dritta(B - g, 0);
  let carta = cartaSvg(terr, { scala: 25000 }).replace(/<\/svg>$/, '');
  // nelle basi (sezione 15) la cartina può essere disegnata con la freccia del nord ruotata di st.R
  if (st.R) carta = carta.replace('<g transform="translate(95 6)">', `<g transform="translate(95 6) rotate(${st.R})">`);
  // il reticolo: righe blu verso il nord della carta (nelle basi: le righe grigie della griglia)
  for (let x = 5; x < 100; x += 10) carta += `<line x1="${x}" y1="0" x2="${x}" y2="100" stroke="${st.base ? '#8f8677' : '#1f78c8'}" stroke-opacity=".5" stroke-width=".35"/>`;
  // il bordo della linea di direzione che continua sulla carta (la riga a matita), e la bussola: solo se è appoggiata
  if (su) carta += `<g transform="translate(${f(P.x)} ${f(P.y)}) rotate(${f(B)})"><line x1="0" y1="0" x2="0" y2="-150" stroke="#c9581f" stroke-width=".6" stroke-dasharray="2 1.4"/></g>`;
  // la bussola: il perno (in fondo alla linea di direzione) sta sul luogo dove sei
  const bus = bussolaSvg({ ago: rel(st.nordVero - B), ghiera: g, gradi: true, colori: { meridiane: ok ? VERDE_DRITTA : '#1f78c8' }, trasparente: true }).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
  if (su) carta += `<g transform="translate(${f(P.x)} ${f(P.y)}) rotate(${f(B)}) scale(${S}) translate(0 ${-PERNO_Y})">${bus}</g>`;
  // le lettere sopra la bussola, così non le copre mai
  let sopra = '';
  for (const m of mete) {
    const x = m.x * K, y = 100 - m.y * K, giusta = finale && m === st.meta;
    sopra += `<g><circle cx="${f(x)}" cy="${f(y)}" r="3.4" fill="${giusta ? '#2e7d32' : '#fff'}" stroke="${giusta ? '#2e7d32' : '#c62828'}" stroke-width=".7"/><text x="${f(x)}" y="${f(y + 1.6)}" font-size="4.4" font-weight="700" text-anchor="middle" fill="${giusta ? '#fff' : '#c62828'}">${m.lettera}</text></g>`;
  }
  carta += sopra;
  carta += `<circle cx="${f(P.x)}" cy="${f(P.y)}" r="1.3" fill="#26241f" stroke="#fff" stroke-width=".4"/><text x="${f(P.x)}" y="${f(P.y - 2)}" font-size="4" text-anchor="middle">📌</text>`;
  const svg = carta + '</svg>';
  // la bussola in mano (non ancora appoggiata): nella lente, dritta, per impostare l'indice
  if (!su) return { svg, dritta: false, lente: bussolaSvg({ ago: rel(st.nordVero), ghiera: g, gradi: true, colori: { meridiane: '#1f78c8' } }).replace(/viewBox="[^"]*"/, 'viewBox="-68 -43 136 136"') };
  // la lente: la capsula ingrandita, con la bussola dritta (così si legge l'indice e si vedono le linee e i meridiani)
  const rad = (B * Math.PI) / 180, d = (25 - PERNO_Y) * S; // il centro della capsula, lungo la linea di direzione
  const cx = P.x - d * Math.sin(rad), cy = P.y + d * Math.cos(rad);
  const dentro = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
  const lente = `<svg viewBox="-14 -14 28 28" aria-hidden="true"><g transform="rotate(${f(-B)}) translate(${f(-cx)} ${f(-cy)})">${dentro}</g></svg>`;
  return { svg, lente, dritta: ok };
}

// La carta con la bussola sul perno: la usano «Traccia l'azimut sulla carta» e «Che cima è quella?».
// st = prepara(r) (con st.g, la ghiera); D, mag = declinazione e azimut magnetico; rispondi(giusto, spiega).
// ghieraSbagliata(g): se c'è, spiega l'errore quando all'indice non c'è l'azimut giusto.
// D qui è l'angolo rete–magnetico (G). nota: l'HTML con l'angolo o lo schemino, sopra la carta.
export function giocaCarta(corpo, st, { D = 0, mag = st.meta.az, rispondi, ghieraSbagliata = null, nota = '', base = false }) {
  const m = st.meta, nomeD = nomeCorr(base, D);
    corpo.innerHTML = `${nota}<div class="orienta-box perno-box"></div>${legendaNord({ vero: false, magnetico: !base, righe: base ? 'base' : 'rete' })}
      <div class="lungo-sotto">${lenteConScritta()}
      <div class="orienta-comandi">
        <div><b>Ghiera</b> <button class="btn piccolo" data-g="-10" aria-label="Ghiera meno 10 gradi">⟲ 10°</button><button class="btn piccolo" data-g="-1" aria-label="Ghiera meno 1 grado">⟲ 1°</button><button class="btn piccolo" data-g="1" aria-label="Ghiera più 1 grado">1° ⟳</button><button class="btn piccolo" data-g="10" aria-label="Ghiera più 10 gradi">10° ⟳</button></div>
        <div><b>Bussola sul perno</b> <button class="btn piccolo" data-b="-45" aria-label="Bussola meno 45 gradi">⟲ 45°</button><button class="btn piccolo" data-b="-10" aria-label="Bussola meno 10 gradi">⟲ 10°</button><button class="btn piccolo" data-b="-1" aria-label="Bussola meno 1 grado">⟲ 1°</button><button class="btn piccolo" data-b="1" aria-label="Bussola più 1 grado">1° ⟳</button><button class="btn piccolo" data-b="10" aria-label="Bussola più 10 gradi">10° ⟳</button><button class="btn piccolo" data-b="45" aria-label="Bussola più 45 gradi">45° ⟳</button></div>
        <div><button class="btn piccolo primario" id="appoggia">📌 Appoggia la bussola</button></div>
      </div></div>
      <div class="lente-box" aria-hidden="true"></div>
      <p class="centro">Arrivi a: ${st.mete.map((x) => `<button class="btn" data-m="${x.lettera}">${x.lettera}</button>`).join(' ')}</p>
      ${rigaLuce()}
      <p class="hint centro">La 🔍 lente rotonda ingrandisce la capsula, con la bussola dritta; quella lunga è sopra l'indice e fa leggere il grado esatto della ghiera.</p>`;
    const box = corpo.querySelector('.perno-box'), lenteBox = corpo.querySelector('.lente-lungo');
    const mostra = (sc) => { box.innerHTML = sc.svg; lenteBox.innerHTML = sc.lente; segnaDritta(corpo, sc.dritta); };
    const appoggia = corpo.querySelector('#appoggia');
    const disegna = () => {
      mostra(scena(st));
      corpo.querySelector('.lente-box').innerHTML = lenteSvg(st.g); // la lente sull'indice: il grado esatto
      appoggia.textContent = st.su ? '↩︎ Togli la bussola' : '📌 Appoggia la bussola';
      appoggia.classList.toggle('primario', !st.su);
      corpo.querySelectorAll('[data-b]').forEach((x) => (x.disabled = !st.su));
    };
    appoggia.onclick = () => { st.su = !st.su; disegna(); };
    collegaLuce(corpo, disegna);
    corpo.querySelectorAll('[data-g]').forEach((b) => (b.onclick = () => { st.g = norm(st.g + Number(b.dataset.g)); disegna(); }));
    corpo.querySelectorAll('[data-b]').forEach((b) => (b.onclick = () => { st.B = norm(st.B + Number(b.dataset.b)); disegna(); }));
    disegna();
    // per i test automatici
    if (window.__TRIANGOLA_TEST) window.__TRIANGOLA_TEST.perno = { st, disegna, mag, D };
    corpo.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => {
      const scelta = st.mete.find((x) => x.lettera === b.dataset.m);
      const eG = scarto(st.g, m.az), eN = Math.abs(rel(st.B - st.g));
      let spiega;
      if (!st.su) spiega = 'La bussola non era appoggiata sulla carta: premi «📌 Appoggia la bussola» e girala sul perno.';
      else if (eG > 2 && ghieraSbagliata) spiega = ghieraSbagliata(st.g);
    else if (eG > 2 && D && scarto(st.g, mag) <= 2) spiega = `All'indice c'era l'azimut magnetico, ${tre(mag)}°. Sulla carta, con l'angolo rete–magnetico di ${nomeD}, è ${tre(mag)}° ${D > 0 ? '+' : '−'} ${Math.abs(D)}° = <b>${tre(m.az)}°</b>.`;
      else if (eG > 2) spiega = `All'indice c'era ${tre(st.g)}°, non ${tre(m.az)}°${D ? ` (${tre(mag)}° ${D > 0 ? '+' : '−'} ${Math.abs(D)}° di angolo rete–magnetico)` : ''}: prima si imposta l'azimut sulla ghiera.`;
      else if (eN > 3 && scarto(st.nordVero - st.B, -st.g) <= 8) spiega = `Hai messo l'ago nella casa: ma la carta non è orientata, e l'ago punta al nord magnetico, non al nord della carta. Qui l'ago non serve: le linee della capsula vanno parallele alle righe blu del reticolo, con la N della ghiera in alto.`;
      else if (eN > 150) spiega = 'La N della ghiera era in basso: le linee erano parallele, ma la freccia puntava dalla parte opposta. La N della ghiera va verso il nord della carta, in alto.';
      else if (eN > 3) spiega = `Le linee della capsula non erano parallele alle righe blu (storte di ${Math.round(eN)}°): gira la bussola sul perno finché lo sono, con la N in alto.`;
      else if (scelta !== m) spiega = `Bussola a posto! Ma la freccia di direzione (e la riga arancione) arrivava su ${m.lettera}, ${m.nome}.`;
      else spiega = `Giusto: con ${tre(m.az)}°${D ? ` (${tre(mag)}° ${D > 0 ? '+' : '−'} ${Math.abs(D)}°)` : ''} ${da(st.perno.nome)} si arriva ${a(m.nome)}.`;
      corpo.querySelectorAll('[data-m]').forEach((x) => { x.disabled = true; x.classList.toggle('giusta', x.dataset.m === m.lettera); });
      if (scelta !== m) b.classList.add('sbagliata');
      corpo.querySelectorAll('[data-g],[data-b]').forEach((x) => (x.disabled = true));
      mostra(scena(st, { finale: true }));
      appoggia.disabled = true;
      rispondi(st.su && eG <= 2 && eN <= 3 && scelta === m, perBase(base, spiega));
    }));
}

// le domande: 1–3 niente da correggere; 4 l'angolo rete–magnetico scritto; 5 lo schemino
export function nordDomanda(r, modo) {
  if (!modo) return { C: 0, Dd: 0, G: 0 };
  const C = convergenza(r), Dd = declinazione(r);
  return { C, Dd, G: C + Dd };
}

// nelle basi (sezione 15): domande 1–2 con il nord in alto; dalla 3ª la cartina ha la freccia del nord ruotata di X
// (come nelle sezioni 8–12): l'azimut vero va portato sulla griglia aggiungendo X. Qui X fa la parte di D.
export function nordBase(r, st, i) {
  if (i < 2) return { X: 0, D: 0, mag: st.meta.az };
  const X = xBase(r);
  st.R = X; st.base = true;
  return { X, D: X, mag: norm(st.meta.az - X) };
}

function domanda(r, i, base = false) {
  const st = prepara(r), m = st.meta, modo = base || i < 3 ? 0 : i - 2;
  if (base) st.base = true;
  const nb = base ? nordBase(r, st, i) : null;
  // dalla 4ª domanda: l'azimut misurato con la bussola è magnetico
  const { C, Dd, G } = nordDomanda(r, modo), D = base ? nb.D : G, mag = base ? nb.mag : norm(m.az - D);
  const chiede = base && nb.X
    ? `${maiuscola(da(st.perno.nome))} 📌 vai con azimut <b>${tre(mag)}°</b>. La cartina è disegnata con la freccia del nord ruotata, <b>X = ${tre(nb.X)}°</b>: sulla griglia <b>aggiungi X</b> (${tre(mag)}° + ${nb.X}°). Dove arrivi?`
    : modo
    ? `${maiuscola(da(st.perno.nome))} 📌, sul posto, con la bussola hai misurato <b>${tre(mag)}°</b> (azimut magnetico). Sulla carta si traccia l'angolo sulla rete: correggilo per l'angolo rete–magnetico.${modo === 1 ? ' Dalla bussola alla carta: est si <b>aggiunge</b>, ovest si <b>toglie</b>.' : ''} Dove arrivi?`
    : `${maiuscola(da(st.perno.nome))} 📌 vai con azimut <b>${tre(m.az)}°</b>: dove arrivi?`;
  return {
    testo: perBase(base, `${i === 0 ? '<b>1.</b> Con la bussola in mano (nella 🔍 lente) gira la ghiera finché all\'indice c\'è l\'azimut. <b>2.</b> Premi «📌 Appoggia la bussola»: si mette con il fondo della linea di direzione sul punto, fermata da un perno. Girala tutta intorno al perno finché le linee della capsula sono parallele alle righe blu del reticolo, con la <b>N della ghiera in alto</b>. <b>3.</b> Tocca la lettera dove arriva la freccia di direzione.<br><b>⚠️ L\'ago qui non serve:</b> la carta non è orientata, è appoggiata come capita. <b>Non mettere l\'ago nella casa</b>: conta solo la N della ghiera verso il nord della carta. (L\'ago finisce nella casa da solo solo se prima hai orientato la carta.) ' : ''}${chiede}`),
    disegna: (corpo, rispondi) => giocaCarta(corpo, st, { D, mag, rispondi, base, nota: base ? notaFreccia(nb.X, 'carta') : modo ? notaNord(modo, C, Dd, { verso: 'carta' }) : '' }),
  };
}

// base: true = la sezione 15 (le basi): due domande con il nord in alto, tre con la freccia del nord ruotata di X
export function avvia(el, api, { base = false } = {}) {
  const r = casuale();
  eseguiQuiz(el, api, { domande: Array.from({ length: 5 }, (_, i) => domanda(r, i, base)), minimo: 4 });
}
