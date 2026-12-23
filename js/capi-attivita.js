// Per i capi · «Le mie attività»: il capo costruisce la sua attività (da zero o copiando una scheda pronta),
// con fasi e contenuti scelti da un elenco (livelli, teoria di una sezione o solo alcuni paragrafi, «fuori con la
// bussola vera», testo). Salvate sul telefono; si condividono con un link che contiene tutta l'attività.
//
//   #/capi/mia/<id>        modifica
//   #/capi/vedi/<fonte>    la scheda da leggere e stampare (fonte: scheda:<id> | mia:<id> | link:<dati>)
//   #/capi/apri/<dati>     un'attività ricevuta con un link
//
// L'attività:
//   {id, titolo, eta, inizio, obiettivo, materiali, verifica: {prova, domande: []},
//    mostra: {copertina, chiusura}   (nella presentazione; di base sì)
//    fasi: [{titolo, minuti, dove, timer, mostra (la diapositiva della fase), capo, ragazzi, contenuti: [   (ogni contenuto può avere nascosto: true)
//      {tipo: 'livello', id, g, codice} | {tipo: 'teoria', n, st, parti: [indici] | null, pt: [titoli]} | {tipo: 'fuori', testo} | {tipo: 'testo', testo}]}]}
//   codice: null (nessuno) | '427' (scelto dal capo) | 'caso' (nuovo a ogni presentazione)
//
// Se un domani i livelli o le sezioni cambiano numero, le attività salvate non si rompono: un livello si ritrova dal
// nome del suo gioco (g, il campo «gioco» di dati.js, che non si cambia mai), la teoria dal titolo della sezione (st)
// e i paragrafi dal loro titolo (pt). Se un livello o una sezione non c'è proprio più, l'attività lo segna (perso) e
// la presentazione lo salta. Vedi «ritrova».

import { SEZIONI } from './dati.js';
import { SCHEDE, avvisoRete, pulsanteRete, collegaAvvisoRete } from './capi.js';
import { nuovoCodice, codiceValido } from './motore/caso.js';

const CHIAVE = 'triangola.capi.attivita';
export const ETA = { lupetti: '🐺 Lupetti', reparto: '⛺ Reparto', clan: '🥾 Noviziato e clan' };
export const DOVE = { sede: '🏠 In sede', cortile: '🌳 Cortile o parco', uscita: '🏔️ In uscita' };

const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const leggiTutte = () => { try { return JSON.parse(localStorage.getItem(CHIAVE)) || []; } catch { return []; } };
const salvaTutte = (v) => { try { localStorage.setItem(CHIAVE, JSON.stringify(v)); } catch { /* niente */ } };
export const mie = () => leggiTutte();
export const mia = (id) => leggiTutte().find((a) => a.id === id) || null;
function salvaMia(a) { const t = leggiTutte(); const i = t.findIndex((x) => x.id === a.id); if (i >= 0) t[i] = a; else t.unshift(a); salvaTutte(t); }
function togliMia(id) { salvaTutte(leggiTutte().filter((x) => x.id !== id)); }
const nuovoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

export const livello = (id) => { for (const s of SEZIONI) { const l = s.livelli.find((x) => x.id === id); if (l) return { s, l }; } return null; };
const perGioco = (g) => { for (const s of SEZIONI) { const l = s.livelli.find((x) => x.gioco === g); if (l) return { s, l }; } return null; };
export const sezione = (n) => SEZIONI.find((s) => s.n === Number(n));

// rimette a posto i riferimenti di un'attività con i numeri di oggi (vedi in alto); dice se ha cambiato qualcosa
export function ritrova(a) {
  let cambiato = false;
  const liv = (id, g) => { const t = (g && perGioco(g)) || (!g && livello(id)); return t ? { id: t.l.id, g: t.l.gioco } : null; };
  const metti = (o, k, v) => { if (o[k] !== v) { o[k] = v; cambiato = true; } };
  for (const f of a.fasi || []) for (const c of f.contenuti || []) {
    if (c.tipo === 'livello') {
      const t = liv(c.id, c.g);
      if (t) { metti(c, 'id', t.id); metti(c, 'g', t.g); if (c.perso) { delete c.perso; cambiato = true; } } else metti(c, 'perso', true);
    } else if (c.tipo === 'teoria') {
      const s = (c.st && SEZIONI.find((x) => x.titolo === c.st)) || (!c.st && sezione(c.n));
      if (s) { metti(c, 'n', s.n); metti(c, 'st', s.titolo); if (c.perso) { delete c.perso; cambiato = true; } } else metti(c, 'perso', true);
    }
  }
  const v = a.verifica || {};
  if (v.prova) { const t = liv(v.prova, v.provaG); if (t) { metti(v, 'prova', t.id); metti(v, 'provaG', t.g); } else { metti(v, 'persa', v.prova); metti(v, 'prova', ''); } }
  return cambiato;
}
// i paragrafi scelti, ritrovati per titolo (se la teoria cambia, gli indici si spostano)
export const partiScelte = (c, parti) => !c.parti && !c.pt ? parti : parti.filter((p) => (c.pt ? c.pt.includes(p.titolo) : c.parti.includes(p.i)));
// il codice partita da mettere nel QR: null, quello scelto, o uno nuovo
export const codiceDa = (c) => (c.codice === 'caso' ? nuovoCodice() : c.codice && codiceValido(c.codice) ? c.codice : null);
const hm = (base, min) => { const [h, m] = String(base || '').split(':').map(Number); if (!Number.isFinite(h) || !Number.isFinite(m)) return ''; const t = h * 60 + m + Math.round(min); return `${Math.floor(t / 60) % 24}:${String(t % 60).padStart(2, '0')}`; };

// una scheda pronta (capi.js) nel formato delle attività
export function daScheda(s) {
  return {
    id: nuovoId(), titolo: s.titolo, eta: s.eta, inizio: '15:30', obiettivo: s.obiettivo || '',
    materiali: (s.materiali || []).join('\n'),
    verifica: { prova: s.verifica?.prova || '', domande: s.verifica?.domande || [] },
    fasi: (s.fasi || []).map((f) => ({
      titolo: f.titolo, minuti: f.minuti, dove: f.dove || 'sede', timer: true, capo: f.capo || '', ragazzi: f.ragazzi || '',
      contenuti: [
        ...(f.teoria ? [{ tipo: 'teoria', n: f.teoria, parti: null }] : []),
        ...(f.livelli || []).map((id) => ({ tipo: 'livello', id, codice: null })),
        ...(f.fuori ? [{ tipo: 'fuori', testo: f.capo }] : []),
      ],
    })),
  };
}
const nuova = () => ({ id: nuovoId(), titolo: 'La mia attività', eta: 'reparto', inizio: '15:30', obiettivo: '', materiali: '', verifica: { prova: '', domande: [] },
  fasi: [{ titolo: 'In cerchio', minuti: 10, dove: 'sede', timer: true, capo: '', ragazzi: '', contenuti: [] }] });

// ---------------------------------------------------------------- condividere con un link (niente server)
const b64 = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const deB64 = (t) => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
async function flusso(bytes, Classe) { const s = new Blob([bytes]).stream().pipeThrough(new Classe('deflate-raw')); return new Uint8Array(await new Response(s).arrayBuffer()); }
export async function inLink(a) {
  const { id, ...resto } = a;
  const json = new TextEncoder().encode(JSON.stringify(resto));
  if (window.CompressionStream) { try { return 'z' + b64(await flusso(json, CompressionStream)); } catch { /* sotto */ } }
  return 'j' + b64(json);
}
export async function daLink(t) {
  const bytes = deB64(t.slice(1));
  const json = t[0] === 'z' ? await flusso(bytes, DecompressionStream) : bytes;
  return { id: nuovoId(), ...JSON.parse(new TextDecoder().decode(json)) };
}
// Indirizzo da mettere nei QR e nei link condivisi: quello della pagina, se lo può aprire anche un altro telefono;
// altrimenti (file aperto dal computer, server sul computer, anteprima) quello pubblico del gioco.
export const PUBBLICO = 'https://triangola-scout.github.io/triangola/';
export const urlBase = () => {
  const { protocol, hostname } = location;
  const locale = protocol !== 'https:' && protocol !== 'http:'
    || /^(localhost|127\.|0\.0\.0\.0|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[?::1)/.test(hostname)
    || hostname.endsWith('.local') || !hostname.includes('.');
  return locale ? PUBBLICO : location.href.split('#')[0].split('?')[0];
};

// ---------------------------------------------------------------- la teoria divisa in parti (per i paragrafi da scegliere e le diapositive)
const cacheTeoria = {};
export async function partiTeoria(n) {
  if (cacheTeoria[n]) return cacheTeoria[n];
  const s = sezione(n);
  if (!s || !s.teoria) return [];
  const html = await (await fetch(`teoria/${s.teoria}`)).text();
  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, 'text/html'), box = doc.body.firstElementChild;
  const parti = [{ titolo: 'Introduzione', nodi: [] }];
  for (const el of [...box.children]) {
    if (el.tagName === 'H2') continue;
    if (el.tagName === 'H3') { parti.push({ titolo: el.textContent.trim(), nodi: [] }); continue; }
    // i riquadri «Per i capi» non vanno nelle diapositive dei ragazzi
    if (/Per i capi/i.test(el.textContent) && el.classList.contains('ricorda')) continue;
    parti.at(-1).nodi.push(el.outerHTML);
  }
  return (cacheTeoria[n] = parti.filter((p) => p.nodi.length).map((p, i) => ({ i, titolo: p.titolo, html: p.nodi.join('\n'), capi: /Nel gioco/i.test(p.titolo) })));
}

// ---------------------------------------------------------------- la scheda da leggere (pronta o mia)
export async function fonte(f) {
  const [tipo, ...resto] = f.split(':'), v = resto.join(':');
  if (tipo === 'scheda') { const s = SCHEDE.find((x) => x.id === v && !x.bozza); if (!s) return null; const a = daScheda(s); ritrova(a); return { a, pronta: true }; }
  if (tipo === 'mia') { const a = mia(v); if (!a) return null; if (ritrova(a)) salvaMia(a); return { a, mia: true }; }
  if (tipo === 'link') { try { const a = await daLink(v); ritrova(a); return { a, link: v }; } catch { return null; } }
  return null;
}
const nomeContenuto = (c) => {
  if (c.perso) return `⚠️ ${c.tipo === 'teoria' ? `Teoria «${esc(c.st || c.n)}»` : `Livello ${esc(c.id)}`}: non c'è più nel gioco`;
  if (c.tipo === 'livello') { const t = livello(c.id); return t ? `${t.l.tipo === 'missione' ? '👥' : t.l.tipo === 'prova' ? '🏅' : '🎯'} ${c.id} · ${t.l.titolo}${c.codice === 'caso' ? ' · codice a caso' : c.codice ? ` · codice ${c.codice}` : ''}` : `🎯 ${c.id}`; }
  if (c.tipo === 'teoria') { const s = sezione(c.n), k = (c.pt || c.parti)?.length; return `📖 Teoria ${c.n}${s ? ` · ${s.titolo}` : ''}${k ? ` (${k} paragrafi)` : ''}`; }
  if (c.tipo === 'fuori') return `🧭 Fuori, con la bussola vera: ${esc(c.testo)}`;
  return `📝 ${esc(c.testo)}`;
};
// il foglio dell'attività: si legge nella pagina e si stampa da solo (senza menu, pulsanti, avvisi)
export function foglioHtml(a, pulsanti = '') {
  let tempo = 0;
  const tot = a.fasi.reduce((s, x) => s + (Number(x.minuti) || 0), 0);
  return `<p class="stampa-solo capi-foglio-testa">🧭 Triangola! · attività per i capi</p><h2>${esc(a.titolo)}</h2>
    <p class="capi-dati"><span>${ETA[a.eta] || ''}</span><span>⏱️ ${tot} minuti</span>${a.inizio ? `<span>🕒 ${a.inizio}–${hm(a.inizio, tot)}</span>` : ''}</p>
    ${pulsanti}
    ${a.obiettivo ? `<section class="scheda"><h3>🎯 Obiettivo</h3><p>${esc(a.obiettivo)}</p></section>` : ''}
    ${a.materiali ? `<section class="scheda"><h3>🎒 Materiali</h3><ul>${a.materiali.split('\n').filter(Boolean).map((m) => `<li>${esc(m)}</li>`).join('')}</ul></section>` : ''}
    <section class="scheda"><h3>🗒️ Scaletta</h3><ol class="capi-fasi">${a.fasi.map((x) => { const da = tempo; tempo += Number(x.minuti) || 0; return `<li><div class="capi-fase-testa"><b>${esc(x.titolo)}</b><span class="hint">${a.inizio ? `${hm(a.inizio, da)}–${hm(a.inizio, tempo)}` : `${da}′–${tempo}′`} · ${DOVE[x.dove] || ''}</span></div>
      ${x.capo ? `<p><b>Il capo:</b> ${esc(x.capo)}</p>` : ''}${x.ragazzi ? `<p><b>I ragazzi:</b> ${esc(x.ragazzi)}</p>` : ''}
      ${x.contenuti.length ? `<ul class="capi-contenuti">${x.contenuti.map((c) => `<li>${c.perso ? nomeContenuto(c) : c.tipo === 'livello' ? `<a href="#/gioca/${c.id}${c.codice && c.codice !== 'caso' ? '/' + c.codice : ''}">${nomeContenuto(c)}</a>` : c.tipo === 'teoria' ? `<a href="#/teoria/${c.n}">${nomeContenuto(c)}</a>` : nomeContenuto(c)}</li>`).join('')}</ul>` : ''}</li>`; }).join('')}</ol></section>
    ${a.verifica?.prova || a.verifica?.persa || a.verifica?.domande?.length ? `<section class="scheda"><h3>🏅 Verifica</h3>${a.verifica.prova ? `<p>Prova: <a href="#/gioca/${a.verifica.prova}">${nomeContenuto({ tipo: 'livello', id: a.verifica.prova })}</a></p>` : a.verifica.persa ? `<p>⚠️ La prova ${esc(a.verifica.persa)} non c'è più nel gioco: scegline un'altra.</p>` : ''}${a.verifica.domande?.length ? `<ul>${a.verifica.domande.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>` : ''}</section>` : ''}`;
}

// stampa: solo il foglio. Nella pagina «vedi» c'è già; nell'editor lo preparo al momento di stampare.
if (typeof window !== 'undefined' && !window.__capiStampa) {
  window.__capiStampa = true;
  window.addEventListener('hashchange', () => { if (!/^#\/capi\/(vedi|mia|scheda)\//.test(location.hash)) document.body.classList.remove('stampa-capi'); });
  window.addEventListener('beforeprint', () => {
    const m = location.hash.match(/^#\/capi\/mia\/([^/]+)/), main = document.getElementById('pagina');
    if (!m || !main) return;
    const a = mia(m[1]);
    if (!a) return;
    main.querySelector('.capi-foglio.stampa-solo')?.remove();
    main.insertAdjacentHTML('beforeend', `<div class="capi-foglio stampa-solo">${foglioHtml(a)}</div>`);
    document.body.classList.add('stampa-capi');
  });
}

export async function paginaVedi(main, f) {
  const r = await fonte(f);
  if (!r) { main.innerHTML = `<p><a href="#/capi" class="indietro">← Per i capi</a></p><div class="msg avviso">Attività non trovata.</div>`; return; }
  const { a } = r;
  document.body.classList.add('stampa-capi');
  main.innerHTML = `<p><a href="#/capi" class="indietro">← Per i capi</a></p>${avvisoRete()}<div class="capi-foglio">${foglioHtml(a, `<p class="row"><a class="btn primario" href="#/capi/presenta/${f}">▶️ Presenta</a>${pulsanteRete()}${r.mia ? `<a class="btn" href="#/capi/mia/${a.id}">✏️ Modifica</a>` : '<button class="btn" id="copia">📋 Copia tra le mie</button>'}<button class="btn" id="stampa">🖨️ Stampa</button></p>`)}</div>`;
  main.querySelector('#stampa').onclick = () => window.print();
  collegaAvvisoRete(main);
  const cp = main.querySelector('#copia');
  if (cp) cp.onclick = () => { const b = { ...a, id: nuovoId() }; salvaMia(b); location.hash = `#/capi/mia/${b.id}`; };
}

export async function paginaApri(main, dati) {
  try { await daLink(dati); } catch { main.innerHTML = `<p><a href="#/capi" class="indietro">← Per i capi</a></p><div class="msg avviso">Il link dell'attività non si legge: forse è stato tagliato. Fattelo rimandare intero.</div>`; return; }
  await paginaVedi(main, `link:${dati}`);
  main.querySelector('h2').insertAdjacentHTML('afterend', `<div class="msg">📨 Un'attività che ti hanno mandato. Puoi presentarla subito, o copiarla tra le tue per cambiarla.</div>`);
}

// ---------------------------------------------------------------- l'elenco nella pagina dei capi
export function riquadroMie() {
  const t = mie();
  return `<h3>Le mie attività</h3>
    <p class="hint">Costruisci la tua attività con le fasi, i livelli e la teoria che vuoi: la presenti ai ragazzi e la puoi mandare ad altri capi con un link.</p>
    <p class="capi-privato">🔒 <span><b>Le tue attività restano solo su questo telefono</b>: nessuno le può leggere, nemmeno noi, e non vanno su nessun server. Si possono mandare ad altri capi solo con il link «🔗 Condividi», che contiene l'attività stessa: la vede solo chi riceve il link.</span></p>
    <div class="capi-schede">${t.map((a) => `<a class="sez" href="#/capi/vedi/mia:${a.id}"><span class="num">${a.fasi.reduce((s, x) => s + (Number(x.minuti) || 0), 0)}′</span><span class="txt"><b>${esc(a.titolo)}</b><span>${ETA[a.eta] || ''} · ${a.fasi.length} fasi</span></span></a>`).join('') || '<p class="hint">Ancora nessuna.</p>'}</div>
    <p><a class="btn primario" href="#/capi/mia/nuova">➕ Crea un'attività</a></p>`;
}

// ---------------------------------------------------------------- modifica
export function paginaMia(main, id) {
  let a = id === 'nuova' ? null : mia(id);
  if (!a) { a = nuova(); salvaMia(a); history.replaceState(null, '', `#/capi/mia/${a.id}`); }
  if (ritrova(a)) salvaMia(a);
  const salva = () => salvaMia(a);
  const sezioni = SEZIONI.filter((s) => s.livelli.length);
  const prove = SEZIONI.flatMap((s) => s.livelli.filter((l) => l.tipo === 'prova').map((l) => ({ s, l })));
  let aperto = null; // il selettore aperto: {fase, tipo}

  const selettore = (i) => {
    if (!aperto || aperto.fase !== i) return '';
    if (aperto.tipo === 'livello') {
      const s = sezione(aperto.n || sezioni[0].n);
      return `<div class="capi-scegli"><label>Sezione <select data-sel="sez">${sezioni.map((x) => `<option value="${x.n}"${x.n === s.n ? ' selected' : ''}>${x.n} · ${esc(x.titolo)}</option>`).join('')}</select></label>
        <div class="capi-scegli-lista">${s.livelli.map((l) => `<button class="btn piccolo" data-liv="${l.id}">${l.tipo === 'missione' ? '👥' : l.tipo === 'prova' ? '🏅' : '🎯'} ${l.id} · ${esc(l.titolo)}</button>`).join('')}</div>
        <p class="hint">👥 Per le missioni in coppia, dopo, scegli se mettere il codice partita nel QR.</p>
        <p><button class="btn piccolo" data-sel="chiudi">✕ Chiudi</button></p></div>`;
    }
    if (aperto.tipo === 'teoria') {
      const n = aperto.n || sezioni[0].n;
      return `<div class="capi-scegli"><label>Sezione <select data-sel="sezt"${aperto.modifica != null ? ' disabled' : ''}>${sezioni.map((x) => `<option value="${x.n}"${x.n === Number(n) ? ' selected' : ''}>${x.n} · ${esc(x.titolo)}</option>`).join('')}</select></label>
        <div class="capi-scegli-lista" id="parti">${aperto.parti ? aperto.parti.map((p) => `<label class="capi-check"><input type="checkbox" data-parte="${p.i}"${(aperto.modifica != null ? !aperto.scelti || aperto.scelti.includes(p.i) : !p.capi) ? ' checked' : ''}> ${esc(p.titolo)}</label>`).join('') : '<p class="hint">Carico i paragrafi…</p>'}</div>
        <p class="row"><button class="btn piccolo primario" data-sel="aggteoria">${aperto.modifica != null ? '✓ Salva i paragrafi' : '➕ Aggiungi la teoria'}</button><button class="btn piccolo" data-sel="chiudi">✕ Chiudi</button></p></div>`;
    }
    return `<div class="capi-scegli"><textarea data-sel="testo" rows="3" placeholder="${aperto.tipo === 'fuori' ? 'Cosa preparare e cosa fanno i ragazzi fuori, con la bussola vera' : 'Il testo da mostrare ai ragazzi'}"></textarea>
      <p class="row"><button class="btn piccolo primario" data-sel="aggtesto">➕ Aggiungi</button><button class="btn piccolo" data-sel="chiudi">✕ Chiudi</button></p></div>`;
  };

  // missioni in coppia: nessun codice, uno scelto (o proposto dal dado) o uno nuovo a ogni presentazione
  const codiceRiga = (c, j) => {
    const modo = c.codice === 'caso' ? 'caso' : c.codice ? 'fisso' : '';
    return `<div class="capi-codice">Codice partita nel QR:
      <select data-codmodo="${j}"><option value=""${modo === '' ? ' selected' : ''}>nessuno (lo scelgono le coppie)</option><option value="fisso"${modo === 'fisso' ? ' selected' : ''}>questo:</option><option value="caso"${modo === 'caso' ? ' selected' : ''}>uno nuovo a ogni presentazione</option></select>
      ${modo === 'fisso' ? `<input data-cod="${j}" inputmode="numeric" maxlength="3" value="${esc(c.codice)}" aria-label="Codice partita"><button class="btn piccolo" data-dado="${j}" title="Proponi un codice a caso" aria-label="Proponi un codice a caso">🎲</button>` : ''}
      <span class="hint">${modo === 'fisso' ? 'Tutte le coppie giocano la stessa partita.' : modo === 'caso' ? 'Ogni volta che presenti, il QR ha un codice nuovo.' : ''}</span></div>`;
  };

  const disegna = () => {
    let tempo = 0;
    const tot = a.fasi.reduce((s, x) => s + (Number(x.minuti) || 0), 0);
    main.innerHTML = `<p><a href="#/capi" class="indietro">← Per i capi</a></p><h2>✏️ ${esc(a.titolo)}</h2>
      <p class="row"><a class="btn primario" href="#/capi/presenta/mia:${a.id}">▶️ Presenta</a><a class="btn" href="#/capi/vedi/mia:${a.id}">👁️ Vedi e stampa</a><button class="btn" id="condividi">🔗 Condividi</button><button class="btn" id="elimina">🗑️ Elimina</button></p>
      <p class="hint">🔒 Resta solo su questo telefono, nessuno la può leggere: la vede solo chi riceve il tuo link «Condividi».</p>
      <div id="link"></div>
      <section class="scheda"><div class="tm-campi regola-campi">
        <label>Titolo <input data-a="titolo" value="${esc(a.titolo)}"></label>
        <label>Età <select data-a="eta">${Object.entries(ETA).map(([k, v]) => `<option value="${k}"${a.eta === k ? ' selected' : ''}>${v}</option>`).join('')}</select></label>
        <label>Inizio <input data-a="inizio" type="time" value="${esc(a.inizio)}"></label>
        <label>Durata <input value="${tot} minuti${a.inizio ? ` · fine ${hm(a.inizio, tot)}` : ''}" disabled></label>
      </div>
      <p class="capi-check-riga"><span class="hint">📽️ Nella presentazione:</span>
        <label class="capi-check"><input type="checkbox" data-m="copertina"${a.mostra?.copertina !== false ? ' checked' : ''}> copertina</label>
        <label class="capi-check"><input type="checkbox" data-m="chiusura"${a.mostra?.chiusura !== false ? ' checked' : ''}> chiusura (prova e domande)</label></p>
      <label class="capi-campo">Obiettivo (cosa sanno fare alla fine)<textarea data-a="obiettivo" rows="2">${esc(a.obiettivo)}</textarea></label>
      <label class="capi-campo">Materiali (uno per riga)<textarea data-a="materiali" rows="3">${esc(a.materiali)}</textarea></label></section>
      <h3>Fasi</h3>
      ${a.fasi.map((f, i) => { const da = tempo; tempo += Number(f.minuti) || 0; return `<section class="scheda capi-fase" data-f="${i}">
        <div class="capi-fase-testa"><b>${i + 1}.</b><span class="hint">${a.inizio ? `${hm(a.inizio, da)}–${hm(a.inizio, tempo)}` : `${da}′–${tempo}′`}</span>
          <span class="sp"></span><button class="btn piccolo" data-su="${i}" aria-label="Sposta su"${i ? '' : ' disabled'}>↑</button><button class="btn piccolo" data-giu="${i}" aria-label="Sposta giù"${i < a.fasi.length - 1 ? '' : ' disabled'}>↓</button><button class="btn piccolo" data-via="${i}" aria-label="Togli la fase">🗑️</button></div>
        <div class="tm-campi regola-campi">
          <label>Titolo <input data-k="titolo" value="${esc(f.titolo)}"></label>
          <label>Minuti <input data-k="minuti" inputmode="numeric" value="${esc(f.minuti)}"></label>
          <label>Dove <select data-k="dove">${Object.entries(DOVE).map(([k, v]) => `<option value="${k}"${f.dove === k ? ' selected' : ''}>${v}</option>`).join('')}</select></label>
        </div>
        <p class="capi-check-riga"><span class="hint">📽️ Nella presentazione:</span>
          <label class="capi-check"><input type="checkbox" data-k="mostra"${f.mostra !== false ? ' checked' : ''}> diapositiva della fase</label>
          <label class="capi-check"><input type="checkbox" data-k="timer"${f.timer !== false ? ' checked' : ''}> ⏱️ timer</label></p>
        <label class="capi-campo">Cosa fa il capo<textarea data-k="capo" rows="2">${esc(f.capo)}</textarea></label>
        <label class="capi-campo">Cosa fanno i ragazzi (si vede nella presentazione)<textarea data-k="ragazzi" rows="2">${esc(f.ragazzi)}</textarea></label>
        <ul class="capi-contenuti">${f.contenuti.map((c, j) => `<li class="${c.nascosto ? 'capi-nascosto' : ''}">${nomeContenuto(c)} <span class="capi-azioni"><button class="btn piccolo" data-vedi="${j}" aria-label="${c.nascosto ? 'Mostra nella presentazione' : 'Non mostrare nella presentazione'}" title="${c.nascosto ? 'Non si vede nella presentazione: tocca per mostrarlo' : 'Si vede nella presentazione: tocca per nasconderlo'}">${c.nascosto ? '🙈' : '📽️'}</button>${c.tipo === 'teoria' && !c.perso ? `<button class="btn piccolo" data-paragrafi="${j}" aria-label="Scegli i paragrafi">✏️ paragrafi</button>` : ''}<button class="btn piccolo" data-togli="${j}" aria-label="Togli">✕</button></span>${c.tipo === 'livello' && !c.perso && livello(c.id)?.l.coppia ? codiceRiga(c, j) : ''}</li>`).join('')}</ul>
        <p class="row capi-aggiungi"><span class="hint">Aggiungi:</span><button class="btn piccolo" data-agg="livello">🎯 Livello</button><button class="btn piccolo" data-agg="teoria">📖 Teoria</button><button class="btn piccolo" data-agg="fuori">🧭 Fuori</button><button class="btn piccolo" data-agg="testo">📝 Testo</button></p>
        ${selettore(i)}
      </section>`; }).join('')}
      <p><button class="btn" id="piufase">➕ Aggiungi una fase</button></p>
      <section class="scheda"><h3>🏅 Verifica</h3>
        <label class="capi-campo">Prova per il distintivo <select data-v="prova"><option value="">— nessuna —</option>${prove.map(({ s, l }) => `<option value="${l.id}"${a.verifica.prova === l.id ? ' selected' : ''}>${s.n} · ${esc(l.titolo)}</option>`).join('')}</select></label>
        <label class="capi-campo">Domande per la chiacchierata (una per riga)<textarea data-v="domande" rows="3">${esc((a.verifica.domande || []).join('\n'))}</textarea></label></section>`;
    // campi generali
    main.querySelectorAll('[data-a]').forEach((x) => (x.onchange = () => { a[x.dataset.a] = x.value; salva(); disegna(); }));
    main.querySelectorAll('[data-m]').forEach((x) => (x.onchange = () => { a.mostra = { ...(a.mostra || {}), [x.dataset.m]: x.checked }; salva(); }));
    main.querySelector('[data-v="prova"]').onchange = (e) => { a.verifica.prova = e.target.value; a.verifica.provaG = livello(e.target.value)?.l.gioco; delete a.verifica.persa; salva(); };
    main.querySelector('[data-v="domande"]').onchange = (e) => { a.verifica.domande = e.target.value.split('\n').map((x) => x.trim()).filter(Boolean); salva(); };
    main.querySelectorAll('.capi-fase').forEach((box) => {
      const i = Number(box.dataset.f), f = a.fasi[i];
      box.querySelectorAll('[data-k]').forEach((x) => (x.onchange = () => {
        const k = x.dataset.k;
        f[k] = k === 'timer' || k === 'mostra' ? x.checked : k === 'minuti' ? Math.max(0, Number(x.value) || 0) : x.value;
        salva(); if (k === 'minuti') disegna();
      }));
      box.querySelectorAll('[data-togli]').forEach((b) => (b.onclick = () => { f.contenuti.splice(Number(b.dataset.togli), 1); salva(); disegna(); }));
      box.querySelectorAll('[data-codmodo]').forEach((x) => (x.onchange = () => {
        const c = f.contenuti[Number(x.dataset.codmodo)];
        c.codice = x.value === 'caso' ? 'caso' : x.value === 'fisso' ? (codiceValido(c.codice) ? c.codice : nuovoCodice()) : null;
        salva(); disegna();
      }));
      box.querySelectorAll('[data-dado]').forEach((b) => (b.onclick = () => { f.contenuti[Number(b.dataset.dado)].codice = nuovoCodice(); salva(); disegna(); }));
      box.querySelectorAll('[data-cod]').forEach((x) => (x.onchange = () => {
        const c = f.contenuti[Number(x.dataset.cod)], v = x.value.trim();
        if (codiceValido(v)) { c.codice = v; salva(); x.classList.remove('sbagliato'); } else { x.classList.add('sbagliato'); x.value = c.codice; alert('Il codice è di 3 cifre, per esempio 427.'); }
      }));
      box.querySelectorAll('[data-vedi]').forEach((b) => (b.onclick = () => { const c = f.contenuti[Number(b.dataset.vedi)]; c.nascosto = !c.nascosto; salva(); disegna(); }));
      box.querySelectorAll('[data-paragrafi]').forEach((b) => (b.onclick = async () => {
        const j = Number(b.dataset.paragrafi), c = f.contenuti[j];
        aperto = { fase: i, tipo: 'teoria', n: c.n, modifica: j, scelti: null };
        disegna(); aperto.parti = await partiTeoria(c.n);
        aperto.scelti = c.parti || c.pt ? partiScelte(c, aperto.parti).map((p) => p.i) : null; disegna();
      }));
      box.querySelectorAll('[data-agg]').forEach((b) => (b.onclick = async () => {
        aperto = { fase: i, tipo: b.dataset.agg, n: null };
        disegna();
        if (aperto.tipo === 'teoria') { aperto.parti = await partiTeoria(sezioni[0].n); aperto.n = sezioni[0].n; disegna(); }
      }));
      // il selettore aperto
      const sel = (k) => box.querySelector(`[data-sel="${k}"]`);
      if (sel('chiudi')) sel('chiudi').onclick = () => { aperto = null; disegna(); };
      if (sel('sez')) sel('sez').onchange = (e) => { aperto.n = Number(e.target.value); disegna(); };
      box.querySelectorAll('[data-liv]').forEach((b) => (b.onclick = () => {
        const t = livello(b.dataset.liv);
        f.contenuti.push({ tipo: 'livello', id: b.dataset.liv, g: t?.l.gioco, codice: null });
        aperto = null; salva(); disegna();
      }));
      if (sel('sezt')) sel('sezt').onchange = async (e) => { aperto.n = Number(e.target.value); aperto.parti = null; disegna(); aperto.parti = await partiTeoria(aperto.n); disegna(); };
      if (sel('aggteoria')) sel('aggteoria').onclick = () => {
        const tutte = aperto.parti || [], scelte = [...box.querySelectorAll('[data-parte]')].filter((x) => x.checked).map((x) => Number(x.dataset.parte));
        if (!scelte.length) return;
        const tuttiI = scelte.length === tutte.length;
        const c = { tipo: 'teoria', n: Number(aperto.n), st: sezione(aperto.n)?.titolo, parti: tuttiI ? null : scelte, pt: tuttiI ? null : tutte.filter((p) => scelte.includes(p.i)).map((p) => p.titolo) };
        if (aperto.modifica != null) f.contenuti[aperto.modifica] = { ...f.contenuti[aperto.modifica], ...c };
        else f.contenuti.push(c);
        aperto = null; salva(); disegna();
      };
      if (sel('aggtesto')) sel('aggtesto').onclick = () => {
        const t = sel('testo').value.trim(); if (!t) return;
        f.contenuti.push({ tipo: aperto.tipo, testo: t }); aperto = null; salva(); disegna();
      };
    });
    main.querySelectorAll('[data-su]').forEach((b) => (b.onclick = () => { const i = Number(b.dataset.su); [a.fasi[i - 1], a.fasi[i]] = [a.fasi[i], a.fasi[i - 1]]; salva(); disegna(); }));
    main.querySelectorAll('[data-giu]').forEach((b) => (b.onclick = () => { const i = Number(b.dataset.giu); [a.fasi[i + 1], a.fasi[i]] = [a.fasi[i], a.fasi[i + 1]]; salva(); disegna(); }));
    main.querySelectorAll('[data-via]').forEach((b) => (b.onclick = () => { a.fasi.splice(Number(b.dataset.via), 1); salva(); disegna(); }));
    main.querySelector('#piufase').onclick = () => { a.fasi.push({ titolo: 'Nuova fase', minuti: 15, dove: 'sede', timer: true, capo: '', ragazzi: '', contenuti: [] }); salva(); disegna(); };
    main.querySelector('#elimina').onclick = (e) => {
      if (!e.target.dataset.sicuro) { e.target.dataset.sicuro = '1'; e.target.textContent = '⚠️ Sicuro? Tocca di nuovo'; return; }
      togliMia(a.id); location.hash = '#/capi';
    };
    main.querySelector('#condividi').onclick = async () => {
      const url = `${urlBase()}#/capi/apri/${await inLink(a)}`;
      main.querySelector('#link').innerHTML = `<div class="msg">🔗 Il link contiene tutta l'attività: mandalo agli altri capi (WhatsApp, mail…). <input class="capi-link" readonly value="${esc(url)}"></div>`;
      const inp = main.querySelector('.capi-link'); inp.select();
      try { if (navigator.share) await navigator.share({ title: a.titolo, url }); else await navigator.clipboard.writeText(url); } catch { /* resta da copiare a mano */ }
    };
  };
  disegna();
}
