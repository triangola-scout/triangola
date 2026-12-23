// Per i capi · «Presenta»: l'attività come diapositive per i ragazzi, a schermo intero (pensata per il proiettore).
//   #/capi/presenta/<fonte>   fonte: scheda:<id> | mia:<id> | link:<dati>
// Copertina → per ogni fase: la fase (cosa fanno i ragazzi, timer facoltativo) e i suoi contenuti (livello con il QR
// code, teoria un paragrafo per diapositiva, fuori, testo) → chiusura (la prova con il QR, le domande).
// Si scorre con ‹ ›, con le frecce della tastiera o trascinando. I QR si disegnano qui (js/vendor/qrcode.js, MIT).

import { nomeOrdinale } from './dati.js';
import { fonte, livello, sezione, partiTeoria, partiScelte, codiceDa, urlBase, ETA } from './capi-attivita.js';

const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.max(0, Math.floor(s % 60))).padStart(2, '0')}`;

let caricato = null;
const caricaQr = () => caricato || (caricato = new Promise((ok, no) => {
  if (window.qrcode) return ok(window.qrcode);
  const s = document.createElement('script');
  s.src = 'js/vendor/qrcode.js';
  s.onload = () => ok(window.qrcode);
  s.onerror = no;
  document.head.append(s);
}));
function qrSvg(testo) {
  const q = window.qrcode(0, 'M');
  q.addData(testo);
  q.make();
  return q.createSvgTag({ cellSize: 4, margin: 4, scalable: true }).replace(/ width="[^"]*"| height="[^"]*"/g, '');
}

// accanto al QR: il QR apre il browser predefinito, che può non essere quello dove il ragazzo gioca di solito
// (con il nome che i ragazzi vedono nel gioco: sezione, «Allenamento 1», titolo; il codice 4.a1 funziona nella ricerca)
const aMano = (id, codice) => {
  const o = nomeOrdinale(id);
  const dove = o ? `<b>sezione ${o.s.n}</b> → <b>${o.nome}</b> «${esc(o.l.titolo)}»` : `il livello <b>${esc(id)}</b>`;
  return `<p class="pr-amano">📱 Se non si apre dove giochi di solito, entra a mano in Triangola!: ${dove}${codice ? `, codice partita <b>${codice}</b>` : ''}. Oppure scrivi <b>${esc(id)}</b> nella ricerca.</p>`;
};

async function diapositive(a) {
  const tempi = [];
  const d = [];
  d.tempi = tempi;
  const tot = a.fasi.reduce((s, x) => s + (Number(x.minuti) || 0), 0);
  if (a.mostra?.copertina !== false) d.push({ html: `<div class="pr-copertina"><div class="pr-logo">🧭 Triangola!</div><h1>${esc(a.titolo)}</h1>${a.obiettivo ? `<p class="pr-grande">${esc(a.obiettivo)}</p>` : ''}<p class="pr-tenue">${ETA[a.eta] || ''} · ${tot} minuti</p></div>` });
  for (const [i, f] of a.fasi.entries()) {
    tempi[i] = f.timer !== false && Number(f.minuti) > 0 ? Number(f.minuti) * 60 : 0;
    if (f.mostra !== false) d.push({ fase: i,
      html: `<div class="pr-fase"><p class="pr-tenue">Fase ${i + 1} di ${a.fasi.length}</p><h1>${esc(f.titolo)}</h1>${f.ragazzi ? `<p class="pr-grande">${esc(f.ragazzi)}</p>` : ''}</div>` });
    for (const c of f.contenuti) {
      if (c.nascosto || c.perso) continue; // il capo l'ha tolto dalla presentazione (resta nella sua scheda)
      if (c.tipo === 'livello') {
        const t = livello(c.id); if (!t) continue;
        const codice = t.l.coppia ? codiceDa(c) : null;
        const url = `${urlBase()}#/gioca/${c.id}${codice ? '/' + codice : ''}`;
        d.push({ fase: i, html: `<div class="pr-livello"><div class="pr-qr">${qrSvg(url)}</div><div class="pr-livello-testo"><p class="pr-tenue">${t.l.tipo === 'missione' ? '👥 Missione in coppia' : t.l.tipo === 'prova' ? '🏅 Prova finale' : '🎯 Allenamento'} · sezione ${t.s.n}</p>
          <h1>${esc(t.l.titolo)}</h1><p class="pr-grande">Inquadra il QR code e gioca.</p>${t.l.coppia ? `<p class="pr-grande">${codice ? `Codice partita: <b class="pr-codice">${codice}</b> · scegliete navigatore ed esploratore` : 'In coppia: due telefoni, stesso codice partita'}</p>` : ''}${aMano(c.id, codice)}<p class="pr-tenue pr-url">${esc(url)}</p></div></div>` });
      } else if (c.tipo === 'teoria') {
        const s = sezione(c.n), parti = partiScelte(c, await partiTeoria(c.n));
        for (const p of parti) d.push({ fase: i, html: `<div class="pr-teoria"><p class="pr-tenue">📖 ${s ? `${s.n} · ${esc(s.titolo)}` : ''}</p><h1>${esc(p.titolo === 'Introduzione' && s ? s.titolo : p.titolo)}</h1><div class="pr-teoria-corpo teoria">${p.html}</div></div>` });
      } else if (c.tipo === 'fuori') d.push({ fase: i, html: `<div class="pr-fase"><p class="pr-tenue">🧭 Fuori, con la bussola vera</p><p class="pr-grande">${esc(c.testo)}</p></div>` });
      else d.push({ fase: i, html: `<div class="pr-fase"><p class="pr-grande">${esc(c.testo).replace(/\n/g, '<br>')}</p></div>` });
    }
  }
  const v = a.verifica || {}, prova = v.prova && livello(v.prova);
  if ((prova || v.domande?.length) && a.mostra?.chiusura !== false)
    d.push({ html: `<div class="pr-livello pr-chiusura">${prova ? `<div class="pr-qr">${qrSvg(`${urlBase()}#/gioca/${v.prova}`)}</div>` : ''}<div class="pr-livello-testo"><p class="pr-tenue">🏅 Per finire</p>${prova ? `<h1>${esc(prova.l.titolo)}</h1><p class="pr-grande">La prova per il distintivo: inquadra il QR code.</p>${aMano(v.prova)}` : '<h1>Com\'è andata?</h1>'}${v.domande?.length ? `<ul class="${prova ? 'pr-medio' : 'pr-grande'}">${v.domande.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${prova ? `<p class="pr-tenue pr-url">${esc(`${urlBase()}#/gioca/${v.prova}`)}</p>` : ''}</div></div>` });
  return d;
}

export async function paginaPresenta(main, f) {
  const r = await fonte(f);
  if (!r) { main.innerHTML = `<p><a href="#/capi" class="indietro">← Per i capi</a></p><div class="msg avviso">Attività non trovata.</div>`; return; }
  main.innerHTML = `<p><a href="#/capi/vedi/${f}" class="indietro">← ${esc(r.a.titolo)}</a></p><p class="hint">Preparo le diapositive…</p>`;
  try { await caricaQr(); } catch { main.innerHTML += `<div class="msg avviso">Non riesco a caricare i QR code: serve la rete la prima volta.</div>`; return; }
  const D = await diapositive(r.a);
  if (!D.length) { main.innerHTML += `<div class="msg avviso">Non c'è niente da mostrare: nell'attività hai nascosto tutto.</div>`; return; }
  let k = 0;
  const timer = {}; // per fase: {resto, via (timestamp) | null}; il timer di una fase resta anche sulle sue diapositive
  const el = document.createElement('div');
  el.className = 'presenta';
  el.tabIndex = -1;
  el.innerHTML = `<div class="pr-diapo"></div>
    <button class="pr-freccia pr-sx" aria-label="Indietro">‹</button><button class="pr-freccia pr-dx" aria-label="Avanti">›</button>
    <div class="pr-barra"><span class="pr-num"></span><span class="pr-timer" role="button" tabindex="0" aria-label="Avvia o ferma il timer"></span><span class="sp"></span><button class="pr-schermo" aria-label="Schermo intero">⛶</button><button class="pr-esci" aria-label="Esci">✕ Esci</button></div>`;
  document.body.append(el);
  const diapo = el.querySelector('.pr-diapo'), tm = el.querySelector('.pr-timer');
  const mostraTimer = () => {
    const fa = D[k].fase, durata = fa != null ? D.tempi[fa] : 0;
    if (!durata) { tm.hidden = true; return; }
    tm.hidden = false;
    const t = timer[fa] || (timer[fa] = { resto: durata, via: null });
    const resto = t.via ? t.resto - (Date.now() - t.via) / 1000 : t.resto;
    tm.textContent = `⏱️ ${mmss(Math.max(0, resto))}${t.via ? '' : ' ▶'}`;
    tm.classList.toggle('finito', resto <= 0);
  };
  const vai = (n) => {
    k = Math.max(0, Math.min(D.length - 1, n));
    diapo.innerHTML = D[k].html;
    el.querySelector('.pr-num').textContent = `${k + 1} / ${D.length}`;
    el.querySelector('.pr-sx').disabled = k === 0;
    el.querySelector('.pr-dx').disabled = k === D.length - 1;
    mostraTimer();
  };
  const tic = setInterval(mostraTimer, 500);
  tm.onclick = () => {
    const fa = D[k].fase, t = fa != null && timer[fa]; if (!t) return;
    if (t.via) { t.resto -= (Date.now() - t.via) / 1000; t.via = null; } else if (t.resto > 0) t.via = Date.now(); else { t.resto = D.tempi[fa]; }
    mostraTimer();
  };
  const esci = () => {
    clearInterval(tic); document.removeEventListener('keydown', tasti);
    if (document.fullscreenElement === el) document.exitFullscreen().catch(() => {});
    el.remove(); location.hash = `#/capi/vedi/${f}`;
  };
  const tasti = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); vai(k + 1); }
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); vai(k - 1); }
    if (e.key === 'Escape' && !document.fullscreenElement) esci();
  };
  document.addEventListener('keydown', tasti);
  el.querySelector('.pr-sx').onclick = () => vai(k - 1);
  el.querySelector('.pr-dx').onclick = () => vai(k + 1);
  el.querySelector('.pr-esci').onclick = esci;
  el.querySelector('.pr-schermo').onclick = () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); else el.requestFullscreen({ navigationUI: 'hide' }).catch(() => {}); };
  // trascinare con il dito: a sinistra avanti, a destra indietro
  let x0 = null;
  diapo.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
  diapo.addEventListener('pointerup', (e) => { if (x0 != null && Math.abs(e.clientX - x0) > 60) vai(k + (e.clientX < x0 ? 1 : -1)); x0 = null; });
  addEventListener('hashchange', function via() { if (document.body.contains(el)) { clearInterval(tic); document.removeEventListener('keydown', tasti); el.remove(); } removeEventListener('hashchange', via); });
  vai(0);
  el.focus();
  try { await el.requestFullscreen({ navigationUI: 'hide' }); } catch { /* resta grande nella pagina */ }
}
