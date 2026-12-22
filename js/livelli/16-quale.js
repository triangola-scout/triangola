// Sezione 16 · Allenamento «Quale nord?» (da soli)
// I tre nord: geografico (vero), magnetico (dove punta l'ago) e della rete (il reticolo della carta).
// Colori come in tutti i disegni (motore/nord.js): blu = rete, rosso ★ = vero, viola tratteggiato = magnetico.

import {casuale} from "../motore/caso.js";
import {eseguiQuiz, domandaScelta} from "../motore/quiz.js";
import {BLU, VIOLA} from "../motore/nord.js";

// Disegno dei tre nord: frecce con le lettere date (lettere = {vero, magnetico, carta})
export function treNordSvg({X = 0, D = 0, lettere = null} = {}){
  const freccia = (ang, colore, tratteggio, etichetta, spessa) => `<g transform="translate(110 130) rotate(${ang})">
      <line x1="0" y1="0" x2="0" y2="-92" stroke="${colore}" stroke-width="${spessa ? 4 : 3}" ${tratteggio ? `stroke-dasharray="8 5"` : ""}/>
      <polygon points="0,-108 8,-88 -8,-88" fill="${colore}"/>
      <text x="0" y="-114" font-size="17" font-weight="700" text-anchor="middle" fill="${colore}" transform="rotate(${-ang} 0 -114)">${etichetta}</text></g>`;
  let s = `<svg viewBox="0 0 220 160" class="tre-nord-svg" role="img" aria-label="I tre nord">`;
  s += `<rect x="1" y="1" width="218" height="158" rx="10" fill="#fffdf7" stroke="#e0d6c2"/>`;
  for (let k = 20; k < 220; k += 30) s += `<line x1="${k}" y1="0" x2="${k}" y2="160" stroke="${BLU}" stroke-opacity=".12" transform="rotate(${-X} 110 80)"/>`;
  s += freccia(-X, BLU, false, lettere ? lettere.carta : "NR", false);
  s += freccia(0, "#c62828", false, lettere ? lettere.vero : "NG ★", true);
  s += freccia(D, VIOLA, true, lettere ? lettere.magnetico : "NM", false);
  return s + `<circle cx="110" cy="130" r="4" fill="#26241f"/></svg>`;
}

const DOMANDE = r => [
  {testo: "Verso quale nord punta la parte rossa dell'ago?", opzioni: [{t: "Il nord magnetico", ok: true}, {t: "Il nord geografico (il Polo Nord)"}, {t: "Il nord della rete"}, {t: "La stella polare"}],
    spiega: "L'ago è una calamita: segue il campo magnetico della Terra e punta verso il <b>nord magnetico</b>, che non è nello stesso posto del Polo Nord."},
  {testo: "Che cos'è il nord geografico (o nord vero)?", opzioni: [{t: "La direzione del Polo Nord, dove si incontrano i meridiani", ok: true}, {t: "La direzione in cui punta l'ago"}, {t: "Il lato alto di ogni carta"}],
    spiega: "Il nord geografico è la direzione del <b>Polo Nord</b>, il punto attorno a cui gira la Terra: lì si incontrano tutti i meridiani."},
  {testo: "Che cos'è il nord della rete?", opzioni: [{t: "La direzione delle righe verticali del reticolo stampato sulla carta", ok: true}, {t: "La direzione in cui punta l'ago"}, {t: "Il Polo Nord"}],
    spiega: "Il nord della rete è quello del <b>reticolo</b>, le righe stampate sulla carta. Sulle carte vere è girato di pochi gradi rispetto al nord geografico: è la <b>convergenza</b>."},
  {testo: "Perché le righe del reticolo non puntano proprio al nord vero?", opzioni: [{t: "Sono tutte parallele, mentre i meridiani si avvicinano verso il Polo", ok: true}, {t: "Perché sono stampate storte per sbaglio"}, {t: "Perché seguono il nord magnetico"}],
    spiega: "I meridiani si stringono andando verso il Polo; le righe del reticolo invece sono parallele, per misurare comodo. L'angolo tra loro è la <b>convergenza</b>: in Italia al massimo un paio di gradi."},
  {testo: "Su una carta topografica vera, dov'è di solito il nord?", opzioni: [{t: "In alto, con il reticolo girato al massimo di pochi gradi", ok: true}, {t: "Dove capita: bisogna sempre girare la carta di molto"}, {t: "In basso"}],
    spiega: "Le carte topografiche hanno il nord <b>in alto</b>. Le frecce molto girate le trovi sulle <b>cartine disegnate</b>: schizzi, mappe turistiche, pannelli dei sentieri."},
  {testo: "Che cos'è la declinazione magnetica?", opzioni: [{t: "L'angolo tra il nord geografico e il nord magnetico", ok: true}, {t: "Quanto l'ago si inclina verso terra"}, {t: "L'errore di una bussola rotta"}, {t: "L'angolo tra il reticolo e il nord vero"}],
    spiega: "La declinazione è l'angolo tra <b>nord geografico</b> e <b>nord magnetico</b>. Si dice est se il nord magnetico è a destra, ovest se è a sinistra."},
  {testo: "Dove trovi il valore della declinazione per la tua zona?", opzioni: [{t: "Sul bordo della carta, insieme all'anno in cui vale", ok: true}, {t: "Scritto sulla bussola"}, {t: "Non si può sapere"}, {t: "È sempre zero in Italia"}],
    spiega: "Le carte topografiche la scrivono <b>sul bordo</b>, con l'anno a cui si riferisce e di quanto cambia ogni anno."},
  {testo: "Una carta stampata molti anni fa riporta la declinazione. Vale ancora oggi?", opzioni: [{t: "No: cambia piano piano ogni anno, va aggiornata", ok: true}, {t: "Sì, non cambia mai"}, {t: "Vale solo d'estate"}],
    spiega: "Il nord magnetico si sposta: la declinazione <b>cambia ogni anno</b>, di poco. Su una carta vecchia il valore va aggiornato (come si fa, lo vedi nell'Approfondimento)."},
  {testo: "La declinazione è di 6° est. Dov'è il nord magnetico?", opzioni: [{t: "6° a destra (in senso orario) del nord geografico", ok: true}, {t: "6° a sinistra del nord geografico"}, {t: "Esattamente sul nord geografico"}],
    spiega: "Est vuol dire che il nord magnetico è spostato verso est, cioè <b>a destra</b> del nord geografico, in senso orario."},
  (() => {
    const lettere = r.mescola(["A", "B", "C"]), D = [-1, 1][r.intero(2)] * (14 + r.intero(8)), X = [-1, 1][r.intero(2)] * (24 + r.intero(10));
    const quale = r.scegli(["magnetico", "vero", "carta"]);
    const nomi = {magnetico: "il nord magnetico", vero: "il nord geografico", carta: "il nord della rete (il reticolo)"};
    const L = {vero: lettere[0], magnetico: lettere[1], carta: lettere[2]};
    return {testo: `Nel disegno ci sono i tre nord (gli angoli sono esagerati). Quale freccia è <b>${nomi[quale]}</b>?`, figura: treNordSvg({X, D, lettere: L}),
      opzioni: ["A", "B", "C"].map(t => ({t, ok: t === L[quale]})),
      spiega: `La freccia rossa piena con la stella è il nord geografico, la viola tratteggiata il nord magnetico (dove punta l'ago), la blu il nord della rete (il reticolo). Era la <b>${L[quale]}</b>.`};
  })(),
];

export function avvia(el, api){
  const r = casuale();
  const tutte = DOMANDE(r);
  // sempre: l'ago, la rete, la convergenza, la declinazione e il disegno; poi 3 a caso tra le altre
  const scelte = [tutte[0], tutte[2], tutte[3], tutte[5], tutte[9], ...r.mescola([tutte[1], tutte[4], tutte[6], tutte[7], tutte[8]]).slice(0, 3)];
  eseguiQuiz(el, api, {domande: scelte.map(d => domandaScelta(r, d)), minimo: 6});
}
