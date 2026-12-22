// Le novità di ogni versione, per la pagina «Novità» (#/novita) e per il riquadro nella pagina iniziale.
// QUESTO FILE SI SCRIVE A MANO: quando pubblichi una versione, aggiungi in cima un blocco come quelli qui sotto.
//
//   versione   come in versione.js (es. '0.13.0'). Il riquadro nella pagina iniziale mostra il blocco della versione
//              del sito; se non c'è, il primo blocco dell'elenco.
//   data       facoltativa, come vuoi tu (es. '21 dicembre 2026'); vuota = non si vede
//   testo      facoltativo: due righe su cosa c'è di nuovo. Si può usare un po' di HTML (<b>, <i>, <br>)
//   livelli    facoltativo: gli id dei livelli nuovi o rifatti, come in dati.js (es. '15.m3', '23.4.m1').
//              Nella pagina diventano schede con sezione, titolo e tipo: toccandole si va alla sezione,
//              con il livello evidenziato. Un id che non esiste viene saltato (e segnalato nella console).
//   rifatti    facoltativo: come livelli, ma per quelli che c'erano già e sono cambiati (badge «rifatto»)
//   altro      facoltativo: altre novità, una frase ciascuna (strumenti, teoria, correzioni…). Un po' di HTML va bene.
//
// I blocchi più vecchi restano in fondo alla pagina, chiusi, sotto «Versioni precedenti».

export const NOVITA = [
  {
    versione: '0.19.1',
    data: '',
    testo: '<b>La bussola dritta si illumina</b>: quando appoggi la bussola sulla carta e le linee della capsula sono <b>esattamente</b> parallele alle righe della carta, con la N in alto, diventano verdi e sotto la lente compare «✓ dritta». Non si aggancia niente: allinearla resta compito tuo. Se non la vuoi, spegnila con «💡 Illumina la bussola quando è dritta».',
    rifatti: ['13.a2', '13.a3', '13.a4', '13.a5', '15.a2', '15.a7', '15.a8', '15.a9'],
  },
  {
    versione: '0.19.0',
    data: '',
    testo: 'Due <b>sezioni nuove per il reparto</b>: la 12 «L\'altimetria: le basi» e la 13 «Bussola e carta: le basi», senza correzioni. Le sezioni del clan hanno due numeri in più (l\'Approfondimento è la 23): i tuoi progressi sono stati spostati da soli. Nell\'Approfondimento c\'è una lezione nuova, <b>«Errori e interferenze»</b>: quanto sbagli, come gli errori si sommano, l\'ago disturbato da macchine, tralicci e telefono, la bussola guasta e il triangolo d\'errore.',
    livelli: ['12.a1', '12.a2', '12.a3', '12.m1', '12.p', '17.a7', '13.a1', '13.a2', '13.a3', '13.a4', '13.a5', '13.m1', '13.p', '23.9.a1', '23.9.a2', '23.9.a3', '23.9.a4', '23.9.a5', '23.9.m1'],
  },
  {
    versione: '0.18.2',
    data: '21 dicembre 2026',
    altro: [
      "Navigatore: dopo aver misurato con il goniometro, «🧒 Segna qui l'esploratore» mette il segno proprio dove arriva il goniometro.",
    ],
  },
  {
    versione: '0.18.1',
    data: '21 dicembre 2026',
    testo:
      "A fine missione l'esploratore vede sulla carta il <b>cammino che ha fatto</b> e la <b>strada più corta</b>, con il riepilogo dei tratti. Il navigatore può spegnere l'<b>aggancio</b> al centro dei simboli.",
    altro: [
      "Corretto: nelle missioni sul campo l'esploratore poteva incontrare pendii ripidi (⛰️) che sulla carta del navigatore non c'erano. Ora quello che vede l'esploratore è sempre anche sulla carta.",
    ],
  },
];
