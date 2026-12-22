// I tre nord delle carte vere (dalla sezione 11 in poi; spiegati nella 12).
// Sulle carte vere il nord è in alto e il reticolo (le righe blu, il «nord della rete») è girato di pochi gradi
// rispetto al nord vero: è la CONVERGENZA. La bussola segna il nord magnetico: la DECLINAZIONE.
//   C  convergenza: dov'è il nord vero ★ rispetto al nord della rete (gradi, + = est, in senso orario)
//   D  declinazione: dov'è il nord magnetico rispetto al nord vero (+ = est)
//   G = C + D: dov'è il nord magnetico rispetto al nord della rete, l'ANGOLO RETE–MAGNETICO.
// Dalla carta alla bussola: azimut della bussola = angolo sulla rete − G (G est si toglie, ovest si aggiunge).
// Dalla bussola alla carta: + G.
// Nei campi e nei bivi C è campo.X (la freccia del nord, a X gradi dal lato alto della griglia).
//
// Colori, uguali in tutti i disegni: blu = rete, rosso ★ = nord vero, viola tratteggiato = nord magnetico.
//
//   convergenza(r), declinazione(r, {vera})   numeri a caso: 1–3°; 4–10° (esagerata, apposta) o 2–4° est (come in Italia)
//   nomeAngolo(g)        «5° est», «3° ovest», «0°»
//   scheminoSvg(C, D)    lo schemino del margine, con gli angoli ingranditi e i numeri veri
//   notaNord(modo, C, D) la riga sotto la carta: modo 0 = niente da correggere, 1 = l'angolo rete–magnetico già
//                        pronto, 2 = lo schemino da leggere (G lo trovi tu)
//   legendaNord({vero, magnetico})  la legenda dei colori

export const ROSSO = '#c62828', BLU = '#1f78c8', VIOLA = '#7b1fa2';

export const convergenza = (r) => [-1, 1][r.intero(2)] * (1 + r.intero(3));
export const declinazione = (r, { vera = false } = {}) => (vera ? 2 + r.intero(3) : [-1, 1][r.intero(2)] * (4 + r.intero(7)));
export const lato = (g) => (g > 0 ? 'est' : 'ovest');
export const nomeAngolo = (g) => (g ? `${Math.abs(g)}° ${lato(g)}` : '0°');

// Lo schemino del margine (come sulle carte IGM): tre frecce dallo stesso punto. Gli angoli sono disegnati più grandi,
// per vederli; i numeri (sotto le scritte: il nord vero rispetto alla rete, il magnetico rispetto al vero) sono quelli veri. lettere: {rete, vero, magnetico} al posto dei nomi (per i quiz).
export function scheminoSvg(C, D, { lettere = null, numeri = true } = {}) {
  // angoli ingranditi: la convergenza ×8 (al massimo 24°), la declinazione ×4 (al massimo 40°)
  const a = { rete: 0, vero: C * 8, magnetico: C * 8 + Math.max(-40, Math.min(40, D * 4)) };
  const R = 80, cx = 110, cy = 140;
  const punta = (ang, l) => ({ x: cx + Math.sin((ang * Math.PI) / 180) * l, y: cy - Math.cos((ang * Math.PI) / 180) * l });
  // le scritte: almeno 30° l'una dall'altra (si allargano dalla parte dove sono già)
  const ordine = Object.keys(a).sort((x, y) => a[x] - a[y]);
  const scritta = { ...a };
  const m = ordine[1];
  if (scritta[m] - scritta[ordine[0]] < 30) scritta[ordine[0]] = scritta[m] - 30;
  if (scritta[ordine[2]] - scritta[m] < 30) scritta[ordine[2]] = scritta[m] + 30;
  const freccia = (ang, colore, tratt, nome, angScritta = ang, numero = '') => {
    const p = punta(ang, R), t = punta(angScritta, R + 20);
    return `<line x1="${cx}" y1="${cy}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" stroke="${colore}" stroke-width="3" ${tratt ? 'stroke-dasharray="7 4"' : ''}/>`
      + `<g transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${ang})"><polygon points="0,-9 6,3 -6,3" fill="${colore}"/></g>`
      + `<text x="${t.x.toFixed(1)}" y="${(t.y + 5).toFixed(1)}" font-size="14" font-weight="700" text-anchor="middle" fill="${colore}" stroke="#fffdf7" stroke-width="4" paint-order="stroke">${nome}</text>`
      + (numero ? `<text x="${t.x.toFixed(1)}" y="${(t.y + 19).toFixed(1)}" font-size="12" font-weight="700" text-anchor="middle" fill="${colore}" stroke="#fffdf7" stroke-width="4" paint-order="stroke">${numero}</text>` : '');
  };
  const arco = (a0, a1, l, colore) => {
    if (Math.abs(a1 - a0) < 0.5) return '';
    const p0 = punta(a0, l), p1 = punta(a1, l);
    return `<path d="M${p0.x.toFixed(1)} ${p0.y.toFixed(1)} A${l} ${l} 0 0 ${a1 > a0 ? 1 : 0} ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}" fill="none" stroke="${colore}" stroke-width="1.6"/>`;
  };
  const L = lettere || { rete: 'NR', vero: '★ NV', magnetico: 'NM' };
  let s = `<svg viewBox="0 0 220 160" class="schemino-svg" role="img" aria-label="Lo schemino del margine: nord della rete, nord vero e nord magnetico" font-family="system-ui, sans-serif">`;
  s += `<rect x="1" y="1" width="218" height="158" rx="10" fill="#fffdf7" stroke="#e0d6c2"/>`;
  for (let x = 30; x < 220; x += 40) s += `<line x1="${x}" y1="6" x2="${x}" y2="154" stroke="${BLU}" stroke-opacity=".18"/>`;
  s += arco(a.rete, a.vero, 44, ROSSO);
  s += arco(a.vero, a.magnetico, 60, VIOLA);
  s += freccia(a.rete, BLU, false, L.rete, scritta.rete);
  s += freccia(a.vero, ROSSO, false, L.vero, scritta.vero, numeri ? `${Math.abs(C)}°` : '');
  s += freccia(a.magnetico, VIOLA, true, L.magnetico, scritta.magnetico, numeri ? `${Math.abs(D)}°` : '');
  return s + `<circle cx="${cx}" cy="${cy}" r="3.5" fill="#26241f"/></svg>`;
}

// Le parole dello schemino: come sono scritte a margine
export const scheminoTesto = (C, D) => `★ Nord vero: <b>${nomeAngolo(C)}</b> dal nord della rete · NM nord magnetico: <b>${nomeAngolo(D)}</b> dal nord vero`;

export function scheminoHtml(C, D) {
  return `<figure class="schemino">${scheminoSvg(C, D)}<figcaption>${scheminoTesto(C, D)}<br><span class="hint">Gli angoli sono disegnati più grandi, per vederli.</span></figcaption></figure>`;
}

// La riga (o lo schemino) che dice come correggere. verso: 'bussola' (dalla carta alla bussola) o 'carta'.
export function notaNord(modo, C, D, { verso = 'bussola', promemoria = false } = {}) {
  const G = C + D;
  if (modo === 0) return `<p class="nota-nord">📐 Angolo rete–magnetico <b>0°</b>: niente da correggere.</p>`;
  if (modo === 1) {
    const togli = (G > 0) === (verso === 'bussola');
    return `<p class="nota-nord">🧭 Angolo rete–magnetico: <b>${nomeAngolo(G)}</b>${!G ? ': niente da correggere' : promemoria ? ` (il nord magnetico è ${Math.abs(G)}° a ${lato(G)} delle righe blu). ${verso === 'bussola' ? 'Dalla carta alla bussola' : 'Dalla bussola alla carta'} si <b>${togli ? 'toglie' : 'aggiunge'}</b>` : ''}.</p>`;
  }
  return `<div class="nota-nord">${scheminoHtml(C, D)}<p>🧭 Leggi lo schemino del margine e trova tu l'<b>angolo rete–magnetico</b>: dalla stessa parte si sommano, da parti opposte si sottraggono.</p></div>`;
}

// La spiegazione del conto, per le risposte
export function spiegaG(C, D) {
  const G = C + D;
  if (!C) return `angolo rete–magnetico ${nomeAngolo(G)}`;
  return (C > 0) === (D > 0)
    ? `${Math.abs(C)}° ${lato(C)} + ${Math.abs(D)}° ${lato(D)} = angolo rete–magnetico <b>${nomeAngolo(G)}</b>`
    : `${Math.abs(C)}° ${lato(C)} e ${Math.abs(D)}° ${lato(D)}, da parti opposte: ${Math.max(Math.abs(C), Math.abs(D))} − ${Math.min(Math.abs(C), Math.abs(D))} = angolo rete–magnetico <b>${nomeAngolo(G)}</b>`;
}

export function legendaNord({ vero = true, magnetico = true, righe = 'rete' } = {}) {
  // righe: 'rete' (di solito), 'magnetico' (carte da orienteering), 'base' (le sezioni di base: il reticolo verso il nord)
  if (righe === 'base') return `<p class="legenda-nord"><span><i style="background:#8f8677"></i>righe grigie: la griglia della carta</span><span><i style="background:${ROSSO}"></i>freccia rossa: il nord</span></p>`;
  const v = [`<span><i style="background:${BLU}"></i>${righe === 'magnetico' ? 'righe blu: nord magnetico' : 'righe blu: il reticolo (nord della rete)'}</span>`];
  if (vero) v.push(`<span><i style="background:${ROSSO}"></i>★ nord vero</span>`);
  if (magnetico) v.push(`<span><i class="tratt" style="border-color:${VIOLA}"></i>nord magnetico</span>`);
  return `<p class="legenda-nord">${v.join('')}</p>`;
}

// Le sezioni di base (12 e 13, prima dei tre nord): niente declinazione né convergenza, ma la cartina può essere
// disegnata con la freccia del nord ruotata di X (come nelle sezioni 6–10). La correzione è X al posto dell'angolo
// rete–magnetico: dalla carta alla bussola si toglie X, dalla bussola alla carta si aggiunge X.
const tre = (g) => String(((Math.round(g) % 360) + 360) % 360).padStart(3, '0');
export const nomeCorr = (base, G) => (base ? `X = ${tre(G)}°` : nomeAngolo(G));
export const cosaCorr = (base) => (base ? 'la freccia del nord ruotata (X)' : "l'angolo rete–magnetico");
export function regola(base, verso) {
  if (base) return verso === 'bussola' ? 'si <b>toglie</b> X' : 'si <b>aggiunge</b> X';
  return verso === 'bussola' ? 'est si <b>toglie</b>, ovest si <b>aggiunge</b>' : 'est si <b>aggiunge</b>, ovest si <b>toglie</b>';
}
export const xBase = (r) => 10 + 5 * r.intero(69); // X da 10° a 350°, a passi di 5
// la riga sopra la carta, nelle sezioni di base
export function notaFreccia(X, verso = 'bussola') {
  if (!X) return `<p class="nota-nord">🧭 La freccia del nord punta in alto: niente da correggere.</p>`;
  return `<p class="nota-nord">⚠️ <b>Cartina disegnata</b>: la freccia del nord è ruotata, <b>X = ${tre(X)}°</b>. ${verso === 'bussola' ? 'Dalla carta alla bussola si <b>toglie</b> X' : 'Dalla bussola alla carta si <b>aggiunge</b> X'}.</p>`;
}

// I testi dei livelli della sezione 15 riusati nelle basi (13): le parole del clan diventano quelle delle sezioni 6–10.
// (La correzione è X, la freccia del nord ruotata; le righe sono quelle della griglia.)
const PAROLE_BASE = [
  [/l'angolo rete–magnetico non era corretto/g, 'X non era stato tolto'],
  [/est si <b>toglie<\/b>, ovest si <b>aggiunge<\/b>/g, 'si <b>toglie</b> X'],
  [/est si <b>aggiunge<\/b>, ovest si <b>toglie<\/b>/g, 'si <b>aggiunge</b> X'],
  [/est si toglie e ovest si aggiunge/g, 'X si toglie'],
  [/est si aggiunge e ovest si toglie/g, 'X si aggiunge'],
  [/(per|di) l'angolo rete–magnetico/g, '$1 X (la freccia del nord è ruotata)'],
  [/con l'angolo rete–magnetico di/g, 'con'],
  [/l'angolo rete–magnetico/g, 'X'],
  [/[Aa]ngolo rete–magnetico/g, 'X'],
  [/di angolo rete–magnetico/g, 'di X'],
  [/righe blu del reticolo/g, 'righe della griglia'],
  [/righe blu/g, 'righe della griglia'],
  [/sulla rete/g, 'sulla griglia'],
  [/rispetto al nord vero/g, 'rispetto al nord'],
  [/azimut magnetico/g, 'azimut'],
  [/nord magnetico/g, 'nord'],
];
export const perBase = (base, t) => (base ? PAROLE_BASE.reduce((s, [a, b]) => s.replace(a, b), t) : t);
