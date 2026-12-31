// Carte reali (sezione 26): scaricare un'immagine solo quando serve, tenerla offline se si vuole, mostrarla
// con lo zoom e dei segni sopra, e fare i conti (distanze e azimut) con i punti della carta.
//
//   await preparaCarta(el, carta)      se non è sul telefono chiede (ogni volta): online o sul telefono; poi la carica
//   vistaCarta(el, carta, {segni, onTocco})  la carta con lo zoom; onTocco({x, y}) in pixel dell'immagine
//   distanzaM(carta, a, b)             metri sul terreno tra due punti {x, y}
//   azimutVero / azimutMagnetico(carta, da, a)   in gradi
//   centimetri(carta, metri)           quanti cm sulla carta stampata

import { CARTE } from '../carte.js';
import { zoomPan } from './zoompan.js';

export const CACHE = 'triangola-carte';
// Nessuna scelta resta fissa: lo stato di una carta è solo «sul telefono» (è nella cache) oppure no. Il livello
// chiede ogni volta che la carta non è sul telefono; in Info si passa dall'una all'altra quando si vuole.
// (Le vecchie versioni ricordavano la scelta in localStorage: la togliamo.)
try {
  localStorage.removeItem('triangola.carte');
} catch (e) {}

const DOVE_SI_CAMBIA =
  '<p class="hint">Puoi cambiare in qualsiasi momento in ℹ️ Info, alla voce «Carte vere sul telefono»: una carta tolta dal telefono si può sempre riscaricare.</p>';

export const carteCon = (prova) => CARTE.filter(prova);
export const nessunaCarta = (cosa = 'questo livello') =>
  `<div class="msg avviso">🗺️ <b>In attesa della carta.</b> Le carte vere per ${cosa} non sono ancora state aggiunte al sito. Le aggiunge chi cura Triangola! (vedi <code>carte/LEGGIMI.md</code> nel progetto).</div>`;

export async function tenutaOffline(c) {
  try {
    return !!(window.caches && (await (await caches.open(CACHE)).match(c.file)));
  } catch (e) {
    return false;
  }
}
async function tieniOffline(c) {
  const cache = await caches.open(CACHE);
  await cache.add(new Request(c.file, { cache: 'reload' }));
}
async function togliOffline(c) {
  try {
    await (await caches.open(CACHE)).delete(c.file);
  } catch (e) {}
}
const carica = (src) =>
  new Promise((ok, no) => {
    const i = new Image();
    i.onload = () => ok(i);
    i.onerror = no;
    i.src = src;
  });

// Se la carta è già sul telefono la usa; se no chiede, ogni volta, fra due sole cose: usarla online adesso o
// scaricarla sul telefono. Poi la carica e risolve.
export function preparaCarta(el, c) {
  return new Promise(async (fatto) => {
    const scarica = async (sulTelefono) => {
      el.innerHTML = `<p class="hint centro">🗺️ Scarico la carta «${c.nome}»…</p>`;
      try {
        if (sulTelefono) await tieniOffline(c);
        await carica(c.file);
        el.innerHTML = '';
        fatto();
      } catch (e) {
        el.innerHTML = `<div class="msg avviso">Non riesco a scaricare la carta «${c.nome}». Controlla la connessione e riprova.</div>
          <p class="centro"><button class="btn primario" id="riprova">Riprova</button></p>`;
        el.querySelector('#riprova').onclick = () => scarica(sulTelefono);
      }
    };
    if (await tenutaOffline(c)) return scarica(false);
    el.innerHTML = `<div class="scheda carta-scelta"><h3>🗺️ ${c.nome}</h3>
        <p>Questo livello usa una carta vera. Non è dentro il sito: va scaricata.</p>
        <p class="hint">Fonte: ${c.fonte || 'non indicata'}</p>
        <div class="row"><button class="btn primario" id="online">🌐 Usala online</button><button class="btn" id="telefono">💾 Scaricala sul telefono</button></div>
        <p class="hint"><b>Online</b>: la carta si scarica solo per adesso e non resta sul telefono; la prossima volta te lo richiedo. <b>Sul telefono</b>: resta salvata e funziona anche senza rete.</p>
        ${DOVE_SI_CAMBIA}</div>`;
    el.querySelector('#online').onclick = () => scarica(false);
    el.querySelector('#telefono').onclick = () => scarica(true);
  });
}

// Pagina Info: per ogni carta le stesse due scelte, online o sul telefono, da cambiare quando si vuole.
export async function gestioneCarte(el, msg = '') {
  if (!CARTE.length) return (el.innerHTML = '<p class="hint">Nessuna carta vera ancora disponibile.</p>');
  const righe = await Promise.all(
    CARTE.map(async (c) => {
      const tel = await tenutaOffline(c);
      return `<div class="carta-modo"><span>🗺️ ${c.nome}</span><div class="row" role="group" aria-label="Come usare ${c.nome}">
          <button class="btn piccolo${tel ? '' : ' primario'}" data-online="${c.id}" aria-pressed="${!tel}">🌐 Online</button>
          <button class="btn piccolo${tel ? ' primario' : ''}" data-telefono="${c.id}" aria-pressed="${tel}">💾 Sul telefono</button></div></div>`;
    }),
  );
  el.innerHTML = msg + righe.join('');
  const trova = (id) => CARTE.find((c) => c.id === id);
  el.querySelectorAll('[data-online]').forEach(
    (b) =>
      (b.onclick = async () => {
        const c = trova(b.dataset.online);
        if (!(await tenutaOffline(c))) return;
        await togliOffline(c);
        gestioneCarte(el, `<div class="msg bene">🌐 «${c.nome}» ora si usa online: l'ho tolta dal telefono. La puoi riscaricare quando vuoi.</div>`);
      }),
  );
  el.querySelectorAll('[data-telefono]').forEach(
    (b) =>
      (b.onclick = async () => {
        const c = trova(b.dataset.telefono);
        if (await tenutaOffline(c)) return;
        b.disabled = true;
        b.textContent = '⏳ Scarico…';
        try {
          await tieniOffline(c);
          gestioneCarte(el, `<div class="msg bene">💾 «${c.nome}» è sul telefono: funziona anche senza rete.</div>`);
        } catch (e) {
          gestioneCarte(el, `<div class="msg avviso">Non riesco a scaricare «${c.nome}». Controlla la connessione e riprova.</div>`);
        }
      }),
  );
}

// ---------------------------------------------------------------- la vista
// Con le dita: un dito trascina la carta, un tocco senza muoversi è il tocco del livello (onTocco), due dita
// ingrandiscono; doppio tocco e pulsanti + − ⤢. I segni restano della stessa grandezza a qualsiasi zoom.
export function vistaCarta(el, c, { segni = [], onTocco = null } = {}) {
  el.innerHTML = `<div class="carta-reale">
      <div class="carta-scorri" style="aspect-ratio: ${c.larghezza} / ${c.altezza}"><div class="carta-dentro"><svg viewBox="0 0 ${c.larghezza} ${c.altezza}" class="carta-svg" role="img" aria-label="Carta: ${c.nome}">
        <image href="${c.file}" width="${c.larghezza}" height="${c.altezza}"/><g class="segni"></g></svg></div></div>
      <p class="carta-fonte hint">🗺️ ${c.nome} · ${c.fonte || ''} · <span class="zp-aiuto">due dita per ingrandire, un dito per spostare</span></p></div>`;
  const svg = el.querySelector('svg'),
    g = el.querySelector('.segni');
  let ultima = segni, zoom = 1;
  const disegna = (lista) => {
    ultima = lista;
    const k = Math.max(c.larghezza, c.altezza) / 500 / zoom; // grandezza dei segni, uguale sullo schermo
    g.innerHTML = lista
      .map((s) =>
        s.linea
          ? s.linea.length > 2 || s.colore === '#ffd34d'
            ? // una spezzata (un sentiero): piena, gialla larga se è un evidenziatore
              `<polyline points="${s.linea.map((q) => `${q.x},${q.y}`).join(' ')}" fill="none" stroke="${s.colore || '#ef6c00'}" stroke-width="${(s.colore === '#ffd34d' ? 9 : 2.5) * k}" stroke-opacity="${s.colore === '#ffd34d' ? 0.6 : 1}" stroke-linecap="round" stroke-linejoin="round"/>`
            : `<line x1="${s.linea[0].x}" y1="${s.linea[0].y}" x2="${s.linea[1].x}" y2="${s.linea[1].y}" stroke="${s.colore || '#c62828'}" stroke-width="${2.5 * k}" stroke-dasharray="${6 * k} ${4 * k}"/>`
          : `<circle cx="${s.x}" cy="${s.y}" r="${9 * k}" fill="#fff" fill-opacity=".9" stroke="${s.colore || '#26241f'}" stroke-width="${2 * k}"/><text x="${s.x}" y="${s.y + 5 * k}" font-size="${13 * k}" font-weight="700" text-anchor="middle">${s.testo || ''}</text>`,
      )
      .join('');
  };
  // il punto sotto il dito, in pixel dell'immagine della carta
  const punto = (e) => {
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM().inverse());
    return { x: p.x, y: p.y };
  };
  // v.lascia(e): chi usa la carta (per esempio il curvimetro) può tenersi un dito che cade su una sua presa
  const v = { lascia: null };
  const scorri = el.querySelector('.carta-scorri');
  zoomPan(scorri, el.querySelector('.carta-dentro'), {
    onCambia: (s) => { if (Math.abs(s - zoom) > 0.01) { zoom = s; disegna(ultima); } },
    lasciaUnDito: (e) => (v.lascia ? v.lascia(e) : false),
    onTocco: onTocco
      ? (e) => {
          const p = punto(e);
          if (p.x >= 0 && p.y >= 0 && p.x <= c.larghezza && p.y <= c.altezza) onTocco(p);
        }
      : null,
  });
  disegna(segni);
  return Object.assign(v, {
    disegna,
    punto,
    box: scorri,
    // quanti pixel dell'immagine stanno in un pixel dello schermo, con lo zoom di adesso
    unitaPerPixel: () => c.larghezza / Math.max(1, svg.getBoundingClientRect().width),
  });
}

// ---------------------------------------------------------------- i conti
export const distanzaM = (c, a, b) => Math.hypot(b.x - a.x, b.y - a.y) * c.metriPerPixel;
export function azimutVero(c, da, a) {
  const g = (Math.atan2(a.x - da.x, -(a.y - da.y)) * 180) / Math.PI; // rispetto al lato alto dell'immagine
  return (((g - (c.nord || 0)) % 360) + 360) % 360;
}
export const azimutMagnetico = (c, da, a) => (((azimutVero(c, da, a) - (c.declinazione || 0)) % 360) + 360) % 360;
export const centimetri = (c, metri) => (metri * 100) / c.scala;
