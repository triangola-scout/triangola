// Modulo di feedback anonimo (Google Moduli). Il pulsante compila da solo il campo "Sezione e livello" e, se lo apri
// dalla pagina di un livello appena finito, anche "Risultato della partita" (stelle, esito, ruolo: js/gioco.js).
// Il numero di versione si cambia solo in versione.js (caricato da index.html)
export const VERSIONE = globalThis.TRIANGOLA_VERSIONE || "?";
// Mail del progetto in forma anti-spam, es. "triangola.scout [chiocciola] gmail [punto] com". Vuota = non mostrata.
export const MAIL = "";
const MODULO = "https://docs.google.com/forms/d/e/1FAIpQLSdLQXCS-11sfNhQ_O_6hmwig_rUGVjhGiHMsAXqNPLeu9LXXQ/viewform?usp=pp_url";
const CAMPO_SEZIONE = "entry.908656893", CAMPO_RISULTATO = "entry.794702187";

export function apriFeedback(dove, risultato){
  let u = `${MODULO}&${CAMPO_SEZIONE}=${encodeURIComponent(`sito v${VERSIONE} · ${dove}`)}`;
  if (risultato) u += `&${CAMPO_RISULTATO}=${encodeURIComponent(risultato)}`;
  window.open(u, "_blank", "noopener");
}
