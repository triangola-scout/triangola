// Le novità di ogni versione, per la pagina «Novità» (#/novita) e per il riquadro nella pagina iniziale.
// QUESTO FILE SI SCRIVE A MANO: quando pubblichi una versione, aggiungi in cima un blocco come quelli qui sotto.
//
//   versione   come in versione.js (es. '0.13.0'). Il riquadro nella pagina iniziale mostra il blocco della versione
//              del sito; se non c'è, il primo blocco dell'elenco.
//   data       facoltativa, come vuoi tu (es. '21 dicembre 2026'); vuota = non si vede
//   testo      facoltativo: due righe su cosa c'è di nuovo. Si può usare un po' di HTML (<b>, <i>, <br>)
//   livelli    facoltativo: gli id dei livelli nuovi o rifatti, come in dati.js (es. '12.m3', '19.4.m1').
//              Nella pagina diventano schede con sezione, titolo e tipo: toccandole si va alla sezione,
//              con il livello evidenziato. Un id che non esiste viene saltato (e segnalato nella console).
//   rifatti    facoltativo: come livelli, ma per quelli che c'erano già e sono cambiati (badge «rifatto»)
//   altro      facoltativo: altre novità, una frase ciascuna (strumenti, teoria, correzioni…). Un po' di HTML va bene.
//
// I blocchi più vecchi restano in fondo alla pagina, chiusi, sotto «Versioni precedenti».

export const NOVITA = [
  {
    versione: '0.14.0',
    data: '',
    testo: 'Nell\'Approfondimento arriva la bussola con la vite della declinazione: la regoli una volta e poi niente più conti.',
    livelli: ['19.1.a3'],
  },
  {
    versione: '0.13.12',
    data: '',
    altro: ['La bussola ora è trasparente, come una vera: appoggiata sulla carta, si vedono sotto la carta e i meridiani.'],
  },
  {
    versione: '0.13.11',
    data: '',
    testo: 'Un allenamento nuovo, «Che cima è quella?»: prendi l\'azimut nel panorama e lo porti sulla carta. E nella bussola lungo il sentiero la declinazione ora si corregge sulla ghiera.',
    livelli: ['12.a8'],
    rifatti: ['12.a2'],
  },
  {
    versione: '0.13.10',
    data: '',
    testo: 'In «Traccia l\'azimut sulla carta» la carta non è orientata: l\'ago non serve, e non va messo nella casa.',
    rifatti: ['12.a7'],
  },
  {
    versione: '0.13.9',
    data: '',
    testo: 'In «Traccia l\'azimut sulla carta» la bussola si appoggia sul punto e si ferma con il perno quando sei pronto, e nelle ultime domande c\'è la declinazione.',
    rifatti: ['12.a7'],
  },
  {
    versione: '0.13.8',
    data: '',
    testo: 'Un allenamento nuovo nella sezione 12: la bussola come goniometro, girata sul perno per tracciare un azimut sulla carta.',
    livelli: ['12.a7'],
    altro: ['Il test «🧪 Da dove parto?» ha cinque domande nuove sui livelli aggiunti: punti cardinali sulla carta, segnavia, declinazione e punto di arresto.'],
  },
  {
    versione: '0.13.7',
    data: '',
    testo: 'In «Cammina con la carta in mano», girando il telefono vero ora il telefono è la carta: la vista del sentiero resta ferma come il sentiero vero.',
    rifatti: ['12.m3'],
  },
  {
    versione: '0.13.6',
    data: '21 dicembre 2026',
    testo:
      "Nella bussola lungo il sentiero si sceglie tu su quale sentiero della carta appoggiare la bussola, e il suo bordo continua sull'erba fino al sentiero vero.",
    rifatti: ['12.a2'],
  },
  {
    versione: '0.13.2',
    data: '20 dicembre 2026',
    testo:
      "Il righello della sezione 4 si sistema con calma: i punti si trascinano, si tolgono toccandoli e c'è il tasto Cancella.",
    rifatti: ['4.a2', '4.m1', '4.p'],
    altro: ['Calcolatrice: dopo un risultato negativo (−240) si può continuare il conto (+ 360) senza «Errore».'],
  },
  {
    versione: '0.13.0',
    data: '19 dicembre 2026',
    testo:
      'Nuovi allenamenti sui sentieri, sui punti cardinali e sulle carte vere, una missione nuova per orientare la carta e due strumenti nuovi.',
    livelli: ['4.a3', '6.a3', '6.m3', '12.a3', '12.a5', '12.a6', '12.m3', '20.a5'],
    rifatti: ['12.a4'],
    altro: [
      'Strumento nuovo <b>Diario dei tratti</b>: cronometro per ogni tratto, la tabella di marcia effettiva, CSV e PDF.',
      'Strumento nuovo <b>Altimetro</b>: la quota dal GPS, da tarare con un punto di quota nota.',
      "Teoria della sezione 12: l'animazione della <b>bussola da pollice</b>.",
    ],
  },
];
