// Le novità di ogni versione, per la pagina «Novità» (#/novita) e per la pastiglia «✨ Novità» nella pagina iniziale (con il pallino finché non la apri).
// QUESTO FILE SI SCRIVE A MANO: quando pubblichi una versione, aggiungi in cima un blocco come quelli qui sotto.
//
//   versione   come in versione.js (es. '0.13.0'). La pagina Novità mostra per primo il blocco della versione
//              del sito; se non c'è, il primo blocco dell'elenco.
//   data       facoltativa, come vuoi tu (es. '21 dicembre 2026'); vuota = non si vede
//   testo      facoltativo: due righe su cosa c'è di nuovo. Si può usare un po' di HTML (<b>, <i>, <br>)
//   livelli    facoltativo: gli id dei livelli nuovi o rifatti, come in dati.js (es. '17.m3', '25.4.m1').
//              Nella pagina diventano schede con sezione, titolo e tipo: toccandole si va alla sezione,
//              con il livello evidenziato. Un id che non esiste viene saltato (e segnalato nella console).
//   rifatti    facoltativo: come livelli, ma per quelli che c'erano già e sono cambiati (badge «rifatto»)
//   altro      facoltativo: altre novità, una frase ciascuna (strumenti, teoria, correzioni…). Un po' di HTML va bene.
//
// I blocchi più vecchi restano in fondo alla pagina, chiusi, sotto «Versioni precedenti».

export const NOVITA = [
  {
    versione: '0.23.3',
    data: '',
    testo: 'I livelli si chiamano <b>Allenamento 1, 2, 3…</b> e <b>Missione 1, 2…</b>, anche nella presentazione dei capi. Nella ricerca puoi scrivere anche il codice di un livello, come 4.a1.',
  },
  {
    versione: '0.23.2',
    data: '',
    testo: 'Pagina iniziale più chiara: <i>«Si parlano e trovano la strada»</i>.',
  },
  {
    versione: '0.23.1',
    data: '',
    testo: "<b>«Continua» riparte dall'ultimo livello che hai giocato</b> e ti ricorda le sezioni che hai lasciato indietro.",
  },
  {
    versione: '0.23.0',
    data: '23 dicembre 2026',
    testo: 'Nuova <b>Home page!</b>',
  },
  {
    versione: '0.22.0',
    data: '23 dicembre 2026',
    testo:
      "Aggiunta sezione dei capi, <b>attività pronte all'uso</b> e <b>strumenti</b> per la pianificazione delle attività con i ragazzi!",
  },
  {
    versione: '0.21.1',
    data: '23 dicembre 2026',
    testo:
      "<b>La nostra regola dei tempi</b>: in 🧰 Strumenti ogni gruppo scrive la sua regola (o la calcola dai tempi di un'uscita vera). La usano la tabella di marcia e il diario dei tratti.",
  },
  {
    versione: '0.21.0',
    data: '23 dicembre 2026',
    testo:
      "<b>Preparare un'uscita sulla carta</b>: una carta escursionistica con i sentieri numerati e i cartelli ai bivi. Misura i sentieri con il curvimetro, conta salita e discesa, metti le tappe, leggi i cartelli, segui il percorso con il pollice e pianifica un'uscita intera.",
    livelli: ['23.a2', '23.a3', '23.a4', '23.a5', '23.a6', '23.a7', '20.a4', '20.m2', '26.a6'],
    altro: [
      "Nella pagina iniziale c'è il riquadro «🧰 Gli strumenti di Triangola!»: calcolatrice, bussola da carta, GPS e altro, anche per le uscite vere.",
      "La 🧮 calcolatrice ha i tasti <b>tan</b> e <b>tan⁻¹</b> (in gradi): dalla pendenza all'angolo e viceversa.",
      "Sul telefono il panorama dell'esploratore non sborda più a destra: i pulsanti per girarsi stanno su due file.",
    ],
  },
  {
    versione: '0.20.2',
    data: '22 dicembre 2026',
    testo:
      'Nei <b>punti cardinali sulla carta girata</b> la rosa dei venti parte al centro con la N in alto: allinearla tocca a te. Ora si trascina bene con il dito e si può nascondere.',
    rifatti: ['8.a3'],
    altro: ['«⛶ schermo intero» anche in fondo alla pagina.'],
  },
  {
    versione: '0.20.1',
    data: '22 dicembre 2026',
    testo:
      "Un pulsante discreto <b>⛶</b> in alto mette l'app a <b>schermo intero</b>: utile anche se sul tuo telefono la barra in alto copre un pezzo di Triangola!.",
    rifatti: ['3.a1'],
  },
  {
    versione: '0.20.0',
    data: '22 dicembre 2026',
    testo:
      'Le prime sezioni rivedute: la <b>2 «Conosci la bussola»</b> per i lupetti, la <b>3 «Il nord senza bussola»</b> nuova (sole, ombra, bastone, stella polare) e la <b>4 «Usare la bussola»</b>. Le sezioni dopo hanno due numeri in più: i tuoi progressi si spostano da soli.',
    livelli: ['1.a1', '2.m1', '2.m2', '2.m3', '2.p', '3.a2', '3.a3', '3.m1', '3.p'],
    rifatti: ['3.a1', '4.a1', '4.a2', '4.m1', '4.m2', '4.p'],
    altro: ["Test d'ingresso aggiornato, con il pulsante «Azzera le risposte» per ricominciare da capo."],
  },
];
