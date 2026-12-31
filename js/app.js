// Triangola! – navigazione del sito e pagine.
// Indirizzi (hash): #/            percorso delle sezioni
//                   #/sezione/6   pagina di una sezione
//                   #/teoria/6    teoria di una sezione
//                   #/info        progressi, contatti, licenze, privacy
//                   #/test        test d'ingresso: da dove conviene partire?
//                   #/novita      le novità della versione (si scrivono a mano in js/novita.js)
//                   #/sezione/13/13.a5   la sezione con quel livello evidenziato

import { sfondo } from './sfondo.js';
import { SEZIONI, ETA, TIPO, sezione, lezione, PROTOTIPO, REPOSITORY, SPECIALE } from './dati.js';
import * as PR from './progressi.js';
import { apriFeedback, VERSIONE, MAIL } from './feedback.js';
import { avviaInstallazione } from './installa.js';
import { paginaGioco, esitoPerFeedback } from './gioco.js';
import { pannelloSviluppo } from './sviluppo.js';
import { paginaTest, ultimoTest, testAzzerato } from './test.js';
import { avviaStrumenti } from './strumenti.js';
import { montaRicerca } from './ricerca.js';
import { paginaBussola, paginaGuidaBussola } from './strumento-bussola.js';
import { paginaTabella, paginaProfilo, paginaGps, paginaDeclinazione } from './strumenti-pagine.js';
import { paginaDiario } from './strumento-diario.js';
import { paginaAltimetro } from './strumento-altimetro.js';
import { paginaNovita, statoNovita } from './pagina-novita.js';
import { carta } from './carte.js';
import { paginaDisegnoAutore } from './autore-disegno.js';
import { vistaCarta, distanzaM, gestioneCarte } from './motore/cartareale.js';
import { paginaRegola } from './regola.js';
import { paginaCapi, paginaScheda } from './capi.js';
import { paginaMia, paginaVedi, paginaApri } from './capi-attivita.js';
import { paginaPresenta } from './capi-presenta.js';

const $ = (s) => document.querySelector(s);
const main = () => $('#pagina');
let dove = 'pagina iniziale';
let giro = 0; // cresce a ogni cambio di pagina: una risposta arrivata tardi per una pagina già lasciata viene ignorata

/* ---------- piccoli pezzi riutilizzati ---------- */
const badgeEta = (s) => `<span class="badge eta-${s.eta}" title="${ETA[s.eta].nome}">${ETA[s.eta].breve}</span>`;
const nomeSez = (n) => `${n} · ${sezione(n).titolo}`;
const linkSez = (n) => `<a href="#/sezione/${n}">${nomeSez(n)}</a>`;
function elencoNaturale(arr) {
  return arr.length < 2 ? arr.join('') : arr.slice(0, -1).join(', ') + ' e ' + arr.at(-1);
}

function statoSezione(s) {
  if (s.bloccata && !PR.sezioneAperta(s.n)) return { cls: 'chiusa', txt: '🔒 Bloccata' };
  if (PR.sezioneCompletata(s.n)) return { cls: 'fatta', txt: '🏅 Completata' };
  const a = PR.avanzamento(s.n);
  return a.fatti ? { cls: 'incorso', txt: `${a.fatti}/${a.totale} livelli` } : { cls: '', txt: '' };
}

/* ---------- pagina iniziale ---------- */
// Due facce: chi arriva la prima volta vede una presentazione breve (i tre passi del gioco, il test, la sezione 1);
// chi ha già giocato vede «Continua» con il prossimo livello, una fila di scorciatoie e le sezioni per età, chiudibili.

// dove riprendere: dall'ultimo livello che hai aperto. Se non l'hai finito, si riparte da quello; se l'hai finito, dal
// prossimo da fare nella stessa sezione; se la sezione è finita (prova superata), dalla prima non finita dopo. Se prima c'è una sezione
// lasciata indietro (il primo «buco» del percorso, dopo la partenza del test), si ricorda sotto.
// Senza un ultimo livello (prima volta, o progressi vecchi): il primo buco.
function daDoveRiprendere() {
  const aperte = SEZIONI.filter((s) => !s.bloccata || PR.sezioneAperta(s.n));
  const ut = ultimoTest();
  const dalTest = ut && !testAzzerato() ? ut.partenza : 1;
  const buco = aperte.find((x) => x.n >= dalTest && !x.bloccata && !PR.sezioneCompletata(x.n)) || aperte.find((x) => !PR.sezioneCompletata(x.n));
  const giocabili = (s) => s.livelli.filter((l) => l.gioco || l.link);
  const prossimo = (s, dopo) => {
    const g = giocabili(s), k = Math.max(0, g.findIndex((x) => x.id === dopo));
    const ordine = [...g.slice(k), ...g.slice(0, k)];
    return ordine.find((x) => !PR.livelloFatto(x.id) && !PR.requisitiMancanti(x).length) || ordine.find((x) => !PR.livelloFatto(x.id)) || null;
  };
  let s = null, l = null;
  const u = PR.ultimo(), su = u && SEZIONI.find((x) => x.livelli.some((y) => y.id === u));
  if (su && aperte.includes(su)) {
    const lu = su.livelli.find((y) => y.id === u);
    if (!PR.livelloFatto(u)) { s = su; l = lu; }
    else if (!PR.sezioneCompletata(su.n)) { s = su; l = prossimo(su, u); }
    else s = aperte.find((x) => x.n > su.n && !x.bloccata && !PR.sezioneCompletata(x.n)) || buco;
  } else s = buco;
  if (!s) return null;
  if (!l) l = prossimo(s, null);
  return { s, l, manca: buco && buco.n < s.n ? buco : null };
}

function cardSezione(s) {
  const st = statoSezione(s);
  return `<a class="sez ${st.cls}" href="#/sezione/${s.n}" title="${s.breve.replace(/"/g, '&quot;')}"><span class="num">${s.n}</span><span class="txt"><b>${s.titolo}</b></span><span class="stato">${st.txt}</span></a>`;
}
function gruppo(nome, breve, sezioni, aperto, extra = '') {
  const fatte = sezioni.filter((s) => PR.sezioneCompletata(s.n)).length;
  let corpo = '';
  for (const s of sezioni) {
    corpo += cardSezione(s);
    if (s.fermataLupetti) corpo += `<div class="fermata">Fermata consigliata per i lupetti</div>`;
  }
  return `<details class="gruppo"${aperto ? ' open' : ''}><summary><span class="gruppo-nome">${nome} <span class="hint">${breve}</span></span><span class="gruppo-conto">${fatte}/${sezioni.length}</span></summary>
    <div class="percorso">${corpo}${extra}</div></details>`;
}
function elencoSezioni(apri) {
  let h = '';
  for (const g of ['lupetti', 'reparto', 'clan']) {
    const sz = SEZIONI.filter((x) => x.eta === g && !x.bloccata && !x.laboratorio);
    h += gruppo(ETA[g].nome, ETA[g].breve, sz, apri && sz.some((x) => x.n === apri));
  }
  const lab = SEZIONI.filter((x) => x.laboratorio);
  if (lab.length)
    h += gruppo('🧪 Laboratorio', 'in lavorazione: si vede solo in modalità sviluppatore', lab, apri && lab.some((x) => x.n === apri)).replace(
      'class="gruppo"',
      'class="gruppo speciale"',
    );
  const spec = SEZIONI.filter((x) => x.bloccata && !x.laboratorio);
  h += gruppo('Sezioni speciali', 'si sbloccano giocando', spec, apri && spec.some((x) => x.n === apri)).replace('class="gruppo"', 'class="gruppo speciale"');
  h += `<details class="gruppo gioco-libero"><summary><span class="gruppo-nome">Gioco libero <span class="hint">il primo prototipo</span></span><span class="gruppo-conto">🎲</span></summary><div class="percorso">
      <a class="sez" href="${PROTOTIPO}"><span class="num">🎲</span><span class="txt"><b>Missione libera</b><span>Il gioco completo, da superfacile a difficile, fuori dal percorso.</span></span><span class="stato">↗</span></a>
      <a class="sez"><span class="num">🐺</span><span class="txt"><b>Missione speciale</b><span>Sopravvivi! (Presto in arrivo)</span></span><span class="stato">🔒</span></a></div></details>`;
  return h;
}

function paginaHome() {
  dove = 'pagina iniziale';
  const ut = ultimoTest();
  const giocato = SEZIONI.some((s) => PR.avanzamento(s.n).fatti) || !!PR.ultimo();
  const prima = !giocato && (!ut || testAzzerato());
  const nov = statoNovita(), novNuova = !!nov?.nuovo;
  const pastiglie = (conTest) => `<nav class="pastiglie" aria-label="Scorciatoie">
      <a class="pastiglia" href="#/distintivi">🏅 Distintivi</a>
      ${nov ? `<a class="pastiglia${novNuova ? ' nuova' : ''}" href="#/novita"${novNuova ? ` aria-label="Novità della versione ${nov.versione}, non ancora viste"` : ''}>✨ Novità</a>` : ''}
      <button class="pastiglia" id="apriStrumenti">🧰 Strumenti</button>
      ${conTest ? `<a class="pastiglia" href="#/test">🧪 Da dove parto?</a>` : ''}
      <a class="pastiglia" href="#/capi">🧭 Per i capi</a></nav>`;
  let h;
  if (prima) {
    h = `<section class="benvenuto">
        <h2>Impara a orientarti giocando in coppia</h2>
        <div class="tre-passi">
          <div class="passo p-carta"><span class="ic">🗺️</span><span>Il <b>navigatore</b> ha la carta</span></div>
          <div class="passo p-bussola"><span class="ic">🧭</span><span>L'<b>esploratore</b> ha la bussola</span></div>
          <div class="passo p-voce"><span class="ic">🗣️</span><span>Si <b>parlano</b> e trovano la strada</span></div>
        </div>
        <p class="benvenuto-sotto">Due telefoni che non si collegano: si gioca a voce. Ventisei sezioni, dalle basi alle carte vere.</p>
        <div class="benvenuto-azioni">
          <a class="btn primario grande" href="#/test">🧪 Fai il test: da dove parto?</a>
          <a class="btn grande" href="#/sezione/1">Comincia dalla sezione 1</a>
        </div>
        <nav class="pastiglie centro" aria-label="Scorciatoie">
          <a class="pastiglia" href="#/info">📲 Installala</a>
          <a class="pastiglia" href="#/capi">🧭 Sei un capo?</a>
          ${nov ? `<a class="pastiglia" href="#/novita">✨ Novità</a>` : ''}
        </nav>
      </section>
      <details class="tutte"><summary>Vedi tutte le sezioni</summary>
        <div id="ricerca"></div>
        <p class="hint">Tutte le sezioni sono aperte: se salti avanti ti diremo cosa conviene fare prima. Solo le sezioni speciali in fondo si sbloccano giocando.</p>
        ${elencoSezioni(null)}</details>`;
  } else {
    const r = daDoveRiprendere(), d = PR.distintivi();
    let card = '';
    if (r) {
      const { s, l } = r, a = PR.avanzamento(s.n);
      const teoriaPrima = !s.lezioni && s.teoria && !PR.teoriaLetta(s.n) && !a.fatti && !s.livelli.some((x) => x.id === PR.ultimo());
      const href = teoriaPrima ? `#/teoria/${s.n}` : l && l.gioco ? `#/gioca/${l.id}` : `#/sezione/${s.n}`;
      const cosa = teoriaPrima ? '📖 Prima la teoria' : l ? `${TIPO[l.tipo].icona} ${l.titolo}` : 'Scegli un livello';
      card = `<section class="continua">
          <a class="continua-sez" href="#/sezione/${s.n}">${giocato ? 'Continua' : 'Il test dice: parti da qui'} · sezione ${s.n} · ${s.titolo}</a>
          <div class="continua-cosa">${cosa}</div>
          <div class="continua-barra" role="progressbar" aria-label="Livelli fatti nella sezione" aria-valuemin="0" aria-valuemax="${a.totale}" aria-valuenow="${a.fatti}"><span style="width:${Math.round((100 * a.fatti) / Math.max(1, a.totale))}%;--w:${Math.round((100 * a.fatti) / Math.max(1, a.totale))}%"></span></div>
          ${r.manca ? `<a class="continua-manca" href="#/sezione/${r.manca.n}">💡 Ti manca ancora la sezione ${r.manca.n} · ${r.manca.titolo}</a>` : ''}
          <div class="continua-piede"><a class="continua-distintivi" href="#/distintivi">🏅 <span class="conta" data-n="${d.length}">${d.length}</span> ${d.length === 1 ? 'distintivo' : 'distintivi'}</a><a class="btn primario" href="${href}">${teoriaPrima ? 'Leggi' : 'Gioca'} →</a></div>
        </section>`;
    } else card = `<section class="continua"><div class="continua-cosa">🏆 Hai finito tutto il percorso!</div><div class="continua-piede"><a class="continua-distintivi" href="#/distintivi">🏅 ${d.length} distintivi</a></div></section>`;
    h = card + pastiglie(true) + `<div id="ricerca"></div>` + elencoSezioni(r && r.s.n);
  }
  contaSu = true;
  main().innerHTML = h;
  montaRicerca($('#ricerca'));
  const apri = $('#apriStrumenti');
  if (apri)
    apri.onclick = (e) => {
      e.stopPropagation(); // il menu si chiude con un clic fuori: questo clic non deve chiuderlo subito
      document.getElementById('strumentiBtn').click();
    };
}

// i numeri dei distintivi contano da 0 al totale (una volta per pagina; fermi con «riduci movimento»)
let contaSu = false;
const movimentoRidotto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function contaNumeri() {
  if (movimentoRidotto()) return;
  for (const el of document.querySelectorAll('.conta[data-n]')) {
    const fine = Number(el.dataset.n);
    if (!fine) continue;
    const t0 = performance.now(), dur = Math.min(900, 250 + fine * 60);
    const passo = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      el.textContent = String(Math.round(fine * (1 - Math.pow(1 - k, 3))));
      if (k < 1) requestAnimationFrame(passo);
    };
    el.textContent = '0';
    requestAnimationFrame(passo);
  }
}

/* ---------- i miei distintivi ---------- */
// Una prova finale superata = un distintivo. Grandi e chiari, da mostrare al capo (non c'è un registro dei risultati:
// la verifica è questa pagina, sul telefono del ragazzo).
function paginaDistintivi() {
  dove = 'distintivi';
  const conProva = SEZIONI.filter((s) => s.livelli.some((l) => l.tipo === 'prova'));
  const presi = conProva.filter((s) => PR.sezioneCompletata(s.n));
  const data = (q) => (q ? q.split('-').reverse().join('/') : '');
  const tessera = (s, i) => {
    const p = s.livelli.find((l) => l.tipo === 'prova');
    const preso = PR.sezioneCompletata(s.n);
    const chiusa = s.bloccata && !PR.sezioneAperta(s.n);
    const st = preso ? PR.stelleLivello(p.id) : 0;
    return `<a class="distintivo ${preso ? `preso eta-${s.eta}` : chiusa ? 'chiuso' : ''}" style="--i:${i}" href="#/sezione/${s.n}" aria-label="Sezione ${s.n}, ${s.titolo}: ${preso ? 'distintivo preso' : 'da prendere'}">
      <span class="distintivo-tondo">${chiusa ? '🔒' : s.n}</span>
      <span class="distintivo-nome">${s.titolo}</span>
      <span class="distintivo-sotto">${preso ? `${st ? '★'.repeat(st) : '🏅'}${PR.quando(p.id) ? ` · ${data(PR.quando(p.id))}` : ''}` : chiusa ? 'si sblocca giocando' : 'da prendere'}</span></a>`;
  };
  let h = `<p><a href="#/" class="indietro">← Percorso</a></p>
    <h2>🏅 I miei distintivi</h2>
    <p class="distintivi-conto"><b class="conta" data-n="${presi.length}">${presi.length}</b> su ${conProva.length}${presi.length ? '' : ' · ogni prova finale superata ti dà il distintivo della sezione'}</p>`;
  for (const g of ['lupetti', 'reparto', 'clan']) {
    const sz = conProva.filter((s) => s.eta === g && !s.bloccata);
    if (sz.length) h += `<h3 class="distintivi-gruppo">${ETA[g].nome} <span class="hint">${sz.filter((s) => PR.sezioneCompletata(s.n)).length}/${sz.length}</span></h3><div class="distintivi">${sz.map(tessera).join('')}</div>`;
  }
  const spec = conProva.filter((s) => s.bloccata);
  if (spec.length) h += `<h3 class="distintivi-gruppo">Sezioni speciali</h3><div class="distintivi">${spec.map(tessera).join('')}</div>`;
  contaSu = true;
  h += `<p class="hint centro">Sono salvati solo su questo telefono: per farli vedere al capo apri questa pagina. Per spostarli su un altro telefono, in <a href="#/info">Info</a> c'è il codice dei progressi.</p>`;
  main().innerHTML = h;
}

/* ---------- pagina di una sezione ---------- */
function paginaSezione(n, evidenzia) {
  const s = sezione(n);
  if (!s) return paginaHome();
  dove = `sezione ${s.n}`;
  let h = `<p><a href="#/" class="indietro">← Percorso</a></p>
    <h2><span class="num grande">${s.n}</span> ${s.titolo}</h2>
    <p>${s.breve} ${badgeEta(s)}${s.fermataLupetti ? ` <span class="badge">fermata lupetti</span>` : ''}</p>`;

  if (s.bloccata && !PR.sezioneAperta(s.n)) {
    const manca = s.apreCon.filter((k) => !PR.sezioneCompletata(k));
    h += `<div class="msg chiuso">🔒 Questa sezione speciale si sblocca completando la prova finale di ${elencoNaturale(manca.map(linkSez))}.</div>`;
    if (s.chiusa) h += `<p class="hint">${s.chiusa}</p>`;
    main().innerHTML = h;
    return;
  }

  const mancanti = PR.prerequisitiMancanti(s.n);
  if (mancanti.length && !s.bloccata)
    h += `<div class="msg avviso">💡 Ti consigliamo di completare prima ${elencoNaturale(mancanti.map(linkSez))}. Puoi comunque giocare questa sezione.</div>`;

  // teoria (le sezioni a lezioni hanno una teoria per ogni lezione)
  if (!s.lezioni) {
    const letta = PR.teoriaLetta(s.n);
    h += `<a class="riga teoria" href="#/teoria/${s.n}"><span class="ic">📖</span><span class="txt"><b>Teoria</b><span>${s.teoria ? (letta ? 'Già letta: riaprila quando vuoi' : 'Da leggere prima di giocare') : 'In preparazione'}</span></span><span class="stato">${letta ? '✓' : ''}</span></a>`;
  }

  // livelli (nelle sezioni a lezioni, raggruppati per lezione, ognuna con la sua teoria)
  const riga = (l) => {
    const fatto = PR.livelloFatto(l.id),
      manca = PR.requisitiMancanti(l),
      chiuso = manca.length > 0;
    const t = TIPO[l.tipo];
    const k = l.tipo === 'prova' ? '' : ` ${s.livelli.filter((x) => x.tipo === l.tipo).indexOf(l) + 1}`; // «Allenamento 3»: lo stesso nome della presentazione dei capi
    const info = `${t.nome}${k} · ${l.coppia ? '👥 in coppia' : '👤 da soli'} · circa ${l.durata} min`;
    let azioni = '';
    if (chiuso) {
      const voci = manca.map((r) =>
        r.startsWith('s')
          ? `la prova finale della sezione ${linkSez(r.slice(1))}`
          : lezione(r)
            ? `la lezione ${r} · ${lezione(r).titolo}`
            : `il livello ${r}`,
      );
      azioni = `<div class="lucchetto">🔒 Ti manca: ${elencoNaturale(voci)}</div>`;
    } else {
      if (l.gioco) {
        const st = PR.stelleLivello(l.id);
        azioni =
          `<a class="btn primario" href="#/gioca/${l.id}">${fatto ? 'Gioca ancora' : 'Gioca'}</a>` +
          (fatto
            ? `<span class="stelle" aria-label="${st} stelle su 3">${'⭐'.repeat(st)}<span class="stella-spenta">${'⭐'.repeat(3 - st)}</span></span>`
            : '');
      } else {
        azioni =
          (l.link
            ? `<a class="btn primario" href="${l.link}">Gioca</a>`
            : `<span class="btn spento">In preparazione</span>`) +
          `<label class="segna"><input type="checkbox" data-id="${l.id}" ${fatto ? 'checked' : ''}> fatto</label>`;
      }
    }
    return `<div class="riga livello ${fatto ? 'fatto' : ''} ${chiuso ? 'chiuso' : ''} ${l.id === evidenzia ? 'evidenziato' : ''}" data-livello="${l.id}"><span class="ic">${chiuso ? '🔒' : t.icona}</span>
      <span class="txt"><b>${l.titolo}</b><span>${info}</span></span>
      <span class="azioni">${azioni}</span></div>`;
  };
  if (s.lezioni) {
    for (const lz of s.lezioni) {
      const manca = PR.requisitiMancanti(lz),
        chiusa = manca.length > 0,
        fatta = PR.lezioneCompletata(lz.id),
        letta = PR.teoriaLetta(lz.id);
      h += `<section class="lezione ${chiusa ? 'chiusa' : ''} ${fatta ? 'fatta' : ''}"><h3 class="lezione-titolo"><span class="num">${lz.id}</span> ${lz.titolo} ${fatta ? '<span class="badge">✓ completata</span>' : ''}</h3>`;
      if (!chiusa)
        h += `<a class="riga teoria" href="#/teoria/${s.n}/${lz.id}"><span class="ic">📖</span><span class="txt"><b>Teoria della lezione</b><span>${letta ? 'Già letta: riaprila quando vuoi' : 'Da leggere prima di giocare'}</span></span><span class="stato">${letta ? '✓' : ''}</span></a>`;
      for (const l of s.livelli.filter((x) => x.lezione === lz.id)) h += riga(l);
      h += `</section>`;
    }
    const altri = s.livelli.filter((x) => !x.lezione);
    if (altri.length)
      h += `<section class="lezione"><h3 class="lezione-titolo">Prova finale</h3>${altri.map(riga).join('')}</section>`;
  } else for (const l of s.livelli) h += riga(l);
  if (s.livelli.some((l) => !l.gioco))
    h += `<p class="hint">Dove c'è la casella «fatto», segnala tu quando completi il livello: quei giochi non registrano ancora i risultati da soli. I progressi restano solo su questo dispositivo.</p>`;
  main().innerHTML = h;
  // arrivati dalle novità: si scorre fino al livello evidenziato
  const ev = evidenzia && main().querySelector('.riga.evidenziato');
  if (ev) setTimeout(() => ev.scrollIntoView({ block: 'center', behavior: 'smooth' }), 60);
  main()
    .querySelectorAll('input[data-id]')
    .forEach(
      (c) =>
        (c.onchange = () => {
          PR.segnaLivello(c.dataset.id, c.checked);
          paginaSezione(n, evidenzia);
        }),
    );
}

/* ---------- teoria ---------- */
async function paginaTeoria(n, livello, mio) {
  const s = sezione(n);
  if (!s) return paginaHome();
  dove = `teoria sezione ${s.n}${livello ? ' livello ' + livello : ''}`;
  let h = `<p><a href="#/sezione/${s.n}" class="indietro">← ${nomeSez(s.n)}</a></p>`;
  // sezione speciale: la teoria si apre con la sezione; nelle sezioni a lezioni, con la sua lezione
  const lz = s.lezioni ? lezione(livello) : null;
  if (s.bloccata && (!PR.sezioneAperta(s.n) || (s.lezioni && (!lz || PR.requisitiMancanti(lz).length)))) {
    main().innerHTML =
      h +
      `<div class="msg chiuso">🔒 Questa teoria si sblocca insieme alla sua ${s.lezioni ? 'lezione' : 'sezione'}.</div>`;
    return;
  }
  const file = s.lezioni ? lz && lz.teoria : s.teoria;
  if (!file) {
    main().innerHTML =
      h +
      `<article class="teoria-testo"><h2>${lz ? lz.titolo : s.titolo}</h2><p class="hint">La teoria di questa ${lz ? 'lezione' : 'sezione'} è in preparazione.${lz ? '' : ` Conterrà: ${s.breve.toLowerCase()}.`}</p></article>`;
    return;
  }
  main().innerHTML = h + `<p class="hint">Caricamento…</p>`;
  try {
    const r = await fetch(`teoria/${file}`);
    if (!r.ok) throw new Error(r.status);
    const testo = await r.text();
    if (mio !== giro) return; // nel frattempo si è cambiata pagina
    main().innerHTML =
      h +
      `<div class="row fine"><button id="fsBtn" class="btn">⛶ Schermo intero</button></div><article class="teoria-testo" id="teoria">${testo}</article>
      <p class="centro"><a class="btn primario" href="#/sezione/${s.n}">Ho letto: andiamo a giocare →</a></p>`;
    PR.segnaTeoria(lz ? lz.id : s.n);
    $('#fsBtn').onclick = () => {
      const t = $('#teoria');
      if (document.fullscreenElement) document.exitFullscreen();
      else if (t.requestFullscreen) t.requestFullscreen();
    };
  } catch (e) {
    if (mio !== giro) return;
    main().innerHTML =
      h +
      `<div class="msg avviso">Non riesco a caricare la teoria. Se stai aprendo il sito come file dal computer, usa un server locale (vedi README).</div>`;
  }
}

/* ---------- info: progressi, contatti, licenze, privacy ---------- */
function paginaInfo() {
  dove = 'info';
  main().innerHTML = `<p><a href="#/" class="indietro">← Percorso</a></p>
    <h2>Informazioni</h2>
    <section class="scheda"><h3>Installa Triangola! sul telefono</h3>
      <p>Così ha la sua icona, si apre a schermo intero e funziona anche senza rete.</p>
      <ul>
        <li><b>Android</b> (Chrome, Firefox, Edge, Samsung Internet): menu ⋮ → <b>Installa app</b> o <b>Aggiungi a schermata Home</b>.</li>
        <li><b>iPhone e iPad</b>: tocca <b>Condividi</b> (il quadrato con la freccia) → <b>Aggiungi alla schermata Home</b>. Su iOS meno recenti funziona solo da Safari.</li>
        <li><b>Computer</b>: con Chrome o Edge, l'icona di installazione nella barra degli indirizzi; con Safari su Mac, <b>File → Aggiungi al Dock</b>.</li>
      </ul>
      <p class="hint">Se il tuo browser non lo permette, nessun problema: il gioco funziona lo stesso nel browser.</p></section>
    <section class="scheda"><h3>La missione di Triangola!</h3>
      <p>Triangola! nasce per riportare le persone a vivere il territorio con curiosità, consapevolezza e autonomia.</p>
      <p>La nostra missione è insegnare a orientarsi attraverso il gioco e l'esperienza diretta: imparare a leggere una carta, usare una bussola, osservare il paesaggio e prendere decisioni durante un percorso.</p>
      <p>Crediamo che si impari meglio facendo, sperimentando e collaborando. Per questo proponiamo un approccio basato sul gioco in coppia, in cui ognuno ha un ruolo e l'apprendimento diventa una piccola avventura.</p>
      <p>L'obiettivo è andare oltre la conoscenza teorica: vogliamo che le persone acquisiscano competenze concrete e la sicurezza necessaria per uscire sul territorio, esplorare e orientarsi autonomamente, con una carta e una bussola.</p>
      <p><b>Perché sapersi orientare significa anche imparare a conoscere, vivere e rispettare il territorio.</b></p>
    </section>
    <section class="scheda"><h3>I tuoi progressi</h3>
      <p>Sono salvati solo su questo dispositivo, nel browser: nessuno li vede, nemmeno i capi. Per spostarli su un altro dispositivo copia il codice e incollalo là.</p>
      <div class="row"><button class="btn" id="espBtn">📋 Copia codice progressi</button></div>
      <div class="row"><input id="impIn" placeholder="Incolla qui un codice progressi"><button class="btn" id="impBtn">Importa</button></div>
      <div class="row"><button class="btn pericolo" id="azBtn">Azzera i progressi</button></div>
      <div id="infoMsg"></div></section>
    <section class="scheda"><h3>Carte vere sul telefono</h3>
      <p>Le carte della sezione 26 non sono dentro il sito. Per ognuna scegli tu, quando vuoi: <b>🌐 Online</b> (si scarica solo quando la usi, e il livello te lo chiede ogni volta) oppure <b>💾 Sul telefono</b> (resta salvata e funziona anche senza rete). Puoi passare dall'una all'altra in qualsiasi momento: una carta tolta dal telefono si può sempre riscaricare.</p>
      <div id="carteSalvate"></div></section>
    <section class="scheda"><h3>Contatti</h3>
      <p>Per dubbi, errori o idee usa il modulo anonimo: <button class="btn" id="fbInfo">💬 Dicci la tua</button></p>
      <p>Triangola! è un progetto aperto: il codice e i testi sono su GitHub, dove si può anche contribuire. <a class="btn" href="${REPOSITORY}" target="_blank" rel="noopener">🐙 Il progetto su GitHub</a></p>
      ${MAIL ? `<p class="hint">Mail del progetto: ${MAIL}. Se sei un lupetto o un esploratore, usa il modulo o chiedi al tuo capo.</p>` : ''}</section>
    <section class="scheda"><h3>Privacy</h3>
      <p>Il sito non usa account, non raccoglie dati e non traccia nessuno. Il modulo di feedback è anonimo e si apre solo se lo scegli tu. La posizione del GPS (negli strumenti) resta sul telefono. Anche le attività che i capi preparano in «Per i capi» restano solo sul loro telefono: nessuno le può leggere, nemmeno noi; si possono mandare ad altri solo con il link «Condividi», che contiene l'attività stessa. Solo la ricerca di un luogo per nome, nello strumento «Declinazione magnetica», manda il nome che scrivi al servizio di ricerca di OpenStreetMap (Nominatim).</p></section>
    <section class="scheda"><h3>Licenze</h3>
      <p>Codice: licenza MIT. Teoria e testi: Creative Commons Attribuzione – Condividi allo stesso modo 4.0 (CC BY-SA 4.0). Puoi riusarli e adattarli citando Triangola! e condividendo con la stessa licenza.</p>
      <p class="hint" id="versione">Versione del sito: ${VERSIONE}</p></section>
    <div id="sviluppo"></div>`;
  gestioneCarte($('#carteSalvate'));
  // 7 tocchi sulla versione aprono la modalità sviluppatore
  let tocchi = 0;
  const apriSv = () => pannelloSviluppo($('#sviluppo'));
  try {
    if (sessionStorage.getItem('triangola.sviluppo') === '1') apriSv();
  } catch (e) {}
  $('#versione').onclick = () => {
    if (++tocchi >= 7) {
      tocchi = 0;
      apriSv();
    }
  };
  const msg = (t) => ($('#infoMsg').innerHTML = `<div class="msg">${t}</div>`);
  $('#espBtn').onclick = async () => {
    const c = PR.esporta();
    try {
      await navigator.clipboard.writeText(c);
      msg('Codice copiato.');
    } catch (e) {
      prompt('Copia questo codice:', c);
    }
  };
  $('#impBtn').onclick = () => {
    try {
      PR.importa($('#impIn').value);
      msg('Progressi importati.');
    } catch (e) {
      msg('Codice non valido.');
    }
  };
  let pronto = false;
  $('#azBtn').onclick = () => {
    if (!pronto) {
      pronto = true;
      $('#azBtn').textContent = 'Sicuro? Tocca di nuovo';
      return;
    }
    PR.azzera();
    msg('Progressi azzerati.');
    $('#azBtn').textContent = 'Azzera i progressi';
    pronto = false;
  };
  $('#fbInfo').onclick = () => apriFeedback(dove, dove.startsWith('livello ') ? esitoPerFeedback(dove.slice(8)) : '');
}

/* ---------- prendere i punti di una carta vera (per chi aggiunge le carte: #/calibra/<id>) ---------- */
function paginaCalibra(id) {
  dove = 'calibra carta';
  const c = carta(id);
  if (!c) {
    main().innerHTML = `<p><a href="#/" class="indietro">← Percorso</a></p><div class="msg avviso">Nessuna carta con id «${id}» in js/carte.js.</div>`;
    return;
  }
  main().innerHTML = `<p><a href="#/" class="indietro">← Percorso</a></p><h2>Punti della carta «${c.nome}»</h2>
    <p class="hint">Tocca la carta: sotto compare la riga da copiare in <code>punti</code> (js/carte.js). Per <b>metriPerPixel</b>: «Misura», tocca due punti di cui sai la distanza e scrivi i metri.</p>
    <div class="row"><button class="btn" id="misura">📏 Misura</button><input id="metri" type="number" placeholder="metri veri" style="width:9em"></div>
    <div class="row"><button class="btn" id="sentiero">🥾 Traccia un sentiero</button><input id="snum" placeholder="numero (es. 3)" style="width:8em"><input id="snome" placeholder="nome (facoltativo)" style="width:12em"><button class="btn" id="sfine" hidden>✓ Fine sentiero</button></div>
    <p class="hint">🥾 Sentieri (per «Misura il sentiero vero»): «Traccia un sentiero», poi tocca il sentiero sulla carta dall'inizio alla fine, punto per punto, fitto nelle curve; «Fine sentiero» scrive la riga da copiare in <code>sentieri</code>.</p>
    <div class="carta-box"></div><pre id="righe" class="codice"></pre>
    <p class="centro"><a class="btn" href="#/calibra/${c.id}/disegno">✏️ Prepara il disegno semplificato (allenamento «Dalla carta al disegno»)</a></p>`;
  const righe = [],
    tocchi = [];
  let misura = false,
    traccia = null; // i punti del sentiero che si sta tracciando
  const v = vistaCarta(main().querySelector('.carta-box'), c, {
    segni: (c.punti || []).map((p) => ({ ...p, testo: '•' })),
    onTocco: (p) => {
      const x = Math.round(p.x),
        y = Math.round(p.y);
      if (traccia) {
        traccia.push({ x, y });
        v.disegna([...(c.punti || []).map((q) => ({ ...q, testo: '•' })), ...(traccia.length > 1 ? [{ linea: traccia, colore: '#ef6c00' }] : []), ...traccia.map((q) => ({ ...q, testo: '·' }))]);
        return;
      }
      if (misura) {
        tocchi.push({ x, y });
        if (tocchi.length === 2) {
          const px = Math.hypot(tocchi[1].x - tocchi[0].x, tocchi[1].y - tocchi[0].y),
            m = Number($('#metri').value);
          righe.push(
            m
              ? `metriPerPixel: ${(m / px).toFixed(3)},   // ${m} m = ${px.toFixed(1)} px`
              : `// ${px.toFixed(1)} pixel: scrivi i metri veri e misura di nuovo`,
          );
          tocchi.length = 0;
          misura = false;
        }
      } else righe.push(`{ nome: '', x: ${x}, y: ${y}, quota: null, tipo: 'altro' },`);
      $('#righe').textContent = righe.join('\n');
      v.disegna([...(c.punti || []).map((q) => ({ ...q, testo: '•' })), ...tocchi.map((q) => ({ ...q, testo: '📏' }))]);
    },
  });
  $('#misura').onclick = () => {
    misura = true;
    tocchi.length = 0;
  };
  $('#sentiero').onclick = () => {
    traccia = [];
    $('#sfine').hidden = false;
  };
  $('#sfine').onclick = () => {
    if (traccia && traccia.length >= 2)
      righe.push(`{ numero: '${$('#snum').value.replace(/'/g, '')}', nome: '${$('#snome').value.replace(/'/g, "\\'")}', punti: [${traccia.map((q) => `[${q.x}, ${q.y}]`).join(', ')}] },   // in «sentieri»`);
    $('#righe').textContent = righe.join('\n');
    traccia = null;
    $('#sfine').hidden = true;
  };
}

/* ---------- navigazione ---------- */
const SENZA_SFONDO = []; // es. ['gioca', 'teoria']: pagine dove lo sfondo non c'è
function vai() {
  const mio = ++giro;
  const parti = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  if (parti[0] === 'sezione') paginaSezione(parti[1], parti[2] && decodeURIComponent(parti[2]));
  else if (parti[0] === 'novita') {
    dove = 'novità';
    paginaNovita(main());
  } else if (parti[0] === 'teoria') paginaTeoria(parti[1], parti[2], mio);
  else if (parti[0] === 'info') paginaInfo();
  else if (parti[0] === 'distintivi') paginaDistintivi();
  else if (parti[0] === 'capi') {
    dove = 'per i capi';
    if (parti[1] === 'scheda') paginaScheda(main(), parti[2]);
    else if (parti[1] === 'mia') paginaMia(main(), parti[2]);
    else if (parti[1] === 'vedi') paginaVedi(main(), parti.slice(2).join('/'));
    else if (parti[1] === 'apri') paginaApri(main(), parti.slice(2).join('/'));
    else if (parti[1] === 'presenta') paginaPresenta(main(), parti.slice(2).join('/'));
    else paginaCapi(main());
  }
  else if (parti[0] === 'calibra' && parti[2] === 'disegno' && carta(parti[1])) {
    dove = 'disegno carta';
    paginaDisegnoAutore(main(), carta(parti[1]));
  } else if (parti[0] === 'calibra') paginaCalibra(parti[1]);
  else if (
    parti[0] === 'strumenti' &&
    ['tabella', 'profilo', 'gps', 'declinazione', 'diario', 'altimetro', 'regola'].includes(parti[1])
  ) {
    dove = `strumento ${parti[1]}`;
    ({
      tabella: paginaTabella,
      profilo: paginaProfilo,
      gps: paginaGps,
      declinazione: paginaDeclinazione,
      diario: paginaDiario,
      altimetro: paginaAltimetro,
      regola: paginaRegola,
    })[parti[1]](main());
  } else if (parti[0] === 'strumenti' && parti[1] === 'bussola') {
    dove = 'bussola da carta';
    if (parti[2] === 'guida') paginaGuidaBussola(main());
    else paginaBussola(main());
  } else if (parti[0] === 'test') {
    dove = 'test di ingresso';
    main().innerHTML = `<p><a href="#/" class="indietro">← Percorso</a></p><h2>Da dove parto?</h2><div id="area-test"></div>`;
    paginaTest($('#area-test'));
  } else if (parti[0] === 'gioca') {
    dove = `livello ${parti[1]}`;
    if (SEZIONI.some((x) => x.livelli.some((l) => l.id === parti[1]))) PR.segnaUltimo(parti[1]);
    paginaGioco(main(), parti[1], mio, () => giro, parti[2] || null);
  } else paginaHome();
  window.scrollTo(0, 0);
  // lo sfondo con la bussola di carta e il sentiero: per ora su tutte le pagine, anche nei livelli, per provarlo.
  // Per toglierlo da qualche pagina basta scriverla in SENZA_SFONDO (per esempio 'gioca' per i livelli).
  sfondo(!SENZA_SFONDO.includes(parti[0] || ''));
  // passaggio tra le pagine: una dissolvenza brevissima (CSS; ferma con «riduci movimento»)
  const m = main();
  m.classList.remove('entra');
  void m.offsetWidth;
  m.classList.add('entra');
  if (contaSu) { contaSu = false; contaNumeri(); }
}
window.addEventListener('hashchange', vai);
$('#fbBtn').onclick = () => apriFeedback(dove, dove.startsWith('livello ') ? esitoPerFeedback(dove.slice(8)) : '');
avviaStrumenti($('#strumentiBtn'));
vai();

avviaInstallazione();

// Nei livelli, «Avanti →», «Bivio successivo ▶», «Prossimo sentiero ▶»…: la domanda nuova si legge dall'inizio,
// quindi si torna su. Si ascolta in cattura: il tasto, quando ha fatto il suo lavoro, spesso non c'è più (la pagina
// del livello si ridisegna), e si scorre al fotogramma dopo, a domanda nuova già disegnata.
document.addEventListener('click', (e) => {
  const b = e.target.closest('#avanti, #prossimo');
  if (!b || !b.closest('main')) return;
  requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'instant' }));
}, true);

// PWA: funziona anche offline dopo la prima visita.
// Quando arriva una versione nuova del sito, compare l'avviso "Aggiorna".
// In locale (Live Server) niente service worker: si vedono sempre i file appena salvati.
const inLocale =
  ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname) || location.hostname.startsWith('192.168.');
if ('serviceWorker' in navigator && inLocale) {
  navigator.serviceWorker
    .getRegistrations()
    .then((rs) => rs.forEach((r) => r.unregister()))
    .catch(() => {});
  if (window.caches)
    caches
      .keys()
      .then((ks) => ks.forEach((k) => caches.delete(k)))
      .catch(() => {});
} else if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  const cera = !!navigator.serviceWorker.controller; // alla prima visita non c'è niente da aggiornare
  navigator.serviceWorker
    .register('sw.js', { updateViaCache: 'none' })
    .then((reg) => {
      const controlla = () => reg.update().catch(() => {});
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') controlla();
      });
      setInterval(controlla, 30 * 60 * 1000);
    })
    .catch(() => {});
  // La versione nuova è arrivata, ma la pagina aperta ha ancora in memoria il codice vecchio: al primo cambio di
  // pagina (aprire un livello, tornare alla sezione, la teoria…) si ricarica da sola, restando dove va. Dentro un
  // livello non si ricarica mai, per non perdere una partita a metà; c'è anche l'avviso «Aggiorna» per farlo subito.
  // Così il numero di versione che si vede è sempre quello del codice che gira, e non si mescolano file vecchi e nuovi.
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!cera) return;
    avvisoAggiornamento();
    window.addEventListener('hashchange', () => location.reload());
  });
}
// Schermo intero per tutta l'app, con un pulsante discreto nella testata. Utile anche sui telefoni che disegnano
// l'app sotto la barra di stato senza dire quanto è alta (alcuni Samsung con Samsung Internet): a schermo intero la
// barra di stato sparisce. Si esce toccando di nuovo il pulsante, o con il gesto «indietro». Dove il browser non lo
// permette (iPhone) il pulsante non c'è.
{
  const b = document.getElementById('schermoBtn');
  const el = document.documentElement;
  const entra = el.requestFullscreen || el.webkitRequestFullscreen;
  const attivo = () => document.fullscreenElement || document.webkitFullscreenElement;
  if (b && entra && (document.fullscreenEnabled || document.webkitFullscreenEnabled)) {
    b.hidden = false;
    const aggiorna = () => {
      const si = !!attivo();
      b.setAttribute('aria-pressed', si ? 'true' : 'false');
      b.title = si ? 'Esci dallo schermo intero' : 'Schermo intero';
      b.setAttribute('aria-label', b.title);
    };
    b.onclick = () => {
      try {
        if (attivo()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
        else {
          const p = entra.call(el, { navigationUI: 'hide' });
          if (p && p.catch) p.catch(() => {});
        }
      } catch (e) {}
    };
    document.addEventListener('fullscreenchange', aggiorna);
    document.addEventListener('webkitfullscreenchange', aggiorna);
    // anche in fondo alla pagina, nel piè di pagina
    const piede = document.querySelector('.piede');
    if (piede) {
      piede.insertAdjacentHTML('beforeend', ` · <button type="button" class="link-piede" id="schermoPiede">⛶ schermo intero</button>`);
      const bp = piede.querySelector('#schermoPiede');
      bp.onclick = () => b.click();
      const testo = () => (bp.textContent = attivo() ? '⛶ esci dallo schermo intero' : '⛶ schermo intero');
      document.addEventListener('fullscreenchange', testo);
      document.addEventListener('webkitfullscreenchange', testo);
    }
    avvisoSchermo(b);
  }
}
// Il fumetto sotto il pulsante ⛶: lassù, piccolo, non si capirebbe a cosa serve. Compare la prima volta (sui
// telefoni e tablet), poi dopo un mese da quando lo si è chiuso; con «Sì» o «No» si richiude e resta solo l'icona.
function avvisoSchermo(b) {
  const CHIAVE = 'triangola.schermo.avviso',
    MESE = 30 * 24 * 3600 * 1000;
  let quando = 0;
  try {
    quando = Number(localStorage.getItem(CHIAVE)) || 0;
  } catch (e) {}
  if (Date.now() - quando < MESE) return;
  if (!matchMedia('(pointer: coarse)').matches) return; // solo dove si tocca lo schermo
  const f = document.createElement('div');
  f.className = 'fumetto-schermo';
  f.setAttribute('role', 'dialog');
  f.setAttribute('aria-label', 'Schermo intero');
  f.innerHTML = `<p>La pagina si vede tagliata in alto? Mettila a <b>schermo intero</b>.</p>
    <div class="row"><button class="btn primario piccolo" data-si>⛶ Sì</button><button class="btn piccolo" data-no>No, grazie</button></div>
    <p class="hint">Puoi farlo quando vuoi con ⛶ qui sopra.</p>`;
  const chiudi = () => {
    try {
      localStorage.setItem(CHIAVE, String(Date.now()));
    } catch (e) {}
    f.remove();
  };
  f.querySelector('[data-si]').onclick = () => {
    chiudi();
    b.click();
  };
  f.querySelector('[data-no]').onclick = chiudi;
  const posto = () => {
    const r = b.getBoundingClientRect();
    f.style.top = `${Math.round(r.bottom + 8)}px`;
    f.style.setProperty('--freccia-x', `${Math.round(window.innerWidth - r.left - r.width / 2)}px`);
  };
  document.body.appendChild(f);
  posto();
  addEventListener('resize', posto);
}
// In fondo alla pagina, la frase sulla collaborazione con il Settore Competenze AGESCI: la divido in parole e la faccio
// comparire parola per parola la prima volta che arriva sullo schermo (lo stile è in css/stile.css, «.collaborazione»).
{
  const p = document.querySelector('.collaborazione-testo');
  if (p) {
    let i = 0;
    const dividi = (nodo) => {
      for (const n of [...nodo.childNodes]) {
        if (n.nodeType === Node.TEXT_NODE) {
          const pezzi = n.textContent.split(/(\s+)/);
          const fr = document.createDocumentFragment();
          for (const t of pezzi) {
            if (!t) continue;
            if (/^\s+$/.test(t)) fr.append(t);
            else {
              const sp = document.createElement('span');
              sp.className = 'coll-parola';
              sp.style.setProperty('--i', i++);
              sp.textContent = t;
              fr.append(sp);
            }
          }
          n.replaceWith(fr);
        } else dividi(n);
      }
    };
    dividi(p);
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((voci) => {
        if (voci.some((v) => v.isIntersecting)) {
          p.classList.add('vista');
          io.disconnect();
        }
      }, { threshold: 0.6 });
      // aspetto che la pagina sia disegnata: all'avvio «main» è ancora vuoto e la frase sembrerebbe già sullo schermo
      setTimeout(() => io.observe(p), 700);
    } else p.classList.add('vista');
  }
}

// il numero della versione che gira davvero, piccolo nel piè di pagina
{
  const piede = document.querySelector('.piede');
  if (piede && self.TRIANGOLA_VERSIONE) piede.insertAdjacentHTML('afterbegin', `<span class="versione-piede">v${self.TRIANGOLA_VERSIONE}</span> · `);
}
// «✓ pronta anche senza rete»: il service worker ha salvato tutto il sito (lo installa tutto insieme, quindi se controlla
// la pagina e la sua cache c'è, c'è tutto). Nel piè di pagina: il capo chiede
// «avete la spunta?» e sa chi in sede potrà giocare senza campo.
async function prontaOffline() {
  try {
    if (!navigator.serviceWorker?.controller || !window.caches) return false;
    return (await caches.keys()).some((k) => k.startsWith('triangola-') && k !== 'triangola-carte');
  } catch {
    return false;
  }
}
function segnaOffline() {
  prontaOffline().then((si) => {
    document.body.classList.toggle('offline-pronta', si);
    const piede = document.querySelector('.piede');
    if (si && piede && !piede.querySelector('.offline-piede')) piede.querySelector('.versione-piede')?.insertAdjacentHTML('afterend', ` · <span class="offline-piede" title="Triangola! è salvata su questo telefono: funziona anche senza campo">✓ pronta anche senza rete</span>`);
  });
}
segnaOffline();
navigator.serviceWorker?.addEventListener('controllerchange', segnaOffline);
function avvisoAggiornamento() {
  if (document.getElementById('aggiorna')) return;
  const d = document.createElement('div');
  d.id = 'aggiorna';
  d.className = 'aggiorna';
  d.setAttribute('role', 'status');
  d.innerHTML = `<span>✨ È disponibile una nuova versione di Triangola!</span><button class="btn primario piccolo">Aggiorna</button>`;
  d.querySelector('button').onclick = () => location.reload();
  document.body.appendChild(d);
}
