// Sezione 12 · Prova finale «Carta, bussola e declinazione» (in coppia): carta vera: convergenza (X) e
// declinazione (D) insieme; alla bandiera in al massimo 5 tratti e 1 urto.
import {missioneCampo} from "./campo-missione.js";
export const avvia = (el, api) => missioneCampo(el, api, {prefisso: "12.p", ruotata: "convergenza", declinazione: true, schemino: true, densita: .18, prova: {tratti: 5, urti: 1}, titolo: "Prova finale",
  istruzioniNav: "Guida l'esploratore alla bandiera 🚩 in <b>5 tratti al massimo</b>, con <b>1 urto al massimo</b>. È una carta vera: leggi lo <b>schemino del margine</b>, trova l'angolo rete–magnetico (convergenza e declinazione insieme) e correggi ogni angolo sulla rete prima di dettarlo: est si toglie, ovest si aggiunge.",
  istruzioniEsp: "Segui le indicazioni del navigatore: al massimo 5 tratti e 1 urto. Gira la ghiera con precisione!"});
