// La regola dei tempi del gruppo («la nostra regola»), salvata sul telefono, e la pagina per cambiarla:
//   #/strumenti/regola
// La usano gli strumenti (⏱️ Tempi, 📋 Tabella di marcia, 🧭 Diario dei tratti). Nei livelli (allenamenti, missioni,
// prove) resta sempre la regola del gioco, uguale per tutti, così le risposte si possono correggere.
// La regola: minuti per ogni km, più minuti ogni 100 m di salita, più minuti ogni 100 m di discesa (soste a parte).
// Si può partire da un modello o calcolarla da un'uscita vera: si scrivono i tratti fatti (km, salita, discesa e
// minuti davvero impiegati, o si prendono dal Diario dei tratti) e si trova di quanto il gruppo è più lento o più
// veloce della regola del gioco.

export const REGOLA_GIOCO = { km: 15, su: 15, giu: 5, nome: 'Regola del gioco' };
export const MODELLI = [
  { km: 15, su: 15, giu: 5, nome: 'Escursionista medio (come i cartelli)' },
  { km: 20, su: 20, giu: 8, nome: 'Lupetti' },
  { km: 18, su: 20, giu: 6, nome: 'Reparto con lo zaino' },
  { km: 12, su: 12, giu: 4, nome: 'Clan allenato' },
];
const CHIAVE = 'triangola.regola';
const PROVE = 'triangola.regola.prove'; // i tratti scritti per calcolarla

const num = (v) => { const n = Number(String(v ?? '').replace(',', '.')); return String(v ?? '').trim() !== '' && Number.isFinite(n) ? n : null; };
const leggiJ = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; } };
const salvaJ = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* niente */ } };
const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const n1 = (v) => v.toLocaleString('it-IT', { maximumFractionDigits: 1 });
const n2 = (v) => v.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const ore = (min) => { const m = Math.round(min); return m >= 60 ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}` : `${m} min`; };

export function leggiRegola() {
  const r = leggiJ(CHIAVE, null);
  return r && [r.km, r.su, r.giu].every((v) => Number.isFinite(v) && v >= 0) ? r : { ...REGOLA_GIOCO };
}
export const salvaRegola = (r) => salvaJ(CHIAVE, r);
export const eGioco = (r) => r.km === REGOLA_GIOCO.km && r.su === REGOLA_GIOCO.su && r.giu === REGOLA_GIOCO.giu;
// minuti per un tratto: metri, salita e discesa in metri
export const minutiRegola = (m, su, giu, r = leggiRegola()) => (m / 1000) * r.km + (su / 100) * r.su + (giu / 100) * r.giu;
export const testoRegola = (r = leggiRegola()) => `${n1(r.km)} min ogni km + ${n1(r.su)} min ogni 100 m di salita + ${n1(r.giu)} min ogni 100 m di discesa`;

// di quanto il gruppo è più lento (>1) o più veloce (<1) della regola del gioco, dai tratti fatti davvero
export function fattore(tratti) {
  let reale = 0, gioco = 0;
  for (const t of tratti) {
    const m = num(t.km), su = num(t.su) || 0, giu = num(t.giu) || 0, min = num(t.min);
    if (m == null || min == null || min <= 0) continue;
    reale += min;
    gioco += minutiRegola(m * 1000, su, giu, REGOLA_GIOCO);
  }
  return gioco > 0 ? reale / gioco : null;
}
export const proposta = (k) => ({ km: Math.round(REGOLA_GIOCO.km * k), su: Math.round(REGOLA_GIOCO.su * k), giu: Math.max(1, Math.round(REGOLA_GIOCO.giu * k)), nome: 'La nostra regola' });

// i tratti presi dal Diario dei tratti: tabella caricata e orari di arrivo segnati
function dalDiario() {
  const D = leggiJ('triangola.diario', null);
  if (!D || !D.piano || !D.piano.tappe || !D.arrivi) return [];
  const minuti = (o) => { const [h, m] = String(o || '').split(':').map(Number); return Number.isFinite(h) && Number.isFinite(m) ? h * 60 + m : null; };
  let prima = minuti(D.inizio);
  const out = [];
  D.piano.tappe.forEach((t, i) => {
    const arr = minuti(D.arrivi[i]);
    if (arr != null && prima != null && num(t.m)) out.push({ km: String(num(t.m) / 1000).replace('.', ','), su: t.su || '0', giu: t.giu || '0', min: String(arr - prima) });
    prima = arr != null ? arr + (num(t.sosta) || 0) : null;
  });
  return out.filter((t) => num(t.min) > 0);
}

export function paginaRegola(main) {
  let R = leggiRegola();
  let prove = leggiJ(PROVE, [{ km: '', su: '', giu: '', min: '' }]);
  const disegna = () => {
    const k = fattore(prove), P = k ? proposta(k) : null;
    main.innerHTML = `<p><a href="#/" class="indietro">← Percorso</a></p><h2>🚶 La nostra regola dei tempi</h2>
      <p class="hint">Ogni gruppo ha il suo passo. Qui scrivi la vostra regola: la usano gli strumenti ⏱️ Tempi, 📋 Tabella di marcia e 🧭 Diario dei tratti.
        Nei livelli del gioco resta sempre la regola del gioco (15 · 15 · 5), uguale per tutti.</p>
      <section class="scheda">
        <h3>${esc(R.nome || 'La nostra regola')}${eGioco(R) ? ' <span class="badge">regola del gioco</span>' : ''}</h3>
        <div class="tm-campi regola-campi">
          <label>Nome <input id="rnome" value="${esc(R.nome || '')}" placeholder="Reparto Aquile"></label>
          <label>min ogni km <input id="rkm" inputmode="decimal" value="${n1(R.km)}"></label>
          <label>min ogni 100 m di salita <input id="rsu" inputmode="decimal" value="${n1(R.su)}"></label>
          <label>min ogni 100 m di discesa <input id="rgiu" inputmode="decimal" value="${n1(R.giu)}"></label>
        </div>
        <p class="hint" id="resempio"></p>
        <p class="row"><button class="btn primario" id="rsalva">💾 Salva la nostra regola</button><button class="btn" id="rgioco">↩️ Torna alla regola del gioco</button></p>
        <p class="hint">Parti da un modello e aggiustalo:</p>
        <div class="row">${MODELLI.map((m, i) => `<button class="btn piccolo" data-mod="${i}">${esc(m.nome)} (${m.km} · ${m.su} · ${m.giu})</button>`).join('')}</div>
      </section>
      <section class="scheda">
        <h3>📐 Calcolala dalla vostra uscita</h3>
        <p class="hint">Scrivi alcuni tratti fatti davvero, senza le soste: km, metri di salita e di discesa, e i minuti che ci avete messo. Più tratti (e più vari) scrivi, meglio è.</p>
        <div class="tabella-marcia">${prove.map((t, i) => `<div class="riga-marcia" data-i="${i}"><div class="tratta-marcia">Tratto ${i + 1} <button class="btn piccolo" data-via="${i}" aria-label="Togli il tratto ${i + 1}">🗑️</button></div>
          ${[['km', 'km'], ['su', 'Salita m'], ['giu', 'Discesa m'], ['min', 'Minuti veri']].map(([k, l]) => `<label class="casella-marcia"><span>${l}</span><input data-k="${k}" inputmode="decimal" value="${esc(t[k])}"></label>`).join('')}</div>`).join('')}</div>
        <p class="row"><button class="btn" id="piu">➕ Aggiungi un tratto</button>${dalDiario().length ? '<button class="btn" id="diario">🧭 Prendi i tempi dal Diario dei tratti</button>' : ''}</p>
        <div id="esito">${k ? `<div class="msg">Siete <b>${k > 1.02 ? `più lenti del ${Math.round((k - 1) * 100)}%` : k < 0.98 ? `più veloci del ${Math.round((1 - k) * 100)}%` : 'giusti come la regola del gioco'}</b> (×${n2(k)}). La vostra regola: <b>${P.km} · ${P.su} · ${P.giu}</b> (${testoRegola(P)}).</div>
          <p class="row"><button class="btn primario" id="usa">✅ Usa questa regola</button></p>` : ''}</div>
      </section>`;
    const leggiCampi = () => ({ nome: main.querySelector('#rnome').value.trim() || 'La nostra regola', km: num(main.querySelector('#rkm').value), su: num(main.querySelector('#rsu').value), giu: num(main.querySelector('#rgiu').value) });
    const esempio = () => {
      const c = leggiCampi();
      main.querySelector('#resempio').innerHTML = [c.km, c.su, c.giu].every((v) => v != null) ? `Esempio: 3 km con 400 m di salita → ${ore(minutiRegola(3000, 400, 0, c))} di cammino (con la regola del gioco: ${ore(minutiRegola(3000, 400, 0, REGOLA_GIOCO))}).` : 'Scrivi tutti e tre i numeri.';
    };
    esempio();
    main.querySelectorAll('#rkm, #rsu, #rgiu').forEach((x) => (x.oninput = esempio));
    main.querySelector('#rsalva').onclick = () => {
      const c = leggiCampi();
      if (![c.km, c.su, c.giu].every((v) => v != null && v >= 0)) return;
      R = c; salvaRegola(R); disegna();
      main.querySelector('#esito').insertAdjacentHTML('beforebegin', '<div class="msg bene">✅ Regola salvata: la usano gli strumenti.</div>');
    };
    main.querySelector('#rgioco').onclick = () => { R = { ...REGOLA_GIOCO }; salvaRegola(R); disegna(); };
    main.querySelectorAll('[data-mod]').forEach((b) => (b.onclick = () => {
      const m = MODELLI[b.dataset.mod];
      main.querySelector('#rnome').value = m.nome; main.querySelector('#rkm').value = n1(m.km); main.querySelector('#rsu').value = n1(m.su); main.querySelector('#rgiu').value = n1(m.giu);
      esempio();
    }));
    main.querySelectorAll('.riga-marcia input').forEach((x) => (x.onchange = () => {
      prove[x.closest('[data-i]').dataset.i][x.dataset.k] = x.value; salvaJ(PROVE, prove); disegna();
    }));
    main.querySelectorAll('[data-via]').forEach((b) => (b.onclick = () => { prove.splice(Number(b.dataset.via), 1); if (!prove.length) prove.push({ km: '', su: '', giu: '', min: '' }); salvaJ(PROVE, prove); disegna(); }));
    main.querySelector('#piu').onclick = () => { prove.push({ km: '', su: '', giu: '', min: '' }); salvaJ(PROVE, prove); disegna(); };
    const dia = main.querySelector('#diario');
    if (dia) dia.onclick = () => { prove = dalDiario(); salvaJ(PROVE, prove); disegna(); };
    const usa = main.querySelector('#usa');
    if (usa) usa.onclick = () => { R = proposta(fattore(prove)); salvaRegola(R); disegna(); };
  };
  disegna();
}
