// Le novità di ogni versione, per la pagina «Novità» (#/novita) e per il riquadro nella pagina iniziale.
// QUESTO FILE SI SCRIVE A MANO: quando pubblichi una versione, aggiungi in cima un blocco come quelli qui sotto.
//
//   versione   come in versione.js (es. '0.13.0'). Il riquadro nella pagina iniziale mostra il blocco della versione
//              del sito; se non c'è, il primo blocco dell'elenco.
//   data       facoltativa, come vuoi tu (es. '21 dicembre 2026'); vuota = non si vede
//   testo      facoltativo: due righe su cosa c'è di nuovo. Si può usare un po' di HTML (<b>, <i>, <br>)
//   livelli    facoltativo: gli id dei livelli nuovi o rifatti, come in dati.js (es. '13.m3', '21.4.m1').
//              Nella pagina diventano schede con sezione, titolo e tipo: toccandole si va alla sezione,
//              con il livello evidenziato. Un id che non esiste viene saltato (e segnalato nella console).
//   rifatti    facoltativo: come livelli, ma per quelli che c'erano già e sono cambiati (badge «rifatto»)
//   altro      facoltativo: altre novità, una frase ciascuna (strumenti, teoria, correzioni…). Un po' di HTML va bene.
//
// I blocchi più vecchi restano in fondo alla pagina, chiusi, sotto «Versioni precedenti».

export const NOVITA = [
  {
    versione: '0.19.0',
    data: '',
    testo: 'Nell\'Approfondimento c\'è una lezione nuova, <b>«Errori e interferenze»</b>: quanto sbagli, come gli errori si sommano, l\'ago disturbato da macchine, tralicci e telefono, la bussola guasta e il triangolo d\'errore.',
    livelli: ['21.9.a1', '21.9.a2', '21.9.a3', '21.9.a4', '21.9.a5', '21.9.m1'],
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
