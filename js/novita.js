// Le novità di ogni versione, per la pagina «Novità» (#/novita) e per il riquadro nella pagina iniziale.
// QUESTO FILE SI SCRIVE A MANO: quando pubblichi una versione, aggiungi in cima un blocco come quelli qui sotto.
//
//   versione   come in versione.js (es. '0.13.0'). Il riquadro nella pagina iniziale mostra il blocco della versione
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
    versione: '0.21.1',
    data: '',
    testo: '<b>La nostra regola dei tempi</b>: in 🧰 Strumenti ogni gruppo scrive la sua regola (o la calcola dai tempi di un\'uscita vera). La usano la tabella di marcia e il diario dei tratti.',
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
  {
    versione: '0.19.4',
    data: '22 dicembre 2026',
    testo:
      '<b>La bussola dritta si illumina</b>: quando appoggi la bussola sulla carta e le linee della capsula sono <b>esattamente</b> parallele alle righe della carta, con la N in alto, diventano verdi e compare «✓ dritta». Non si aggancia niente: allinearla resta compito tuo. Se non la vuoi, spegnila con «💡 Illumina la bussola quando è dritta».',
    rifatti: ['8.a2', '15.a2', '15.a3', '15.a4', '15.a5', '17.a2', '17.a7', '17.a8', '17.a9'],
    altro: [
      'Corretto: dalla 0.18.0 la versione nuova non si installava bene sul telefono, e alcune pagine (per esempio la teoria) restavano vecchie finché non le ricaricavi.',
    ],
  },
  {
    versione: '0.19.0',
    data: '22 dicembre 2026',
    testo:
      "Due <b>sezioni nuove per il reparto</b>: la 12 «L'altimetria: le basi» e la 13 «Bussola e carta: le basi», senza correzioni. Le sezioni del clan hanno due numeri in più (l'Approfondimento è la 23): i tuoi progressi sono stati spostati da soli. Nell'Approfondimento c'è una lezione nuova, <b>«Errori e interferenze»</b>: quanto sbagli, come gli errori si sommano, l'ago disturbato da macchine, tralicci e telefono, la bussola guasta e il triangolo d'errore.",
    livelli: [
      '14.a1',
      '14.a2',
      '14.a3',
      '14.m1',
      '14.p',
      '19.a7',
      '15.a1',
      '15.a2',
      '15.a3',
      '15.a4',
      '15.a5',
      '15.m1',
      '15.p',
      '25.9.a1',
      '25.9.a2',
      '25.9.a3',
      '25.9.a4',
      '25.9.a5',
      '25.9.m1',
    ],
  },
];
