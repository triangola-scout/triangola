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
    versione: '0.18.1',
    data: '',
    testo: 'A fine missione l\'esploratore vede sulla carta il <b>cammino che ha fatto</b> e la <b>strada più corta</b>, con il riepilogo dei tratti. Il navigatore può spegnere l\'<b>aggancio</b> al centro dei simboli.',
    altro: ['Corretto: nelle missioni sul campo l\'esploratore poteva incontrare pendii ripidi (⛰️) che sulla carta del navigatore non c\'erano. Ora quello che vede l\'esploratore è sempre anche sulla carta.'],
  },
  {
    versione: '0.18.0',
    data: '',
    testo: 'C\'è una <b>sezione 14 nuova, «Le coordinate»</b>: polari, chilometriche e geografiche, con teoria, allenamenti, due missioni in coppia e la prova finale. Le sezioni dalla 14 in poi hanno un numero in più (l\'Approfondimento è la 21): i tuoi progressi sono stati spostati da soli.',
    livelli: ['14.a1', '14.a2', '14.a3', '14.m1', '14.m2', '14.p'],
    altro: ['Nei livelli, con «Avanti» la pagina torna su, all\'inizio della domanda nuova.'],
  },
  {
    versione: '0.17.0',
    data: '',
    testo: 'Nella sezione 12 le righe della carta <b>si accendono e si spengono</b>: reticolo, meridiani e linee magnetiche. Guarda dove nascono la convergenza e la declinazione, anche su un fuso intero visto da lontano.',
    livelli: ['12.a5'],
    altro: ['Nella teoria della sezione 12 c\'è la figura del fuso, con i meridiani che si stringono verso il Polo.'],
  },
  {
    versione: '0.16.0',
    data: '',
    testo: 'Le sezioni 11, 12 e 13 cambiano ordine: prima <b>«Le conoscenze dell\'escursionista saggio»</b> (11), poi <b>«I tre nord»</b> (12) e <b>«Tecniche con bussola e carta»</b> (13). Dalla sezione 11 le carte sono come quelle vere: nord in alto, reticolo girato di pochi gradi, e lo <b>schemino del margine</b> per trovare l\'angolo rete–magnetico. I tuoi progressi sono stati spostati da soli.',
    livelli: ['12.a4', '11.p'],
    rifatti: ['12.a1', '12.a2', '12.p', '13.a1', '13.a7', '13.a8', '13.a9', '13.a2', '13.m1', '13.m2', '13.p'],
    altro: ['Colori uguali in tutti i disegni: blu il reticolo, rosso ★ il nord vero, viola tratteggiato il nord magnetico.', 'Nelle sezioni 6–10 le carte con la freccia girata si chiamano «cartine disegnate»: sulle carte topografiche vere il nord è in alto.'],
  },
  {
    versione: '0.15.0',
    data: '',
    testo: 'La sezione 12 era troppo piena: ora c\'è una <b>sezione 13 nuova</b>, «Le conoscenze dell\'escursionista saggio», con segnavia, pollice sulla carta, punti di controllo, punto di arresto e la carta in mano mentre cammini, più una missione in coppia e la prova finale. Le sezioni dalla 13 in poi hanno un numero in più (l\'Approfondimento è la 20, le carte vere la 21): i tuoi progressi sono stati spostati da soli.',
    livelli: ['11.m1', '11.p'],
    altro: ['Il test «🧪 Da dove parto?» ha le domande della sezione nuova e quelle nuove della 12.', 'Nella teoria, i riferimenti alle altre sezioni sono link: toccali per andarci.'],
  },
  {
    versione: '0.14.2',
    data: '',
    testo: 'Un allenamento nuovo nella sezione 12, «Dalla carta al terreno»: misuri l\'azimut sulla carta con la bussola e poi lo trovi sul posto.',
    livelli: ['13.a9'],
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
    livelli: ['21.1.a3'],
    rifatti: ['11.a5'],
  },
];
