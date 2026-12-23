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
    versione: '0.24.1',
    data: '',
    testo: "Sullo sfondo una <b>bussola di carta</b> disegnata a mano, con l'ago che oscilla, e un <b>sentiero tratteggiato</b> che cammina.",
  },
  {
    versione: '0.24.0',
    data: '23 dicembre 2026',
    testo:
      "Un po' di <b>movimento</b>: il distintivo che entra con un lampo, le stelle che si accendono una alla volta, un lampo verde quando rispondi giusto e uno scossone quando sbagli. La bussola resta ferma e veloce come prima.",
  },
];
