// Sezione 11 · Allenamento «Segnavia e cartelli» (da soli)
// Leggere i segni dei sentieri: il segnavia bianco-rosso (sei sul sentiero), la bandierina con il numero
// (sei sul sentiero numero…), la tabella segnavia (mete, tempi, numero, direzione), la tabella località.
// Quattro tipi di domande:
//   riconosci     che cos'è questo segno?
//   cartello      leggere un palo con due frecce: quale sentiero, quanto tempo, destra o sinistra, la meta più vicina
//   giusto?       il piano dice sentiero 204, il segno dice 207: sei sul sentiero giusto?
//   cosa fai      niente segni da 20 minuti, cartello girato, bivio senza cartello…
import { casuale } from '../motore/caso.js';
import { eseguiQuiz, domandaScelta } from '../motore/quiz.js';
import { segnavia, bandierina, tabella, localita, tempo, numeroSentiero, METE_CARTELLI } from './11-segni.js';

// due frecce (sinistra e destra) con numeri diversi e mete diverse; tempi crescenti su ogni freccia
function palo(r) {
  const mete = r.mescola(METE_CARTELLI);
  const n1 = numeroSentiero(r);
  let n2 = numeroSentiero(r);
  while (n2 === n1) n2 = numeroSentiero(r);
  const freccia = (verso, numero, k, da) => {
    let min = 15 + 15 * r.intero(3);
    const righe = [];
    for (let i = 0; i < k; i++) { righe.push({ meta: mete[da + i], minuti: min }); min += 30 + 15 * r.intero(5); }
    return { verso, numero, righe };
  };
  const a = 2 + r.intero(2), b = 1 + r.intero(2);
  return [freccia('sx', n1, a, 0), freccia('dx', n2, b, a)];
}

const SIGNIFICATI = {
  segnavia: 'Sei sul sentiero: il segno conferma che sei sulla strada giusta',
  bandierina: 'Sei su un sentiero preciso: quello con il numero scritto',
  tabella: 'Le mete in quella direzione, il tempo per arrivarci e il numero del sentiero',
  localita: 'Il nome del posto dove sei (e la quota)',
};

function riconosci(r, tipo) {
  const num = numeroSentiero(r);
  const figura = { segnavia: segnavia(), bandierina: bandierina(num), tabella: tabella([palo(r)[0]]), localita: localita(r.scegli(METE_CARTELLI), 900 + 10 * r.intero(80)) }[tipo];
  return domandaScelta(r, {
    testo: 'Cosa ti dice questo segno?',
    figura,
    opzioni: Object.entries(SIGNIFICATI).map(([k, t]) => ({ t, ok: k === tipo })),
    spiega: {
      segnavia: 'Il segnavia bianco e rosso, dipinto su sassi e alberi, conferma che sei ancora sul sentiero. Non dice dove girare.',
      bandierina: `La bandierina rosso-bianco-rossa dice anche <b>quale</b> sentiero: questo è il ${num}. Confronta il numero con la carta.`,
      tabella: 'La tabella segnavia, ai bivi: la punta indica la direzione, le righe le mete con il tempo per arrivarci, la coda il numero del sentiero.',
      localita: 'La tabella località dice il nome del posto dove sei, spesso con la quota: utile per trovarti sulla carta.',
    }[tipo],
  });
}

function cartello(r, sotto) {
  const P = palo(r), tutte = P.flatMap((f) => f.righe.map((rg) => ({ ...rg, f })));
  const figura = tabella(P);
  if (sotto === 'sentiero') {
    const m = r.scegli(tutte), altri = [...new Set([...P.map((f) => f.numero), numeroSentiero(r), numeroSentiero(r)])].filter((n) => n !== m.f.numero).slice(0, 3);
    return domandaScelta(r, { testo: `Per <b>${m.meta}</b>, quale sentiero prendi?`, figura,
      opzioni: [{ t: `il ${m.f.numero}`, ok: true }, ...altri.map((n) => ({ t: `il ${n}` }))],
      spiega: `${m.meta} è sulla freccia con il numero <b>${m.f.numero}</b> sulla coda.` });
  }
  if (sotto === 'tempo') {
    const m = r.scegli(tutte), altri = [...new Set(tutte.map((x) => x.minuti).filter((x) => x !== m.minuti))];
    while (altri.length < 3) { const v = m.minuti + 15 * (1 + r.intero(6)) * (r() < 0.5 ? -1 : 1); if (v > 0 && v !== m.minuti && !altri.includes(v)) altri.push(v); }
    return domandaScelta(r, { testo: `Quanto ci vuole per arrivare a <b>${m.meta}</b>?`, figura,
      opzioni: [{ t: tempo(m.minuti), ok: true }, ...altri.slice(0, 3).map((x) => ({ t: tempo(x) }))],
      spiega: `Sulla riga di ${m.meta} c'è scritto <b>${tempo(m.minuti)}</b>: è il tempo di cammino previsto, non la distanza.` });
  }
  if (sotto === 'verso') {
    const m = r.scegli(tutte);
    return domandaScelta(r, { testo: `Sei davanti al cartello. Per <b>${m.meta}</b> vai a destra o a sinistra?`, figura,
      opzioni: [{ t: 'a sinistra', ok: m.f.verso === 'sx' }, { t: 'a destra', ok: m.f.verso === 'dx' }],
      spiega: `Conta la <b>punta rossa</b> della freccia: quella di ${m.meta} punta a ${m.f.verso === 'sx' ? 'sinistra' : 'destra'}. Poi controlla con la bussola che il sentiero vada davvero nella direzione della carta.` });
  }
  if (sotto === 'vicina') {
    const f = P.find((x) => x.righe.length >= 2) || P[0];
    return domandaScelta(r, { testo: `Sulla freccia del sentiero <b>${f.numero}</b>, quale meta incontri per prima?`, figura,
      opzioni: f.righe.map((rg, i) => ({ t: rg.meta, ok: i === 0 })),
      spiega: `Sulla stessa freccia le mete sono in ordine: quella con il tempo più breve (${tempo(f.righe[0].minuti)}) è la prima che incontri.` });
  }
  // il tempo non è una distanza
  const m = r.scegli(tutte), ore = Math.max(1, Math.round(m.minuti / 60));
  return domandaScelta(r, { testo: `Il cartello dice «${m.meta} ${tempo(m.minuti)}». Quanti chilometri sono?`, figura,
    opzioni: [{ t: 'Non si sa: il cartello dà il tempo, non la distanza', ok: true }, { t: `${ore} km` }, { t: `${ore * 4} km` }, { t: `${ore * 10} km` }],
    spiega: 'I cartelli dei sentieri danno il <b>tempo</b> di cammino, che dipende dalla distanza ma anche dalla salita. Per i chilometri serve la carta.' });
}

function sentieroGiusto(r) {
  const piano = numeroSentiero(r), uguale = r() < 0.5;
  let visto = piano;
  while (!uguale && visto === piano) visto = numeroSentiero(r);
  const meta = r.scegli(METE_CARTELLI);
  return domandaScelta(r, {
    testo: `Il piano dice: <b>sentiero ${piano}</b> fino a ${meta}. Dopo il bivio, su un albero trovi questo segno. Sei sul sentiero giusto?`,
    figura: bandierina(visto),
    opzioni: [
      { t: 'Sì: continua', ok: uguale },
      { t: 'No: hai sbagliato al bivio. Torna al bivio e controlla', ok: !uguale },
      { t: 'Non importa il numero: basta che ci sia il bianco e rosso' },
    ],
    spiega: uguale ? `Il numero è ${piano}, come nel piano: sei sul sentiero giusto.` : `Il segno dice ${visto}, il piano ${piano}: al bivio hai preso il sentiero sbagliato. Torna all'ultimo bivio sicuro e controlla cartello, numero e azimut.`,
  });
}

const SITUAZIONI = [
  { testo: 'Cammini da 20 minuti e non vedi più nessun segno bianco e rosso.',
    giusta: "Fermati: torna all'ultimo segno sicuro e controlla con carta e bussola",
    sbagliate: ['Continua: prima o poi i segni ricompaiono', 'Prendi la traccia che sembra più battuta'],
    spiega: "Tanto tempo senza segni vuol dire che forse sei uscito dal sentiero. Prima ti fermi, meno strada devi rifare." },
  { testo: "Il cartello per il rifugio indica un prato senza traccia, ma la carta e la bussola dicono che il rifugio è dall'altra parte.",
    giusta: 'Il cartello può essere girato: fidati di carta e bussola, e cerca la bandierina con il numero giusto',
    sbagliate: ['Segui il cartello: è ufficiale', 'Torna al parcheggio'],
    spiega: 'Un cartello può essere girato dal vento o da qualcuno. La carta e la bussola non si girano da sole.' },
  { testo: 'Arrivi a un bivio senza cartello: due sentieri, nessun numero.',
    giusta: "Misura l'azimut dei due sentieri e confrontalo con la carta",
    sbagliate: ['Prendi quello che sale', 'Prendi quello più largo'],
    spiega: "È la tecnica della sezione: l'azimut del primo tratto di ogni sentiero, confrontato con la carta, ti dice quale è il tuo." },
  { testo: 'Arrivi in una radura con la tabella «Piano delle Rose, 1240 m». Sulla carta trovi Piano delle Rose.',
    giusta: 'Adesso sai esattamente dove sei: metti lì il pollice sulla carta',
    sbagliate: ['Non serve a niente: la tabella dice solo un nome', 'Devi fare la triangolazione per esserne sicuro'],
    spiega: 'La tabella località è un punto sicuro: ti dice dove sei, a volte con la quota da confrontare con l’altimetro.' },
];

function cosaFai(r, s) {
  return domandaScelta(r, { testo: `${s.testo} Cosa fai?`, opzioni: [{ t: s.giusta, ok: true }, ...s.sbagliate.map((t) => ({ t }))], spiega: s.spiega });
}

export function domandeSegnavia(r) {
  const q = r.mescola(Object.keys(SIGNIFICATI)).slice(0, 2).map((t) => riconosci(r, t));
  for (const s of r.mescola(['sentiero', 'tempo', 'verso', 'vicina', 'km']).slice(0, 4)) q.push(cartello(r, s));
  q.push(sentieroGiusto(r), sentieroGiusto(r));
  for (const s of r.mescola(SITUAZIONI).slice(0, 2)) q.push(cosaFai(r, s));
  return r.mescola(q);
}

export function avvia(el, api) {
  eseguiQuiz(el, api, { domande: domandeSegnavia(casuale()), minimo: 7 });
}
