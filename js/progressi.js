// Progressi salvati solo sul dispositivo (localStorage). Nessun dato lascia il browser.
//
// Struttura:
//   { versione: 5, teoria: { "1": true }, livelli: { "1.a1": {fatto: true, quando: "2026-12-10", stelle: 3} } }
//
// Versioni dei dati:
//   1  percorso a 12 sezioni
//   2  percorso a 13 sezioni: è stata inserita la nuova sezione 2 «La bussola»,
//      quindi i livelli dalla vecchia sezione 2 in poi scalano di uno (2.a1 → 3.a1…).
//      La teoria 2 resta la 2: il file teoria/02.html è passato alla nuova sezione.
//   3  percorso a 14 sezioni: è stata inserita la sezione 5 «Il reticolo»,
//      quindi livelli e teorie dalla vecchia sezione 5 in poi scalano di uno (5.a1 → 6.a1…).
//   4  percorso a 18 sezioni: nuove sezioni 11 «I tre nord», 12 «Tecniche con bussola e carta»,
//      14 «Sapere sempre dove sei» e 17 «Ritrovare il sentiero». Le vecchie 11, 12, 13 e 14
//      diventano 13, 15, 16 e 18 (11.a1 → 13.a1, 12.m1 → 15.m1, 13.p → 16.p, 14.1 → 18.1).
//   5  percorso a 19 sezioni: nuova sezione 14 «Pendenze e distanza reale». Le sezioni dalla 14 alla 18
//      scalano di uno (14.a1 → 15.a1, 18.p → 19.p…).
//   6  percorso a 19 sezioni normali più le 2 speciali: nuova sezione 13 «Le conoscenze dell'escursionista
//      saggio», con cinque allenamenti presi dalla 12 (12.a3 → 13.a1, 12.a4 → 13.a2, 12.a5 → 13.a3,
//      12.a6 → 13.a4, 12.m3 → 13.a5). Le sezioni dalla 13 alla 20 scalano di uno, anche le speciali
//      (13.a1 → 14.a1, 18.p → 19.p, Approfondimento 19 → 20 con le lezioni 19.1 → 20.1, carte reali 20 → 21).
//
// Una sezione è "completata" quando la sua prova finale è fatta: è questo che dà il distintivo.

import {SEZIONI, sezione, lezione} from "./dati.js";

const CHIAVE = "triangola.progressi";
const VERSIONE_DATI = 10;
const vuoto = () => ({versione: VERSIONE_DATI, teoria: {}, livelli: {}});

// Porta i progressi salvati con una versione vecchia alla struttura attuale
function aggiorna(p){
  if ((p.versione || 1) < 2){
    const sposta = (n, da) => n >= da ? n + 1 : n;
    const livelli = {};
    for (const [id, v] of Object.entries(p.livelli || {})){
      const [n, resto] = id.split(/\.(.*)/);
      livelli[`${sposta(Number(n), 2)}.${resto}`] = v;
    }
    const teoria = {};
    for (const [n, v] of Object.entries(p.teoria || {})) teoria[sposta(Number(n), 3)] = v;
    p = {...p, livelli, teoria, versione: 2};
  }
  if (p.versione < 3){
    const sposta = n => n >= 5 ? n + 1 : n;
    const livelli = {};
    for (const [id, v] of Object.entries(p.livelli || {})){
      const [n, resto] = id.split(/\.(.*)/);
      livelli[`${sposta(Number(n))}.${resto}`] = v;
    }
    const teoria = {};
    for (const [n, v] of Object.entries(p.teoria || {})) teoria[sposta(Number(n))] = v;
    p = {...p, livelli, teoria, versione: 3};
  }
  if (p.versione < 4){
    const nuovo = {11: 13, 12: 15, 13: 16, 14: 18};
    const sposta = n => nuovo[n] || n;
    const livelli = {};
    for (const [id, v] of Object.entries(p.livelli || {})){
      const [n, resto] = id.split(/\.(.*)/);
      livelli[`${sposta(Number(n))}.${resto}`] = v;
    }
    const teoria = {};
    for (const [n, v] of Object.entries(p.teoria || {})) teoria[sposta(Number(n))] = v;
    p = {...p, livelli, teoria, versione: 4};
  }
  if (p.versione < 5){
    const sposta = n => (n >= 14 ? n + 1 : n);
    const livelli = {};
    for (const [id, v] of Object.entries(p.livelli || {})){
      const [n, resto] = id.split(/\.(.*)/);
      livelli[`${sposta(Number(n))}.${resto}`] = v;
    }
    const teoria = {};
    for (const [n, v] of Object.entries(p.teoria || {})) teoria[sposta(Number(n))] = v;
    p = {...p, livelli, teoria, versione: 5};
  }
  if (p.versione < 6){
    const sposta = n => (n >= 13 && n <= 20 ? n + 1 : n);
    const presi = {"12.a3": "13.a1", "12.a4": "13.a2", "12.a5": "13.a3", "12.a6": "13.a4", "12.m3": "13.a5"};
    const livelli = {};
    for (const [id, v] of Object.entries(p.livelli || {})){
      if (presi[id]){ livelli[presi[id]] = v; continue; }
      const [n, resto] = id.split(/\.(.*)/);
      livelli[`${sposta(Number(n))}.${resto}`] = v;
    }
    // la teoria: le sezioni («14») e le lezioni dell'Approfondimento («19.1» → «20.1»)
    const teoria = {};
    for (const [k, v] of Object.entries(p.teoria || {})){
      const [n, resto] = String(k).split(/\.(.*)/);
      teoria[resto !== undefined ? `${sposta(Number(n))}.${resto}` : sposta(Number(n))] = v;
    }
    p = {...p, livelli, teoria, versione: 6};
  }
  if (p.versione < 7){
    // 0.16.0: la 13 (escursionista saggio) diventa la 11, la 11 (tre nord) la 12, la 12 (tecniche) la 13
    const sposta = n => ({11: 12, 12: 13, 13: 11})[n] || n;
    const livelli = {};
    for (const [id, v] of Object.entries(p.livelli || {})){
      const [n, resto] = id.split(/\.(.*)/);
      livelli[`${sposta(Number(n))}.${resto}`] = v;
    }
    const teoria = {};
    for (const [k, v] of Object.entries(p.teoria || {})){
      const [n, resto] = String(k).split(/\.(.*)/);
      teoria[resto !== undefined ? `${sposta(Number(n))}.${resto}` : sposta(Number(n))] = v;
    }
    p = {...p, livelli, teoria, versione: 7};
  }
  if (p.versione < 8){
    // 0.18.0: sezione nuova 14 «Le coordinate»; dalla 14 alla 21 un numero in più (lezioni 20.k → 21.k)
    const sposta = n => (n >= 14 && n <= 21 ? n + 1 : n);
    const livelli = {};
    for (const [id, v] of Object.entries(p.livelli || {})){
      const [n, resto] = id.split(/\.(.*)/);
      livelli[`${sposta(Number(n))}.${resto}`] = v;
    }
    const teoria = {};
    for (const [k, v] of Object.entries(p.teoria || {})){
      const [n, resto] = String(k).split(/\.(.*)/);
      teoria[resto !== undefined ? `${sposta(Number(n))}.${resto}` : sposta(Number(n))] = v;
    }
    p = {...p, livelli, teoria, versione: 8};
  }
  if (p.versione < 9){
    // 0.19.0: sezioni nuove 12 e 13 (le basi per il reparto); dalla 12 alla 22 due numeri in più (lezioni 21.k → 23.k)
    const sposta = n => (n >= 12 && n <= 22 ? n + 2 : n);
    const livelli = {};
    for (const [id, v] of Object.entries(p.livelli || {})){
      const [n, resto] = id.split(/\.(.*)/);
      livelli[`${sposta(Number(n))}.${resto}`] = v;
    }
    const teoria = {};
    for (const [k, v] of Object.entries(p.teoria || {})){
      const [n, resto] = String(k).split(/\.(.*)/);
      teoria[resto !== undefined ? `${sposta(Number(n))}.${resto}` : sposta(Number(n))] = v;
    }
    p = {...p, livelli, teoria, versione: 9};
  }
  if (p.versione < 10){
    // 0.20.0: la 2 si divide in 2 «Conosci la bussola» e 4 «Usare la bussola», la 3 nuova «Il nord senza bussola»
    // prende il sole e l'ombra della 1; dalla 3 alla 24 due numeri in più (lezioni 23.k → 25.k).
    const sposta = n => (n >= 3 && n <= 24 ? n + 2 : n);
    const presi = {"1.a1": "3.a1", "2.a3": "4.a1", "2.a4": "4.a2", "2.m1": "4.m1", "2.m2": "4.m2", "2.p": "4.p"};
    const livelli = {};
    for (const [id, v] of Object.entries(p.livelli || {})){
      if (presi[id]){ livelli[presi[id]] = v; continue; }
      const [n, resto] = id.split(/\.(.*)/);
      livelli[`${sposta(Number(n))}.${resto}`] = v;
    }
    const teoria = {};
    for (const [k, v] of Object.entries(p.teoria || {})){
      const [n, resto] = String(k).split(/\.(.*)/);
      teoria[resto !== undefined ? `${sposta(Number(n))}.${resto}` : sposta(Number(n))] = v;
    }
    if (teoria[2]) teoria[4] = teoria[2]; // la teoria della 2 di prima è ora divisa tra la 2 e la 4
    p = {...p, livelli, teoria, versione: 10};
  }
  return p;
}

function leggi(){
  try {
    const salvati = localStorage.getItem(CHIAVE);
    if (!salvati) return vuoto();
    const p = aggiorna({...vuoto(), versione: 1, ...JSON.parse(salvati)});
    scrivi(p);
    return p;
  }
  catch(e){ return vuoto(); }
}
function scrivi(p){
  try { localStorage.setItem(CHIAVE, JSON.stringify(p)); } catch(e){ /* navigazione privata: i progressi restano solo in memoria */ }
}

let P = leggi();

export const teoriaLetta = n => !!P.teoria[n];
export function segnaTeoria(n){ P.teoria[n] = true; scrivi(P); }

export const livelloFatto = id => !!(P.livelli[id] && P.livelli[id].fatto);
// l'ultimo livello aperto (anche non finito): la pagina iniziale riparte da lì
export const ultimo = () => P.ultimo || null;
export function segnaUltimo(id){ if (id && P.ultimo !== id){ P.ultimo = id; scrivi(P); } }
export const quando = id => (P.livelli[id] && P.livelli[id].quando) || "";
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

// Sezioni speciali (19 Approfondimento, 20 Dal disegno alla carta reale): blocchi veri
export const sezioneAperta = n => { const s = sezione(n); return !s.bloccata || s.apreCon.every(sezioneCompletata); };
// Una lezione è completata quando sono fatti tutti i suoi livelli giocabili (quelli ancora in preparazione non
// contano; se non ce n'è nessuno, basta aver letto la teoria). Vale anche il vecchio livello con lo stesso id,
// per i progressi di prima delle lezioni.
export function lezioneCompletata(id){
  const lz = lezione(id);
  if (livelloFatto(id)) return true;
  if (!lz) return false;
  const giocabili = lz.livelli.filter(l => l.gioco);
  return giocabili.length ? giocabili.every(l => livelloFatto(l.id)) : teoriaLetta(id);
}
const requisitoFatto = r => r.startsWith("s") ? sezioneCompletata(r.slice(1)) : lezione(r) ? lezioneCompletata(r) : livelloFatto(r);
export const requisitiMancanti = livello => (livello.richiede || []).filter(r => !requisitoFatto(r));

// Esporta / importa: un codice da copiare su un altro dispositivo
export const esporta = () => btoa(unescape(encodeURIComponent(JSON.stringify(P))));
export function importa(codice){
  const dati = JSON.parse(decodeURIComponent(escape(atob(codice.trim()))));
  if (!dati || typeof dati !== "object" || !dati.livelli) throw new Error("codice non valido");
  P = aggiorna({...vuoto(), versione: 1, ...dati}); scrivi(P);
}
export function azzera(){ P = vuoto(); scrivi(P); }

export const distintivi = () => SEZIONI.filter(s => sezioneCompletata(s.n)).map(s => s.n);
