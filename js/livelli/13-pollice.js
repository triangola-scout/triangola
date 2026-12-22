// Sezione 13 · Allenamento «Il pollice sulla carta» (da soli)
// Si cammina con la carta in mano e il pollice sul punto dove si è; a ogni cosa che si incontra (un bivio, un
// ponte, una fontana) il pollice va avanti. Le domande raccontano un pezzo di cammino sulla rete di sentieri
// («parti dal parcheggio sul 204, passi il ponte, al bivio giri a destra sul 211…») e chiedono dove si mette il
// pollice, tra quattro punti segnati con una lettera. Ogni tanto: «sei alla croce: su che sentiero sei?».
import { casuale } from '../motore/caso.js';
import { eseguiQuiz, domandaScelta } from '../motore/quiz.js';
import { creaRete, reteSvg, lungo, svolta, prep } from './13-rete.js';

const LETTERE = ['A', 'B', 'C', 'D'];
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

// i percorsi possibili dal parcheggio (indici dei tratti)
const PERCORSI = [[0], [0, 1], [0, 3], [0, 1, 2], [0, 1, 4]];

export function pollice(r) {
  const rete = creaRete(r), T = rete.tratti;
  const via = r.scegli(PERCORSI).map((i) => T[i]);
  const ultimo = via[via.length - 1];
  // dove ci si ferma sull'ultimo tratto: dopo l'ultima cosa passata, prima della successiva (o della fine)
  const cose = ultimo.cose, k = r.intero(cose.length + 1); // quante cose dell'ultimo tratto si sono passate
  const t0 = k ? cose[k - 1].t : 0, t1 = k < cose.length ? cose[k].t : 0.92;
  const giusto = lungo(ultimo, (t0 + t1) / 2);
  // il racconto
  const frasi = [`Parti dal parcheggio 🅿️ sul sentiero <b>${T[0].numero}</b>.`];
  via.forEach((tr, i) => {
    if (i) {
      const altro = T.find((x) => x.da === tr.da && x !== tr);
      frasi.push(`Al bivio prendi il sentiero <b>${svolta(via[i - 1], tr, altro)}</b>${tr.numero !== via[i - 1].numero ? `, il <b>${tr.numero}</b>` : `, restando sul ${tr.numero}`}.`);
    }
    const passate = tr === ultimo ? tr.cose.slice(0, k) : tr.cose;
    for (const c of passate) frasi.push(`${c.frase} ${c.icona}.`);
  });
  frasi.push(k < cose.length ? `Cammini ancora un po', e non sei ancora arrivato ${prep('a', cose[k].nome)}.` : 'Cammini ancora un po\'.');
  // i punti sbagliati: sull'altro sentiero dello stesso bivio, prima dell'ultima cosa, più avanti
  const sbagliati = [];
  const bivio = ultimo.da, altri = T.filter((x) => x.da === bivio && x !== ultimo);
  for (const a of altri) sbagliati.push(lungo(a, (t0 + t1) / 2));
  if (k) sbagliati.push(lungo(ultimo, Math.max(0.05, t0 / 2)));
  else if (via.length > 1) sbagliati.push(lungo(via[via.length - 2], 0.5));
  if (k < cose.length) sbagliati.push(lungo(ultimo, Math.min(0.97, (cose[k].t + 1) / 2)));
  const dopo = T.find((x) => x.da === ultimo.a);
  if (dopo) sbagliati.push(lungo(dopo, 0.4));
  const punti = [giusto];
  for (const p of r.mescola(sbagliati)) if (punti.length < 4 && punti.every((q) => dist(q, p) > 90)) punti.push(p);
  const ordine = r.mescola(punti.map((p, i) => ({ p, ok: i === 0 })));
  return domandaScelta(r, {
    testo: `${frasi.join(' ')} <b>Dove metti il pollice?</b>`,
    figura: `<div class="carta-box">${reteSvg(rete, { segni: ordine.map((o, i) => ({ ...o.p, lettera: LETTERE[i] })) })}</div>`,
    opzioni: ordine.map((o, i) => ({ t: `Al punto ${LETTERE[i]}`, ok: o.ok })),
    spiega: `Segui il racconto con il dito: ogni bivio e ogni cosa passata spostano il pollice. Sei sul ${ultimo.numero}${k ? `, dopo ${cose[k - 1].nome}` : ', poco dopo il bivio'}${k < cose.length ? ` e prima ${prep('di', cose[k].nome)}` : ''}.`,
  });
}

// «sei vicino alla croce: su che sentiero sei?»
export function cheSentiero(r) {
  const rete = creaRete(r), tr = r.scegli(rete.tratti), c = r.scegli(tr.cose);
  const numeri = [...new Set(rete.tratti.map((x) => x.numero))];
  return domandaScelta(r, {
    testo: `Sei ${c.icona === '🌲' ? 'appena uscito dal bosco' : c.icona === '⚡' ? 'sotto la linea elettrica' : `accanto ${prep('a', c.nome)}`} ${c.icona}. Su che sentiero sei?`,
    figura: `<div class="carta-box">${reteSvg(rete)}</div>`,
    opzioni: numeri.map((n) => ({ t: `il ${n}`, ok: n === tr.numero })),
    spiega: `${c.icona} ${c.nome.charAt(0).toUpperCase() + c.nome.slice(1)} è sul sentiero ${tr.numero}: le cose che incontri ti dicono dove sei, e lì metti il pollice.`,
  });
}

export function avvia(el, api) {
  const r = casuale();
  const domande = [...[...Array(6)].map(() => pollice(r)), cheSentiero(r), cheSentiero(r)];
  eseguiQuiz(el, api, { domande: r.mescola(domande), minimo: 6 });
}
