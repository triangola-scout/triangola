// Progressi salvati solo sul dispositivo (localStorage). Nessun dato lascia il browser.
//
// Struttura:
//   { versione: 1, teoria: { "1": true }, livelli: { "1.a1": {fatto: true, quando: "2026-12-10"} } }
//
// Una sezione è "completata" quando la sua prova finale è fatta: è questo che dà il distintivo.

import {SEZIONI, sezione} from "./dati.js";

const CHIAVE = "triangola.progressi";
const vuoto = () => ({versione: 1, teoria: {}, livelli: {}});

function leggi(){
  try { return {...vuoto(), ...JSON.parse(localStorage.getItem(CHIAVE) || "{}")}; }
  catch(e){ return vuoto(); }
}
function scrivi(p){
  try { localStorage.setItem(CHIAVE, JSON.stringify(p)); } catch(e){ /* navigazione privata: i progressi restano solo in memoria */ }
}

let P = leggi();

export const teoriaLetta = n => !!P.teoria[n];
export function segnaTeoria(n){ P.teoria[n] = true; scrivi(P); }

export const livelloFatto = id => !!(P.livelli[id] && P.livelli[id].fatto);
export const stelleLivello = id => (P.livelli[id] && P.livelli[id].stelle) || 0;
export function segnaLivello(id, fatto, stelle){
  if (fatto) P.livelli[id] = {fatto: true, quando: new Date().toISOString().slice(0, 10), stelle: Math.max(stelle || 0, stelleLivello(id))};
  else delete P.livelli[id];
  scrivi(P);
}

export function sezioneCompletata(n){
  const s = sezione(n); if (!s) return false;
  const prova = s.livelli.find(l => l.tipo === "prova");
  return prova ? livelloFatto(prova.id) : false;
}
export function avanzamento(n){
  const s = sezione(n);
  const fatti = s.livelli.filter(l => livelloFatto(l.id)).length;
  return {fatti, totale: s.livelli.length};
}

// Sezioni consigliate prima, non ancora completate (solo un avviso: non blocca)
export const prerequisitiMancanti = n => sezione(n).prima.filter(k => !sezioneCompletata(k));

// Sezione 12: blocchi veri
export const sezioneAperta = n => { const s = sezione(n); return !s.bloccata || s.apreCon.every(sezioneCompletata); };
export function requisitiMancanti(livello){
  return (livello.richiede || []).filter(r => r.startsWith("s") ? !sezioneCompletata(r.slice(1)) : !livelloFatto(r));
}

// Esporta / importa: un codice da copiare su un altro dispositivo
export const esporta = () => btoa(unescape(encodeURIComponent(JSON.stringify(P))));
export function importa(codice){
  const dati = JSON.parse(decodeURIComponent(escape(atob(codice.trim()))));
  if (!dati || typeof dati !== "object" || !dati.livelli) throw new Error("codice non valido");
  P = {...vuoto(), ...dati}; scrivi(P);
}
export function azzera(){ P = vuoto(); scrivi(P); }

export const distintivi = () => SEZIONI.filter(s => sezioneCompletata(s.n)).map(s => s.n);
