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

function disegno() {
  return `
  <svg class="sf-carta" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs>
      <filter id="sf-mano" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7"/>
        <feDisplacementMap in="SourceGraphic" scale="3.2"/>
      </filter>
    </defs>
    <!-- il sentiero, sotto la bussola: tratteggiato, «cammina» -->
    <path class="sf-sentiero" d="M-20 790 C 60 720, 150 760, 170 680 S 90 560, 150 520 S 330 470, 300 380 S 150 250, 230 170 S 360 90, 330 -20"/>
    <path class="sf-sentiero sf-sentiero-2" d="M420 760 C 360 700, 300 740, 260 660 S 330 560, 260 500"/>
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
  </svg>`;
}

let el = null;
export function sfondo(acceso) {
  if (acceso && !el) {
    el = document.createElement('div');
    el.className = 'sfondo-bussola';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = disegno();
    document.body.prepend(el);
  }
  document.body.classList.toggle('con-sfondo', !!acceso);
}
