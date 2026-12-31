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
    versione: '0.24.5',
    data: '31 dicembre 2026',
    testo: "Il <b>curvimetro</b> funziona come il righello: i punti si trascinano. Nella teoria della sezione 23, com'è fatto e perché è comodo. In «Segui con il pollice» si stima a occhio, con la regola dei tempi a portata di mano. Nella tabella di marcia della missione e della prova della sezione 23, <b>salita e discesa</b> si scrivono separate. Le <b>carte vere</b>: online o sul telefono, e puoi cambiare quando vuoi, dal livello o da Info. Le frecce dei pulsanti della <b>ghiera</b> ora girano come la ghiera che vedi. Nelle <b>parti della bussola</b> la parte da indovinare è gialla, ha un contorno scuro e pulsa: si vede anche da chi è daltonico.",
  },
  {
    versione: '0.24.4',
    data: '24 dicembre 2026',
    testo: "Il <b>nuovo logo</b> nella testata: la bussola e il nome, con la «i» fatta dall'ago.",
  },
  {
    versione: '0.24.3',
    data: '24 dicembre 2026',
    testo: "Il <b>logo</b> nella testata: la «i» di Triangola è l'ago della bussola.",
  },
  {
    versione: '0.24.2',
    data: '23 dicembre 2026',
    testo:
      "Sullo sfondo una <b>bussola di carta</b> disegnata a mano, con l'ago che oscilla, e due <b>sentieri tratteggiati</b> che si disegnano, ogni volta con un percorso e delle tappe diverse.",
  },
];
