// Numeri casuali "ripetibili": lo stesso seme dà sempre la stessa sequenza.
// Serve perché navigatore ed esploratore, con lo stesso codice, vedano la stessa scena.

export function hash(s){
  let h = 1779033703 ^ s.length;
  for (let i = 0; i < s.length; i++){ h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; }
  return h >>> 0;
}

export function generatore(seme){
  let a = hash(String(seme));
  const r = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  r.intero = n => Math.floor(r() * n);
  r.scegli = arr => arr[Math.floor(r() * arr.length)];
  r.mescola = arr => { const a2 = arr.slice(); for (let i = a2.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [a2[i], a2[j]] = [a2[j], a2[i]]; } return a2; };
  return r;
}

// Generatore non ripetibile, per gli allenamenti da soli
export const casuale = () => generatore(Math.random().toString(36) + Date.now());

// Codice partita a 3 cifre (100–999): facile da dire al compagno
export const nuovoCodice = () => String(100 + Math.floor(Math.random() * 900));
export const codiceValido = c => /^[1-9]\d{2}$/.test(String(c).trim());
