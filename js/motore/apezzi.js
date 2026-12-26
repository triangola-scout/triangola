// Misurare «a pezzi» su una carta con zoom (righello a pezzi, curvimetro): la parte che decide cosa fa un dito.
// È lo stesso comportamento del righello della sezione 21 (motore/righello.js), per le carte che si ingrandiscono
// e si spostano con zoomPan (motore/escursione.js, motore/cartareale.js):
//   - un dito che cade su un punto già messo lo prende: trascinandolo, il punto si sposta;
//   - un dito che cade sulla linea, a metà di un pezzo, ci aggiunge un punto in mezzo e lo prende;
//   - altrimenti il dito è della carta (si sposta la carta; un tocco senza muoversi aggiunge un punto in fondo,
//     e lo fa chi usa la carta con il suo onTocco).
// I punti sono nelle unità della carta (metri, o pixel dell'immagine); fissi = quanti punti all'inizio non si
// spostano (per esempio 🅰️).
//
//   const pz = aPezzi({box, punto: e => {x, y}, unitaPerPixel: () => n, punti: () => array, fissi: () => n,
//                      dentro: p => p, onMuovi(), onFine()});
//   pz.lascia(e) → true se il dito è del righello (da passare a lasciaUnDito di zoomPan); pz.presa → indice o -1.

export function aPezzi({box, punto, unitaPerPixel, punti, fissi = () => 0, dentro = p => p, onMuovi = () => {}, onFine = () => {}}){
  const pz = {presa: -1};
  pz.lascia = e => {
    const pts = punti();
    if (!pts.length) return false;
    const p = punto(e), dito = 24 * unitaPerPixel();
    let i = -1, best = dito;
    pts.forEach((q, k) => { const d = Math.hypot(q.x - p.x, q.y - p.y); if (k >= fissi() && d < best){ best = d; i = k; } });
    if (i < 0) for (let k = 1; k < pts.length; k++){
      const a = pts[k - 1], b = pts[k], dx = b.x - a.x, dy = b.y - a.y, L2 = dx * dx + dy * dy || 1;
      const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / L2));
      if (t > .1 && t < .9 && Math.hypot(a.x + t * dx - p.x, a.y + t * dy - p.y) < dito * .7){ pts.splice(k, 0, dentro(p)); i = k; break; }
    }
    if (i < 0) return false;
    pz.presa = i;
    try { box.setPointerCapture(e.pointerId); } catch (err) { /* niente */ }
    onMuovi();
    return true;
  };
  box.addEventListener("pointermove", e => {
    if (pz.presa < 0) return;
    punti()[pz.presa] = dentro(punto(e));
    onMuovi();
  });
  const fine = () => { if (pz.presa < 0) return; pz.presa = -1; onFine(); };
  box.addEventListener("pointerup", fine);
  box.addEventListener("pointercancel", fine);
  return pz;
}
