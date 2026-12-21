// Sezione 19 · Prova finale «Uscita a più tappe» (in coppia): quattro tappe, carta vera (convergenza e declinazione),
// tabella di marcia da preparare e al massimo 2 urti.
import {tabella} from "./19-tabella.js";
export const avvia = (el, api) => tabella(el, api, {prefisso: "19.p", n: 4, ruotata: "convergenza", prova: {urti: 2}, titolo: "Prova finale"});
