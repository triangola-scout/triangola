// Le novità di ogni versione, per la pagina «Novità» (#/novita) e per il riquadro nella pagina iniziale.
// QUESTO FILE SI SCRIVE A MANO: quando pubblichi una versione, aggiungi in cima un blocco come quelli qui sotto.
//
//   versione   come in versione.js (es. '0.13.0'). Il riquadro nella pagina iniziale mostra il blocco della versione
//              del sito; se non c'è, il primo blocco dell'elenco.
//   data       facoltativa, come vuoi tu (es. '21 dicembre 2026'); vuota = non si vede
//   testo      facoltativo: due righe su cosa c'è di nuovo. Si può usare un po' di HTML (<b>, <i>, <br>)
//   livelli    facoltativo: gli id dei livelli nuovi o rifatti, come in dati.js (es. '12.m3', '20.4.m1').
//              Nella pagina diventano schede con sezione, titolo e tipo: toccandole si va alla sezione,
//              con il livello evidenziato. Un id che non esiste viene saltato (e segnalato nella console).
//   rifatti    facoltativo: come livelli, ma per quelli che c'erano già e sono cambiati (badge «rifatto»)
//   altro      facoltativo: altre novità, una frase ciascuna (strumenti, teoria, correzioni…). Un po' di HTML va bene.
//
// I blocchi più vecchi restano in fondo alla pagina, chiusi, sotto «Versioni precedenti».

export const NOVITA = [
  {
    versione: '0.15.0',
    data: '',
    testo: 'La sezione 12 era troppo piena: ora c\'è una <b>sezione 13 nuova</b>, «Le conoscenze dell\'escursionista saggio», con segnavia, pollice sulla carta, punti di controllo, punto di arresto e la carta in mano mentre cammini, più una missione in coppia e la prova finale. Le sezioni dalla 13 in poi hanno un numero in più (l\'Approfondimento è la 20, le carte vere la 21): i tuoi progressi sono stati spostati da soli.',
    livelli: ['13.m1', '13.p'],
    altro: ['Il test «🧪 Da dove parto?» ha le domande della sezione nuova e quelle nuove della 12.', 'Nella teoria, i riferimenti alle altre sezioni sono link: toccali per andarci.'],
  },
  {
    versione: '0.14.2',
    data: '',
    testo: 'Un allenamento nuovo nella sezione 12, «Dalla carta al terreno»: misuri l\'azimut sulla carta con la bussola e poi lo trovi sul posto.',
    livelli: ['12.a9'],
  },
  {
    versione: '0.14.1',
    data: '',
    altro: ['In «Cammina con la carta in mano» l\'ago della bussola da pollice si muove mentre cammini, seguendo le curve del sentiero.'],
  },
  {
    versione: '0.14.0',
    data: '',
    testo: 'Nell\'Approfondimento arriva la bussola con la vite della declinazione: la regoli una volta e poi niente più conti. E «Cammina con la carta in mano» ha sentieri in tutte le direzioni e si parte orientando la carta.',
    livelli: ['20.1.a3'],
    rifatti: ['13.a5'],
  },
];
