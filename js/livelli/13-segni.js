// Sezione 13 · I segni dei sentieri (CAI), disegnati in SVG, per gli allenamenti 12.a3 e seguenti.
//   segnavia()                  bianco e rosso dipinto su un sasso: «sei sul sentiero»
//   bandierina(numero)          rosso-bianco-rosso con il numero: «sei sul sentiero numero…»
//   tabella(frecce)             il palo con le frecce: [{verso: 'dx'|'sx', numero, righe: [{meta, minuti}]}]
//   localita(nome, quota)       la tabella con il nome del posto (e la quota)
//   tempo(minuti)               «45 min», «1 h 30»
// Mete e numeri sono inventati e scelti a caso, così le domande cambiano ogni volta.

export const METE_CARTELLI = ['Rifugio del Lupo', 'Malga Fontecchia', 'Forcella dei Corvi', 'Fonte Vecchia', 'Colle Alto',
  'Lago Verde', 'Cima Grande', 'Passo della Croce', 'Piano delle Rose', 'Capanna Bianca', 'Valle Oscura', 'Sella del Faggio'];
export const numeroSentiero = (r) => String(100 + 10 * r.intero(30) + r.intero(10));
export const tempo = (min) => (min < 60 ? `${min} min` : `${Math.floor(min / 60)} h${min % 60 ? ` ${String(min % 60).padStart(2, '0')}` : ''}`);

const ROSSO = '#d32f2f', NERO = '#26241f', BIANCO = '#ffffff';

// il sasso con il segno dipinto
export const segnavia = () => `<svg viewBox="0 0 160 110" class="segno-svg" role="img" aria-label="Segnavia bianco e rosso dipinto su un sasso">
  <path d="M10,100 C5,60 30,20 80,15 C130,12 158,55 150,100 Z" fill="#9e9a92" stroke="#6d6a63" stroke-width="2"/>
  <rect x="52" y="42" width="56" height="18" fill="${BIANCO}"/><rect x="52" y="60" width="56" height="18" fill="${ROSSO}"/></svg>`;

// la bandierina rosso-bianco-rosso con il numero, su un tronco
export const bandierina = (numero) => `<svg viewBox="0 0 160 130" class="segno-svg" role="img" aria-label="Bandierina rosso-bianco-rosso con il numero ${numero}">
  <rect x="35" y="0" width="90" height="130" rx="12" fill="#8d6e4f"/><path d="M45,10 V120 M70,0 V130 M100,5 V125" stroke="#6f553c" stroke-width="2"/>
  <rect x="40" y="30" width="80" height="18" fill="${ROSSO}"/><rect x="40" y="48" width="80" height="30" fill="${BIANCO}"/><rect x="40" y="78" width="80" height="18" fill="${ROSSO}"/>
  <text x="80" y="71" font-size="24" font-weight="700" text-anchor="middle" fill="${NERO}" font-family="Arial, sans-serif">${numero}</text></svg>`;

// una freccia della tabella segnavia: punta rossa dalla parte della direzione, coda rosso-bianco-rossa con il numero
function freccia(f, y) {
  const L = 300, h = 20 + 24 * f.righe.length, dx = f.verso === 'dx';
  const x0 = 30, corpo = L - 70; // corpo bianco
  // la forma: coda (40) + corpo + punta (30)
  const xs = dx ? { coda: x0, corpo: x0 + 40, punta: x0 + 40 + corpo } : { punta: x0, corpo: x0 + 30, coda: x0 + 30 + corpo };
  const punta = dx ? `M${xs.punta},${y} L${xs.punta + 30},${y + h / 2} L${xs.punta},${y + h} Z` : `M${xs.corpo},${y} L${xs.punta},${y + h / 2} L${xs.corpo},${y + h} Z`;
  const s = h / 3;
  let t = `<rect x="${xs.coda}" y="${y}" width="40" height="${s}" fill="${ROSSO}"/><rect x="${xs.coda}" y="${y + s}" width="40" height="${s}" fill="${BIANCO}" stroke="#ccc" stroke-width=".5"/><rect x="${xs.coda}" y="${y + 2 * s}" width="40" height="${s}" fill="${ROSSO}"/>
    <text x="${xs.coda + 20}" y="${y + h / 2 + 5}" font-size="13" font-weight="700" text-anchor="middle" fill="${NERO}">${f.numero}</text>
    <rect x="${xs.corpo}" y="${y}" width="${corpo}" height="${h}" fill="${BIANCO}" stroke="#bbb"/><path d="${punta}" fill="${ROSSO}"/>`;
  f.righe.forEach((rg, i) => {
    const ty = y + 24 + 24 * i;
    t += `<text x="${xs.corpo + 8}" y="${ty}" font-size="15" fill="${NERO}">${rg.meta}</text><text x="${xs.corpo + corpo - 8}" y="${ty}" font-size="15" text-anchor="end" fill="${NERO}">${tempo(rg.minuti)}</text>`;
  });
  return { svg: t, h };
}

// il palo con le frecce, una sotto l'altra
export function tabella(frecce) {
  let y = 10, s = '';
  for (const f of frecce) { const fr = freccia(f, y); s += fr.svg; y += fr.h + 10; }
  return `<svg viewBox="0 0 360 ${y + 70}" class="segno-svg" role="img" aria-label="Tabella segnavia con ${frecce.length} frecce" font-family="Arial, sans-serif">
    <rect x="170" y="0" width="16" height="${y + 70}" fill="#8d6e4f"/>${s}
    <path d="M0,${y + 70} Q90,${y + 45} 180,${y + 62} T360,${y + 58} V${y + 70} Z" fill="#7cb342"/></svg>`;
}

// la tabella località: il nome del posto e la quota
export const localita = (nome, quota) => `<svg viewBox="0 0 300 120" class="segno-svg" role="img" aria-label="Tabella località: ${nome}, ${quota} metri" font-family="Arial, sans-serif">
  <rect x="142" y="60" width="16" height="60" fill="#8d6e4f"/>
  <rect x="20" y="8" width="260" height="62" fill="${BIANCO}" stroke="#bbb"/><rect x="20" y="8" width="260" height="8" fill="${ROSSO}"/><rect x="20" y="62" width="260" height="8" fill="${ROSSO}"/>
  <text x="150" y="40" font-size="19" font-weight="700" text-anchor="middle" fill="${NERO}">${nome}</text><text x="150" y="58" font-size="14" text-anchor="middle" fill="${NERO}">${quota} m</text></svg>`;
