// Sezione 12 · Missione «Su e giù» (in coppia)
// Le basi, per il reparto: il navigatore guida l'esploratore alla bandiera su una carta con le curve di livello
// (cartina disegnata, come nelle sezioni 6–10: la freccia del nord può essere ruotata di X). Il percorso sale o scende di almeno 40 m: il navigatore lo dice prima
// all'esploratore, che con l'altimetro controlla se è vero.

import { missioneCampo } from './campo-missione.js';
import { quota } from '../motore/rilievo.js';

export const avvia = (el, api) => missioneCampo(el, api, { prefisso: '12.m1', ruotata: true, densita: 0.1, rilievo: true, titolo: 'Su e giù',
  prepara: (campo) => Math.abs(quota(campo.rilievo, campo.bandiera) - quota(campo.rilievo, campo.partenza)) >= 40,
  esploratore: { altimetro: true },
  istruzioniNav: 'Guida l\'esploratore alla bandiera 🚩. Sulla carta ci sono le <b>curve di livello</b> (ogni 10 m). Prima di partire, <b>diglielo</b>: dovrà salire o scendere? Di quanti metri, più o meno? Lui controllerà con l\'altimetro.',
  istruzioniEsp: 'Segui le indicazioni del navigatore. Lui ti dirà se dovrai <b>salire</b> o <b>scendere</b>: guarda l\'altimetro e controlla se ha ragione!' });
