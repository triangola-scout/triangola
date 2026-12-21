// Sezione 11 · Allenamento «Spuntare i punti di controllo» (da soli)
// Prima di partire si legge sulla carta cosa si incontra lungo il sentiero, in ordine; camminando si «spunta»
// ogni cosa. Se arriva una cosa che non è nella lista, qualcosa non torna. Tre tipi di domande:
//   ordine     in che ordine incontri queste cose dal parcheggio alla meta?
//   torna?     hai passato il ponte e ora trovi la croce: sei sul sentiero giusto?
//   conferma   al bivio prendi il 211: quale cosa ti conferma che è quello giusto?
//   tempo      la cosa doveva arrivare dopo 15 minuti, ne sono passati 30: cosa fai?
import { casuale } from '../motore/caso.js';
import { eseguiQuiz, domandaScelta } from '../motore/quiz.js';
import { creaRete, reteSvg, prep } from './11-rete.js';

// i percorsi dal parcheggio alle tre mete (indici dei tratti) e la meta d'arrivo
const VERSO = [{ via: [0, 3], meta: 'E1' }, { via: [0, 1, 4], meta: 'E2' }, { via: [0, 1, 2], meta: 'F' }];
const carta = (rete) => `<div class="carta-box">${reteSvg(rete)}</div>`;
const lista = (cose) => cose.map((c) => `${c.icona} ${c.nome}`).join(' → ');

function percorso(r) {
  const rete = creaRete(r), v = r.scegli(VERSO), via = v.via.map((i) => rete.tratti[i]);
  return { rete, via, meta: rete.mete[v.meta], cose: via.flatMap((t) => t.cose) };
}

export function ordine(r) {
  const { rete, meta, cose } = percorso(r);
  const giusta = lista(cose), altre = new Set();
  for (let k = 0; k < 40 && altre.size < 3; k++) { const l = lista(r.mescola(cose)); if (l !== giusta) altre.add(l); }
  return domandaScelta(r, {
    testo: `Vai dal parcheggio 🅿️ ${prep('a', meta.nome)} ${meta.icona}. In che ordine incontri queste cose?`,
    figura: carta(rete),
    opzioni: [{ t: giusta, ok: true }, ...[...altre].map((t) => ({ t }))],
    spiega: `Segui con il dito i sentieri dal parcheggio ${prep('a', meta.nome)}: ${giusta}. È la lista da spuntare mentre cammini.`,
  });
}

export function torna(r) {
  const { rete, via, meta, cose } = percorso(r);
  const i = r.intero(Math.max(1, cose.length - 1)), passata = cose[i], prossima = cose[i + 1];
  const fuori = rete.tratti.filter((t) => !via.includes(t)).flatMap((t) => t.cose);
  const giusto = prossima && (r() < 0.5 || !fuori.length);
  const vista = giusto ? prossima : r.scegli(fuori);
  const suQuale = rete.tratti.find((t) => t.cose.includes(vista));
  return domandaScelta(r, {
    testo: `Vai ${prep('a', meta.nome)} ${meta.icona}. Hai appena passato ${passata.nome} ${passata.icona}, e adesso trovi ${vista.nome} ${vista.icona}. Sei sul sentiero giusto?`,
    figura: carta(rete),
    opzioni: [
      { t: `Sì: ${vista.nome} è la prossima cosa della mia lista`, ok: giusto },
      { t: `No: ${vista.nome} è su un altro sentiero, al bivio ho sbagliato`, ok: !giusto },
      { t: 'Non si può dire' },
    ],
    spiega: giusto ? `Sulla carta, dopo ${passata.nome} il tuo sentiero passa proprio ${prep('da', vista.nome)}: spunta anche questa e vai avanti.`
      : `${vista.nome.charAt(0).toUpperCase() + vista.nome.slice(1)} è sul sentiero ${suQuale.numero}, che non è il tuo. Fermati e torna all'ultimo bivio: lì hai preso la strada sbagliata.`,
  });
}

// «Il ponte doveva arrivare dopo 15 minuti, ne sono passati 30»: il tempo come scadenza del punto di controllo
// (4 km/h in piano: 15 minuti al chilometro, arrotondati a 5 minuti)
const minuti = (m) => Math.max(5, Math.round((m * 60) / 4000 / 5) * 5);
function tempo(r) {
  const { rete, via, meta, cose } = percorso(r);
  // una cosa del percorso e quanto dista dalla precedente (o dalla partenza)
  const i = 1 + r.intero(cose.length - 1), c = cose[i], prima = cose[i - 1];
  const trC = via.find((t) => t.cose.includes(c)), trP = via.find((t) => t.cose.includes(prima));
  const pos = (tr, x) => via.slice(0, via.indexOf(tr)).reduce((s2, t) => s2 + t.lunghezza, 0) + x.t * tr.lunghezza;
  const previsti = minuti(pos(trC, c) - pos(trP, prima)), passati = previsti * 2 + 5 * r.intero(3);
  return domandaScelta(r, {
    testo: `Vai ${prep('a', meta.nome)} ${meta.icona}. Dalla tua lista: dopo ${prima.nome} ${prima.icona}, ${c.nome} ${c.icona} arriva in circa <b>${previsti} minuti</b>. Sono passati <b>${passati} minuti</b>, e ancora niente. Cosa fai?`,
    figura: carta(rete),
    opzioni: [
      { t: `Mi fermo: probabilmente ho sbagliato strada. Torno ${prep('a', prima.nome)}, l'ultimo punto sicuro, e controllo`, ok: true },
      { t: 'Continuo: prima o poi arriverà' },
      { t: 'Accelero per recuperare il tempo' },
    ],
    spiega: `Ogni punto di controllo ha una «scadenza». Se ci metti molto più del previsto (qui il doppio), forse l'hai già passato senza vederlo o hai sbagliato a un bivio: fermati e torna all'ultimo punto sicuro, invece di allontanarti sempre di più.`,
  });
}

export function conferma(r) {
  const rete = creaRete(r), T = rete.tratti;
  // un bivio, il sentiero giusto e l'altro
  const bivio = r.scegli(['B1', 'B2']), usciti = T.filter((t) => t.da === bivio), giusto = r.scegli(usciti), altro = usciti.find((t) => t !== giusto);
  const meta = rete.mete[giusto.a] || rete.mete.F;
  const arrivo = T.find((t) => t.a === bivio);
  const sbagliate = [{ t: `${altro.cose[0].icona} ${altro.cose[0].nome}` }, { t: `${arrivo.cose[arrivo.cose.length - 1].icona} ${arrivo.cose[arrivo.cose.length - 1].nome}` }];
  const altraMeta = rete.mete[altro.a];
  if (altraMeta) sbagliate.push({ t: `${altraMeta.icona} ${altraMeta.nome}` });
  return domandaScelta(r, {
    testo: `Al bivio ${bivio === 'B1' ? 'più vicino al parcheggio' : 'più in alto'} prendi il sentiero <b>${giusto.numero}</b> verso ${meta.nome} ${meta.icona}. Quale cosa, poco dopo, ti conferma che è quello giusto?`,
    figura: carta(rete),
    opzioni: [{ t: `${giusto.cose[0].icona} ${giusto.cose[0].nome}`, ok: true }, ...sbagliate],
    spiega: `La prima cosa sul ${giusto.numero} dopo il bivio è ${giusto.cose[0].nome}: quando la trovi, il bivio è andato bene. ${arrivo.cose[arrivo.cose.length - 1].nome.charAt(0).toUpperCase() + arrivo.cose[arrivo.cose.length - 1].nome.slice(1)} l'hai passata prima del bivio, quindi non conferma niente.`,
  });
}

export function avvia(el, api) {
  const r = casuale();
  const domande = [ordine(r), ordine(r), torna(r), torna(r), torna(r), tempo(r), tempo(r), conferma(r), conferma(r), conferma(r)];
  eseguiQuiz(el, api, { domande: r.mescola(domande), minimo: 7 });
}
