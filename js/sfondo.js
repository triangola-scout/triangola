// Lo sfondo della pagina iniziale: una grande bussola di carta disegnata a mano, un po' storta, con il tratto
// marrone scuro e trasparente delle nostre isoipse; l'ago rosso oscilla piano, di continuo. Sotto, un sentiero
// tratteggiato che «cammina». Solo decorazione: niente clic, niente testo, nascosto ai lettori di schermo.
// Animazioni in CSS: si fermano con «riduci movimento» e quando la pagina non si vede; la bussola dei livelli non
// c'entra (resta super reattiva).

const CX = 200, CY = 430, R = 165; // centro e raggio della bussola, nel disegno 400 × 800 (un telefono in piedi)

// tacche ogni 5°, più lunghe ogni 10° e ogni 30°
function tacche() {
  let d = '';
  for (let g = 0; g < 360; g += 5) {
    const lunga = g % 30 === 0 ? 16 : g % 10 === 0 ? 10 : 6;
    const a = ((g - 90) * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
    const r1 = R - 4, r2 = R - 4 - lunga;
    d += `M${(CX + r1 * c).toFixed(1)} ${(CY + r1 * s).toFixed(1)}L${(CX + r2 * c).toFixed(1)} ${(CY + r2 * s).toFixed(1)}`;
  }
  return d;
}

// la rosa dei venti: 4 punte lunghe e 4 corte, solo il contorno
function rosa() {
  const punta = (g, lun, lar) => {
    const a = ((g - 90) * Math.PI) / 180, p = (x) => ((x - 90) * Math.PI) / 180;
    const x = CX + lun * Math.cos(a), y = CY + lun * Math.sin(a);
    const l1 = p(g - 45), l2 = p(g + 45);
    return `M${CX + lar * Math.cos(l1)} ${CY + lar * Math.sin(l1)}L${x} ${y}L${CX + lar * Math.cos(l2)} ${CY + lar * Math.sin(l2)}`;
  };
  let d = '';
  for (const g of [0, 90, 180, 270]) d += punta(g, R - 40, 22);
  for (const g of [45, 135, 225, 315]) d += punta(g, R - 78, 14);
  return d;
}

const lettere = () =>
  [['N', 0], ['E', 90], ['S', 180], ['O', 270]]
    .map(([t, g]) => {
      const a = ((g - 90) * Math.PI) / 180, r = R - 30;
      return `<text x="${(CX + r * Math.cos(a)).toFixed(1)}" y="${(CY + r * Math.sin(a) + 8).toFixed(1)}" text-anchor="middle" transform="rotate(${g} ${(CX + r * Math.cos(a)).toFixed(1)} ${(CY + r * Math.sin(a)).toFixed(1)})">${t}</text>`;
    })
    .join('');

// appunti a matita: posti dove possono comparire [x, y, rotazione] nel disegno 400 × 800, e cosa ci si scrive
// (niente frasi, solo numeri da carta). Si scrivono una lettera alla volta, restano un po', spariscono; poi ne
// compare un altro, altrove.
const POSTI_APPUNTI = [
  [22, 210, -8], [236, 150, 6], [40, 250, 4], [300, 270, -5], [18, 570, -4],
  [250, 600, 7], [40, 640, 5], [200, 676, -4], [170, 104, -3], [270, 470, 3], [30, 420, -6],
];
const APPUNTI = [
  '100 m', 'Az 245°', '1:25 000', '+120 m', '4 cm = 1 km', '90°', '15′ + 15′ = 30′', 'D 3° E', '065° → 245°',
  '350 m', 'Δh 75 m', '1 h 20′', '2,4 km', 'Az 112°', '180° + 65°', '−40 m', '6 cm', 'N.M.', '1:50 000', '12°',
];

function disegno() {
  return `
  <svg class="sf-carta" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
    <defs>
      <filter id="sf-mano" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7"/>
        <feDisplacementMap in="SourceGraphic" scale="3.2"/>
      </filter>
    </defs>
    <!-- appunti a matita sparsi, come i conti che si fanno sulla carta -->
    <g class="sf-appunti"></g>
    <!-- i sentieri, sotto la bussola: li disegna e li rifà viaggiare sentieri() -->
    <g class="sf-sentieri"></g>
    <g transform="rotate(-13 ${CX} ${CY})">
      <g class="sf-bussola" filter="url(#sf-mano)">
        <circle cx="${CX}" cy="${CY}" r="${R + 10}"/>
        <circle cx="${CX}" cy="${CY}" r="${R}"/>
        <circle cx="${CX}" cy="${CY}" r="${R - 58}" stroke-dasharray="3 5"/>
        <path d="${tacche()}"/>
        <path d="${rosa()}"/>
        <circle cx="${CX}" cy="${CY}" r="10"/>
        <g class="sf-lettere">${lettere()}</g>
      </g>
      <g class="sf-ago-perno" transform="translate(${CX} ${CY})">
        <g class="sf-ago">
          <path class="sf-ago-nord" d="M0 -${R - 50} L 11 0 L -11 0 Z"/>
          <path class="sf-ago-sud" d="M0 ${R - 50} L 11 0 L -11 0 Z"/>
          <circle r="5"/>
        </g>
      </g>
    </g>
  </svg>
  <!-- la freccia del nord, come sulle carte: sul bordo sinistro del contenitore della pagina (la mette misura()) -->
  <svg class="sf-nord-box" viewBox="-20 -70 40 90" aria-hidden="true" focusable="false">
    <g class="sf-nord">
      <path class="sf-nord-freccia" d="M0 -46 L12 10 L0 2 L-12 10 Z"/>
      <path class="sf-nord-mezza" d="M0 -46 L0 2 L-12 10 Z"/>
      <text x="0" y="-54" text-anchor="middle">N</text>
    </g>
  </svg>`;
}

// ---------------------------------------------------------------- i sentieri «snake»
// Ogni sentiero entra da destra e si disegna un passo alla volta (la testa avanza, con un puntino che cammina),
// fa qualche curva ed esce a sinistra. Dietro non si cancella: quando la testa è uscita, il sentiero intero sfuma,
// e ne parte uno nuovo, con un percorso diverso. Due sentieri, sfasati, con viaggi diversi ogni volta.
const W = 400, H = 800, ALTO = 110, BASSO = 660;
const caso = (a, b) => a + Math.random() * (b - a);

// un viaggio da destra a sinistra: punti a caso, sempre verso sinistra, poi una curva morbida che li unisce
function viaggio() {
  const n = 4 + Math.floor(Math.random() * 3);
  // restano nella fascia ALTO–BASSO: dentro lo schermo, mai sotto il fondo della pagina (le curve di Bézier possono
  // uscire un po' dai punti: per questo la fascia è più stretta del disegno)
  const tieni = (y) => Math.min(BASSO, Math.max(ALTO, y));
  const pts = [[W + 30, caso(ALTO, BASSO)]];
  for (let i = 1; i < n; i++) {
    const x = W + 30 - ((W + 60) * i) / n + caso(-25, 25);
    pts.push([x, tieni(pts[i - 1][1] + caso(-200, 200))]);
  }
  pts.push([-30, tieni(pts[n - 1][1] + caso(-140, 140))]);
  // Catmull-Rom → curve di Bézier
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)},${c2[0].toFixed(1)} ${c2[1].toFixed(1)},${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

// le tappe lungo il sentiero: un segno da carta e un nome; una è la meta, con la X
const POSTI = [
  ['rifugio', 'Rifugio Aquila'], ['rifugio', 'Baita dei Pini'], ['rifugio', 'Malga Alta'], ['rifugio', 'Capanna Scout'],
  ['fonte', 'Fonte Fredda'], ['fonte', 'Sorgente'], ['fonte', 'Lago Verde'],
  ['vetta', 'Monte Corvo'], ['vetta', 'Colle del Vento'], ['vetta', 'Passo del Lupo'],
  ['bivio', 'Bivio'], ['bivio', 'Croce'], ['bivio', 'Pian dei Larici'], ['bivio', 'Ponte'],
];
const SEGNO = {
  rifugio: 'M-7 6h14v-8l-7-6-7 6z',
  fonte: 'M0 -7a7 7 0 1 0 0.01 0z',
  vetta: 'M0 -9l8 14h-16z',
  bivio: 'M0 -4a4 4 0 1 0 0.01 0z',
  meta: 'M-7 -7l14 14M7 -7l-14 14',
};

function svgEl(tag, attr) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const k in attr) e.setAttribute(k, attr[k]);
  return e;
}

function sentiero(gruppo, k, ritardo) {
  const fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const g = svgEl('g', { class: `sf-sentiero-g sf-s${k}` });
  const mask = svgEl('mask', { id: `sf-m${k}`, maskUnits: 'userSpaceOnUse', x: -60, y: -60, width: W + 120, height: H + 120 });
  const rivela = svgEl('path', { fill: 'none', stroke: '#fff', 'stroke-width': 14, 'stroke-linecap': 'round' });
  mask.append(rivela);
  const linea = svgEl('path', { class: 'sf-sentiero', mask: `url(#sf-m${k})` });
  const testa = svgEl('circle', { class: 'sf-testa', r: 4.5 });
  const tappe = svgEl('g', { class: 'sf-tappe' });
  g.append(mask, linea, tappe, testa);
  gruppo.append(g);

  const giro = () => {
    if (!g.isConnected) return;
    const d = viaggio();
    rivela.setAttribute('d', d);
    linea.setAttribute('d', d);
    // lunghezze vere (non pathLength: su alcuni browser i tratteggi ne tengono conto male)
    const L = linea.getTotalLength();
    // 2–3 tappe a caso lungo il sentiero (lontane dai bordi), nomi tutti diversi; una è la meta con la X
    tappe.replaceChildren();
    const posti = [...POSTI].sort(() => Math.random() - 0.5);
    const quante = 2 + Math.floor(Math.random() * 2), meta = Math.floor(Math.random() * quante);
    const dove = [];
    for (let i = 0; i < quante; i++) {
      const f = (i + 1) / (quante + 1) + caso(-0.06, 0.06), p = linea.getPointAtLength(L * f);
      if (p.x < 45 || p.x > W - 45 || p.y < ALTO - 20 || p.y > BASSO + 20) continue; // ai bordi lo schermo taglia
      const [tipo, nome] = i === meta ? ['meta', posti[i][1]] : posti[i];
      const t = svgEl('g', { class: `sf-tappa sf-${tipo}`, transform: `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})` });
      t.append(svgEl('path', { d: SEGNO[tipo] }));
      const aSinistra = p.x > W / 2; // il nome va verso il centro, così non esce dallo schermo
      const scritta = svgEl('text', { x: aSinistra ? -12 : 12, y: -10, 'text-anchor': aSinistra ? 'end' : 'start' });
      scritta.textContent = nome;
      t.append(scritta);
      tappe.append(t);
      dove.push([f, t]);
    }
    if (fermo) { testa.style.display = 'none'; dove.forEach(([, t]) => t.classList.add('vista')); return; } // tutto fermo e intero
    rivela.style.strokeDasharray = `${L} ${L}`;
    const dur = caso(9000, 14000);
    g.getAnimations().forEach((a) => a.cancel());
    const cammino = rivela.animate([{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { duration: dur, easing: 'linear', fill: 'forwards' });
    // il puntino sulla testa segue lo stesso tempo dell'animazione (si ferma con lei quando la pagina non si vede)
    testa.style.display = '';
    const segui = () => {
      if (cammino.playState === 'finished' || !g.isConnected) return;
      const k = (cammino.currentTime || 0) / dur;
      for (const [f, t] of dove) if (k >= f) t.classList.add('vista'); // la tappa compare quando la testa ci passa
      const p = linea.getPointAtLength(L * k);
      testa.setAttribute('cx', p.x.toFixed(1));
      testa.setAttribute('cy', p.y.toFixed(1));
      requestAnimationFrame(segui);
    };
    requestAnimationFrame(segui);
    cammino.onfinish = () => {
      // la testa è uscita a sinistra: il sentiero intero sfuma, poi ne parte un altro
      testa.style.display = 'none';
      const sfuma = g.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 900, delay: 500, easing: 'ease-in', fill: 'forwards' });
      sfuma.onfinish = () => setTimeout(() => { sfuma.cancel(); giro(); }, caso(400, 1800));
    };
  };
  setTimeout(giro, ritardo);
}

function appunti(gruppo) {
  const fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const occupati = new Set();
  const scrivi = (k) => {
    if (!gruppo.isConnected) return;
    const liberi = POSTI_APPUNTI.map((_, i) => i).filter((i) => !occupati.has(i));
    const i = liberi[Math.floor(Math.random() * liberi.length)];
    occupati.add(i);
    const [x, y, r] = POSTI_APPUNTI[i], testo = APPUNTI[Math.floor(Math.random() * APPUNTI.length)];
    const t = svgEl('text', { x, y, transform: `rotate(${r} ${x} ${y})` });
    gruppo.append(t);
    if (fermo) { t.textContent = testo; return; } // fermo: scritto tutto subito, e resta
    let n = 0;
    const lettera = () => {
      t.textContent = testo.slice(0, ++n);
      if (n < testo.length) return setTimeout(lettera, caso(70, 160)); // a mano: non tutte le lettere allo stesso ritmo
      setTimeout(() => {
        t.classList.add('via');
        setTimeout(() => { t.remove(); occupati.delete(i); setTimeout(() => scrivi(k), caso(600, 2500)); }, 900);
      }, caso(3500, 7000));
    };
    lettera();
  };
  for (let k = 0; k < (fermo ? 6 : 4); k++) setTimeout(() => scrivi(k), fermo ? 0 : k * 1700 + caso(0, 800));
}

let el = null;
export function sfondo(acceso) {
  if (acceso && !el) {
    el = document.createElement('div');
    el.className = 'sfondo-bussola';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = disegno();
    document.body.prepend(el);
    appunti(el.querySelector('.sf-appunti'));
    const gruppo = el.querySelector('.sf-sentieri');
    sentiero(gruppo, 1, 0);
    sentiero(gruppo, 2, 5500);
  }
  document.body.classList.toggle('con-sfondo', !!acceso);
  if (acceso) requestAnimationFrame(misura);
}

// Lo sfondo sta tra la testata e il fondo della pagina: se la pagina è più corta dello schermo (per esempio la
// prima schermata sul computer), sentieri, appunti e freccia non scendono sotto il piè di pagina. Il disegno si
// adatta al riquadro intero («meet»), quindi resta tutto visibile.
function misura() {
  if (!el) return;
  const testata = document.querySelector('.testata'), piede = document.querySelector('.piede');
  const alto = testata ? Math.max(0, testata.getBoundingClientRect().bottom) : 0;
  const fondo = piede ? piede.getBoundingClientRect().bottom + window.scrollY : innerHeight;
  el.style.top = `${alto}px`;
  el.style.bottom = `${Math.max(0, innerHeight - fondo)}px`;
  // la freccia del nord sul bordo sinistro del contenitore (sul telefono è vicino al bordo dello schermo,
  // sul computer accanto alla colonna della pagina)
  const pagina = document.getElementById('pagina'), nord = el.querySelector('.sf-nord-box');
  if (pagina && nord) nord.style.left = `${Math.max(2, pagina.getBoundingClientRect().left - 6)}px`;
}
addEventListener('resize', () => requestAnimationFrame(misura));
// la pagina cambia altezza dopo che è stata disegnata (un livello che si carica, la teoria con le figure, un
// riquadro che si apre): si rimisura, così lo sfondo non resta piccolo come la pagina vuota di un attimo prima
{
  const osserva = () => {
    const p = document.getElementById('pagina');
    if (p && typeof ResizeObserver !== 'undefined') new ResizeObserver(() => requestAnimationFrame(misura)).observe(p);
  };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', osserva);
  else osserva();
}
