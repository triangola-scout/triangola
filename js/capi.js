// La parte per i capi: #/capi (percorsi e schede attività) e #/capi/scheda/<id> (una scheda, stampabile).
// Aperta a tutti: nessun PIN, nessuna soluzione, nessun registro dei risultati (i ragazzi mostrano i distintivi).
// Progetto e regole: PROGETTO-CAPI.md. Le schede si scrivono qui sotto, come i livelli in dati.js.

import { SEZIONI } from './dati.js';
import { riquadroMie } from './capi-attivita.js';

const ETA = { lupetti: '🐺 Lupetti', reparto: '⛺ Reparto', clan: '🥾 Noviziato e clan' };
const DOVE = { sede: '🏠 In sede', cortile: '🌳 Cortile o parco', uscita: '🏔️ In uscita' };

// ---------------------------------------------------------------- le schede
export const SCHEDE = [
  {
    id: 'reparto-azimut',
    titolo: "La bussola e l'azimut",
    eta: 'reparto',
    durata: 90,
    ragazzi: 'da 8 a 32, a coppie',
    dove: ['sede', 'cortile'],
    sezioni: [4, 5],
    obiettivo: "Alla fine ogni ragazzo tiene la bussola nel modo giusto, si gira verso un azimut dato e sa dire l'azimut di un oggetto, con il telefono e con la bussola vera.",
    materiali: [
      'una bussola a basetta ogni due ragazzi (anche vecchie: basta che l\'ago sia buono)',
      'un telefono per coppia per gli allenamenti; due per coppia per la missione (navigatore ed esploratore)',
      '6 oggetti ben visibili da mettere intorno al cortile (bandierine, zaini, coni) e un foglio con i loro azimut',
      'nastro di carta per segnare il punto di partenza',
    ],
    fasi: [
      { minuti: 10, titolo: 'In cerchio: com\'è fatta e come si tiene', dove: 'sede',
        capo: 'Passa una bussola vera di mano in mano: la punta rossa, la ghiera, la freccia di direzione. Fa vedere come si tiene: piatta, davanti al petto, ferma. Poi «il rosso nella casa».',
        ragazzi: 'Ripetono il gesto con la bussola in mano.', teoria: 4 },
      { minuti: 20, titolo: 'Allenamento a coppie', dove: 'sede',
        capo: 'Forma le coppie e gira tra i gruppi. Chi finisce presto passa al livello dopo.',
        ragazzi: 'Un telefono per coppia, a turno: uno gioca, l\'altro controlla e poi si scambiano.', livelli: ['4.a1', '5.a1', '5.a2'] },
      { minuti: 25, titolo: 'Missione in coppia', dove: 'cortile',
        capo: 'Spiega i ruoli: il navigatore ha la carta, l\'esploratore il paesaggio e la bussola. I due non si guardano i telefoni: si parlano.',
        ragazzi: 'Due telefoni per coppia, lo stesso codice. A metà si scambiano i ruoli.', livelli: ['5.m1'] },
      { minuti: 25, titolo: 'Fuori, con la bussola vera', dove: 'cortile', fuori: true,
        capo: 'Dal punto di partenza (nastro) ogni oggetto ha il suo azimut. Dà a ogni coppia tre azimut da trovare e tre oggetti di cui misurare l\'azimut. Controlla con il foglio: va bene entro 5°.',
        ragazzi: 'Bussola vera: si girano verso l\'azimut, dicono che oggetto vedono; poi il contrario.' },
      { minuti: 10, titolo: 'Verifica', dove: 'sede',
        capo: 'Chiede cosa è stato più difficile. Chi vuole prova a casa la prova finale e la volta dopo mostra il distintivo.',
        ragazzi: 'Raccontano un errore che hanno fatto e come l\'hanno capito.', livelli: ['5.p'] },
    ],
    varianti: [
      { quando: 'Se piove', cosa: 'Tutto in sede: la missione si fa tra due stanze, la parte fuori con oggetti messi nel corridoio o in salone.' },
      { quando: 'Senza telefoni', cosa: 'Si fanno solo la prima e la quarta fase, più lunghe; i livelli diventano un compito per casa.' },
      { quando: 'Con pochi telefoni', cosa: 'Tre o quattro coppie giocano, le altre sono fuori con la bussola vera, poi si scambiano.' },
      { quando: 'Con più tempo', cosa: 'Un piccolo percorso a lettere e numeri: «10 passi a 120°, poi 6 passi a 200°…» fino a un tesoro.' },
    ],
    verifica: { prova: '5.p', domande: ['Dove deve stare la punta rossa dell\'ago quando cammini verso un azimut?', 'Perché non si legge la bussola vicino alla macchina?'] },
    collegamenti: 'Utile per le tappe della progressione personale sull\'orientamento, per chi prepara una specialità legata alla topografia e prima di un\'uscita di squadriglia.',
  },
  {
    id: 'lupetti-cardinali',
    titolo: 'Nord, sud, est, ovest',
    eta: 'lupetti',
    durata: 60,
    ragazzi: 'da 8 a 30, a sestiglie e poi in coppia',
    dove: ['sede', 'cortile'],
    sezioni: [1],
    obiettivo: "Alla fine ogni lupetto sa dove sono il nord, il sud, l'est e l'ovest della sua tana (e da che parte sorge il sole) e sa dire «è a nord-est» guardando un oggetto.",
    materiali: [
      'quattro cartelli grandi N, E, S, O (e quattro più piccoli NE, SE, SO, NO) da attaccare ai muri della tana',
      'una bussola vera, solo per i vecchi lupi: serve a mettere i cartelli al posto giusto prima della riunione',
      'un telefono per sestiglia per gli allenamenti (anche quelli dei vecchi lupi); due per coppia per la missione',
      'otto oggetti diversi da mettere in cerchio in cortile (zaino, pallone, cappellino, borraccia…)',
    ],
    fasi: [
      { minuti: 10, titolo: 'In cerchio: da dove arriva il sole?', dove: 'sede',
        capo: 'Prima della riunione ha attaccato i cartelli N, E, S, O sui muri (con la bussola). Chiede: «Da che parte entra il sole la mattina?». Fa scoprire che il sole sorge a est e tramonta a ovest, poi presenta i quattro punti e quelli in mezzo.',
        ragazzi: 'Indicano con il braccio teso il nord, il sud, l\'est e l\'ovest della tana. Poi i punti in mezzo: nord-est, sud-ovest…', teoria: 1 },
      { minuti: 10, titolo: 'Gioco: «Akela dice… est!»', dove: 'cortile', fuori: true,
        capo: 'In cortile, con i cartelli o con il sole come riferimento, chiama una direzione: tutti si girano di corsa da quella parte. Chi sbaglia fa un giro intorno al branco. Poi aumenta: «nord-ovest!», «il contrario dell\'est!».',
        ragazzi: 'Si girano verso la direzione chiamata, più veloci che possono.' },
      { minuti: 15, titolo: 'Allenamento a sestiglie', dove: 'sede',
        capo: 'Un telefono per sestiglia: a turno un lupetto gioca e gli altri lo aiutano. Un vecchio lupo gira tra le sestiglie.',
        ragazzi: 'Giocano a turno e si passano il telefono dopo ogni livello.', livelli: ['1.a1', '1.a2'] },
      { minuti: 15, titolo: 'Missione in coppia: il castello è a est', dove: 'sede',
        capo: 'Forma le coppie e spiega: uno vede tutto dall\'alto e dice dove andare, l\'altro si gira e trova l\'oggetto. Non si guardano i telefoni: si parlano. Se i telefoni sono pochi, giocano due coppie alla volta e le altre fanno la caccia in cortile (vedi le varianti).',
        ragazzi: 'Due telefoni per coppia, lo stesso codice. A metà si scambiano.', livelli: ['1.m1'] },
      { minuti: 10, titolo: 'Cerchio finale', dove: 'sede',
        capo: 'Ognuno dice una cosa che ha imparato. Chi vuole, a casa con un genitore, prova la prova finale e la volta dopo mostra il distintivo.',
        ragazzi: 'Raccontano dove è il nord di casa loro (lo scopriranno da dove sorge il sole).', livelli: ['1.p'] },
    ],
    varianti: [
      { quando: 'Se piove', cosa: '«Akela dice…» si gioca in salone, con i cartelli sui muri.' },
      { quando: 'Senza telefoni', cosa: 'Caccia agli oggetti in cortile: un vecchio lupo al centro dice «il pallone è a sud-est», la sestiglia corre a prenderlo. Poi tocca ai lupetti dire dove sono gli oggetti.' },
      { quando: 'Con pochi telefoni', cosa: 'Due coppie giocano la missione, le altre fanno la caccia agli oggetti in cortile, poi si scambiano.' },
      { quando: 'Per un grande gioco', cosa: 'La missione «Il castello è a est» diventa una caccia in cortile: ogni sestiglia ha un messaggio con le direzioni per trovare il tesoro.' },
    ],
    verifica: { prova: '1.p', domande: ['Da che parte sorge il sole? E da che parte tramonta?', 'Se guardi il nord, cosa hai dietro di te?'] },
    collegamenti: 'Prepara le prede e le specialità legate all\'esplorazione e alla natura, e le prime uscite: un lupetto che sa dov\'è l\'est trova la strada di casa con il sole.',
  },
  {
    id: 'clan-uscita',
    titolo: "Prepariamo l'uscita sulla carta",
    eta: 'clan',
    durata: 90,
    ragazzi: 'da 4 a 20, a coppie',
    dove: ['sede'],
    sezioni: [23],
    obiettivo: "Alla fine ogni coppia sa misurare un sentiero sulla carta, calcolare i tempi con la salita e la discesa, scegliere tappe e punti di controllo e compilare la tabella di marcia della prossima uscita vera.",
    materiali: [
      'un telefono a testa (o almeno uno per coppia); due per coppia per la missione',
      'la carta escursionistica della zona della prossima uscita (meglio due o tre copie) e un filo o un curvimetro',
      'un foglio con una tabella di marcia vuota per coppia (o lo strumento «Tabella di marcia» di Triangola!)',
      'se il clan ha già fatto uscite: i tempi veri di un percorso conosciuto, per la nostra regola dei tempi',
    ],
    fasi: [
      { minuti: 10, titolo: 'In cerchio: quanto ci mettiamo?', dove: 'sede',
        capo: 'Chiede quanto tempo serve per un percorso che il clan conosce. Poi presenta la regola: 15 minuti ogni chilometro, 15 ogni 100 metri di salita, 5 ogni 100 di discesa. Spiega la tabella di marcia, le tappe e il pollice.',
        ragazzi: 'Provano a stimare il tempo di un\'uscita già fatta e lo confrontano con quello vero.', teoria: 23 },
      { minuti: 20, titolo: 'Allenamento: misurare e calcolare', dove: 'sede',
        capo: 'A coppie o da soli. Ricorda che la calcolatrice è negli Strumenti, in alto. Chi finisce presto passa al livello dopo.',
        ragazzi: 'Misurano i sentieri con il curvimetro, contano le curve di livello e calcolano i tempi.', livelli: ['23.a1', '23.a2', '23.a3'] },
      { minuti: 20, titolo: 'Allenamento: tappe, cartelli, pianificare', dove: 'sede',
        capo: 'Fa notare la differenza tra la strada più corta e quella più veloce. Chiede: «Dove mettereste un punto di controllo?».',
        ragazzi: 'Scelgono le tappe, leggono i cartelli dei sentieri e pianificano un percorso intero.', livelli: ['23.a4', '23.a5', '23.a7'] },
      { minuti: 25, titolo: 'Missione in coppia: la tabella di marcia', dove: 'sede',
        capo: 'Il navigatore prepara la tabella e guida, l\'esploratore cammina con l\'altimetro. A metà si scambiano.',
        ragazzi: 'Due telefoni per coppia, lo stesso codice. Il navigatore controlla la tabella prima di partire.', livelli: ['23.m1'] },
      { minuti: 15, titolo: 'Sulla carta vera: la nostra uscita', dove: 'sede',
        capo: 'Distribuisce la carta della prossima uscita. Ogni coppia prepara una parte del percorso; alla fine si mette tutto insieme e si confronta con i tempi del clan (lo strumento «La nostra regola dei tempi»).',
        ragazzi: 'Misurano con il filo, contano le curve, compilano la tabella di marcia della loro parte.' },
    ],
    varianti: [
      { quando: 'Senza telefoni', cosa: 'Le prime due fasi diventano esercizi sulla carta vera con il filo; la missione si fa all\'aperto, seguendo la tabella preparata.' },
      { quando: 'Con più tempo', cosa: 'Un\'uscita di un giorno vera con la tabella preparata: a ogni tappa si scrive l\'ora reale e la volta dopo si calcola la regola dei tempi del clan.' },
      { quando: 'Per il noviziato', cosa: 'Si fa la prima fase con più calma e si lasciano le tappe a un secondo incontro; l\'ultima fase si fa tutti insieme su una sola carta.' },
      { quando: 'Prima di una route', cosa: 'L\'ultima fase diventa tutta la preparazione della route: ogni coppia prepara un giorno.' },
    ],
    verifica: { prova: '23.p', domande: ['Perché la strada più corta non è sempre la più veloce?', 'Come scegliete un punto di controllo?', 'Quanto avete sbagliato nei tempi dell\'ultima uscita, e perché?'] },
    collegamenti: 'Utile per preparare uscite e route, per la carta di clan e per chi cura la logistica; dopo, la sezione 26 fa tracciare i sentieri sulle carte vere.',
  },
  // le altre schede: in preparazione (vedi PROGETTO-CAPI.md)
  { id: 'lupetti-bussola', titolo: 'Conosci la bussola', eta: 'lupetti', durata: 60, sezioni: [2], bozza: true },
  { id: 'reparto-carta', titolo: 'La carta e la scala', eta: 'reparto', durata: 90, sezioni: [6, 7], bozza: true },
  { id: 'reparto-triangolazione', titolo: 'Dove sono? La triangolazione', eta: 'reparto', durata: 90, sezioni: [10], bozza: true },
];

// ---------------------------------------------------------------- i percorsi (quante volte, in che ordine)
export const PERCORSI = [
  { eta: 'lupetti', incontri: ['lupetti-cardinali', 'lupetti-bussola', 'Grande gioco: «Il castello è a est» (sezione 1, in coppia)'] },
  { eta: 'reparto', incontri: ['Sezione 3: il nord senza bussola (sole, ombra, stelle)', 'reparto-azimut', 'reparto-carta', 'Sezione 8: orientare la carta', 'Sezione 9: marciare all\'azimut', 'reparto-triangolazione', 'Sezione 11: l\'intersezione in avanti', 'Sezione 12 come grande gioco o in uscita'] },
  { eta: 'clan', incontri: ['Sezioni 14–15: altimetria e bussola sulla carta', 'Sezioni 16–17: i tre nord e le tecniche', 'Sezione 18: le coordinate', 'Sezioni 19–20: quote e pendenze', 'clan-uscita', 'L\'uscita vera (sezione 26, con le carte vere)'] },
];

// ---------------------------------------------------------------- le pagine
const livello = (id) => {
  for (const s of SEZIONI) { const l = s.livelli.find((x) => x.id === id); if (l) return { s, l }; }
  return null;
};
// promemoria per i capi: la rete serve la prima volta. Grande all'inizio; con la ✕ diventa un bottoncino «📶» accanto
// a «Presenta», che lo riapre. Non sparisce mai del tutto (la scelta resta sul telefono).
const CHIAVE_RETE = 'triangola.capi.rete';
const reteMini = () => { try { return !!localStorage.getItem(CHIAVE_RETE); } catch { return false; } };
export function avvisoRete() {
  return `<div class="capi-rete no-stampa" role="note"${reteMini() ? ' hidden' : ''}>📶 <span><b>Prima della riunione</b>: fate aprire Triangola! ai ragazzi una volta con la rete, meglio se la installano come app. Così in sede funziona anche senza campo: in fondo alla pagina compare «✓ pronta anche senza rete».</span><button class="capi-rete-x" aria-label="Riduci il promemoria" title="Riduci (resta un bottoncino accanto a Presenta)">✕</button></div>`;
}
export const pulsanteRete = () => `<button class="btn capi-rete-mini" aria-label="Promemoria: prima della riunione" title="Prima della riunione: rete e app"${reteMini() ? '' : ' hidden'}>📶 Prima della riunione</button>`;
export function collegaAvvisoRete(main) {
  const grande = main.querySelector('.capi-rete'), mini = main.querySelector('.capi-rete-mini');
  const metti = (piccolo) => {
    try { if (piccolo) localStorage.setItem(CHIAVE_RETE, 'mini'); else localStorage.removeItem(CHIAVE_RETE); } catch { /* niente */ }
    if (grande) grande.hidden = piccolo;
    if (mini) mini.hidden = !piccolo;
  };
  const x = main.querySelector('.capi-rete-x');
  if (x) x.onclick = () => metti(true);
  if (mini) mini.onclick = () => { metti(false); grande?.scrollIntoView({ block: 'center', behavior: 'smooth' }); };
}
const AVVISO = `<div class="msg capi-avviso">🧭 <b>Questa è la parte per i capi</b>: idee e schede per fare orientamento con il branco, il reparto o il clan. Cercavi il gioco? <a href="#/">Vai al percorso</a></div>`;

export function paginaCapi(main) {
  const sch = (id) => SCHEDE.find((s) => s.id === id);
  main.innerHTML = `<p><a href="#/" class="indietro">← Percorso</a></p><h2>🧭 Per i capi</h2>${AVVISO}
    <section class="scheda">
      <h3>Triangola! in un'attività</h3>
      <p>I ragazzi giocano <b>in coppia</b>: uno ha la carta, l'altro il paesaggio e la bussola, e si parlano. Ogni scheda qui sotto è un'attività pronta, con i tempi, i materiali e una parte <b>fuori con la bussola vera</b>: il gioco prepara al terreno, non lo sostituisce.</p>
      <details><summary><b>Telefoni, rete, dati: le domande di tutti</b></summary>
        <ul>
          <li><b>Quanti telefoni?</b> Uno per coppia per gli allenamenti, due per coppia per le missioni. Si può fare a turni, e ogni scheda ha la variante senza telefoni.</li>
          <li><b>Serve la rete?</b> Solo la prima volta, per aprire il sito. Poi funziona anche offline (si può installare come app): quando è pronta, in fondo alla pagina compare «✓ pronta anche senza rete».</li>
          <li><b>E i dati dei ragazzi?</b> Nessun account, nessun dato raccolto: tutto resta sul telefono. Le missioni in coppia funzionano senza internet: i due telefoni non si parlano, si parlano i ragazzi.</li>
          <li><b>E le mie attività?</b> Restano solo sul tuo telefono: nessuno le può leggere, nemmeno noi. Le mandi ad altri capi solo con il link «Condividi».</li>
          <li><b>Come verifico?</b> Ogni prova finale dà un distintivo: i ragazzi te lo mostrano dalla pagina «🏅 I miei distintivi». Il resto lo vedi fuori, con la bussola vera.</li>
        </ul></details>
    </section>
    ${riquadroMie()}
    <h3>Percorsi suggeriti</h3>
    ${PERCORSI.map((p) => `<section class="scheda capi-percorso"><h4>${ETA[p.eta]} · ${p.incontri.length} incontri</h4><ol>${p.incontri.map((x) => (sch(x) ? `<li><a href="#/capi/scheda/${x}">${sch(x).titolo}</a>${sch(x).bozza ? ' <span class="hint">(scheda in preparazione)</span>' : ''}</li>` : `<li>${x}</li>`)).join('')}</ol></section>`).join('')}
    <h3>Schede attività</h3>
    <div class="capi-schede">${SCHEDE.map((s) => `<a class="sez${s.bozza ? ' capi-bozza' : ''}" href="#/capi/scheda/${s.id}"><span class="num">${s.durata}′</span><span class="txt"><b>${s.titolo}</b><span>${ETA[s.eta]} · sezioni ${s.sezioni.join(', ')}${s.bozza ? ' · in preparazione' : ''}</span></span></a>`).join('')}</div>`;
}

export function paginaScheda(main, id) {
  const s = SCHEDE.find((x) => x.id === id);
  if (!s) return paginaCapi(main);
  const testa = `<p><a href="#/capi" class="indietro">← Per i capi</a></p><div class="capi-foglio"><p class="stampa-solo capi-foglio-testa">🧭 Triangola! · scheda per i capi</p><h2>${s.titolo}</h2>${AVVISO}
    <p class="capi-dati"><span>${ETA[s.eta]}</span><span>⏱️ ${s.durata} minuti</span>${s.ragazzi ? `<span>👥 ${s.ragazzi}</span>` : ''}${(s.dove || []).map((d) => `<span>${DOVE[d]}</span>`).join('')}<span>📚 sezioni ${s.sezioni.map((n) => `<a href="#/sezione/${n}">${n}</a>`).join(', ')}</span></p>${s.bozza ? '' : avvisoRete()}`;
  if (s.bozza) {
    main.innerHTML = testa + `</div><div class="msg">✏️ Questa scheda è in preparazione. Intanto trovi tutto nelle sezioni ${s.sezioni.map((n) => `<a href="#/sezione/${n}">${n}</a>`).join(', ')}: ogni teoria ha un riquadro «Per i capi».</div>`;
    return;
  }
  const lv = (ids) => (ids || []).map((x) => { const t = livello(x); return t ? `<a class="capi-livello" href="#/gioca/${x}">${t.l.tipo === 'missione' ? '👥' : t.l.tipo === 'prova' ? '🏅' : '🎯'} ${x} · ${t.l.titolo}</a>` : ''; }).join(' ');
  let tempo = 0;
  main.innerHTML = testa + `
    <p class="row"><a class="btn primario" href="#/capi/presenta/scheda:${s.id}">▶️ Presenta ai ragazzi</a>${pulsanteRete()}<a class="btn" href="#/capi/vedi/scheda:${s.id}">📋 Copiala tra le mie e cambiala</a></p>
    <section class="scheda"><h3>🎯 Obiettivo</h3><p>${s.obiettivo}</p></section>
    <section class="scheda"><h3>🎒 Materiali</h3><ul>${s.materiali.map((m) => `<li>${m}</li>`).join('')}</ul></section>
    <section class="scheda"><h3>🗒️ Scaletta</h3>
      <ol class="capi-fasi">${s.fasi.map((f) => { const da = tempo; tempo += f.minuti; return `<li><div class="capi-fase-testa"><b>${f.titolo}</b><span class="hint">${da}′–${tempo}′ · ${DOVE[f.dove] || ''}${f.fuori ? ' · 🧭 bussola vera' : ''}</span></div>
        <p><b>Il capo:</b> ${f.capo}</p><p><b>I ragazzi:</b> ${f.ragazzi}</p>
        ${f.teoria ? `<p><a href="#/teoria/${f.teoria}">📖 Teoria della sezione ${f.teoria}</a></p>` : ''}${f.livelli ? `<p>${lv(f.livelli)}</p>` : ''}</li>`; }).join('')}</ol></section>
    <section class="scheda"><h3>🔀 Varianti</h3><ul>${s.varianti.map((v) => `<li><b>${v.quando}:</b> ${v.cosa}</li>`).join('')}</ul></section>
    <section class="scheda"><h3>🏅 Verifica</h3><p>La prova finale: ${lv([s.verifica.prova])}. Chi la supera ha il distintivo e te lo mostra.</p>
      <p>Per la chiacchierata finale:</p><ul>${s.verifica.domande.map((d) => `<li>${d}</li>`).join('')}</ul></section>
    ${s.collegamenti ? `<section class="scheda"><h3>🔗 Collegamenti</h3><p>${s.collegamenti}</p></section>` : ''}
    </div><p class="centro"><button class="btn" id="stampaScheda">🖨️ Stampa o salva in PDF</button></p>`;
  document.body.classList.add('stampa-capi');
  main.querySelector('#stampaScheda').onclick = () => window.print();
  collegaAvvisoRete(main);
}
