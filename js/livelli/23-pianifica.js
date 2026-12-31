// Sezione 23 · Allenamento «Pianifica l'uscita» (da soli)
// Come la sera prima di un'uscita, con la carta: si sceglie il percorso sentiero per sentiero, poi si compila la
// tabella di marcia (metri col curvimetro, salita e discesa contando le curve, minuti con la regola del gioco) e
// si controlla di rispettare i vincoli: l'ora di arrivo e, a volte, il passaggio dalla fonte per l'acqua.
// I sentieri si percorrono nei due sensi.

import {casuale} from "../motore/caso.js";
import {creaEscursione, vistaCarta, percorso, daQui, tratta, tempoTratta, vicinoA, suGiuCurve, minuti, segnoTesto, orario, EQUI} from "../motore/escursione.js";
import {curvimetro} from "./23-misura.js";

const PARTENZA = 8 * 60;

function scenario(r){
  for (let k = 0; k < 60; k++){
    const es = creaEscursione(String(r()));
    const paese = es.nodi.find(n => n.tipo === "paese"), fonte = es.nodi.find(n => n.tipo === "fonte");
    const mete = es.nodi.filter(n => ["cima", "rifugio", "colle"].includes(n.tipo));
    const meta = r.scegli(mete), migliore = percorso(es, paese.id, meta.id);
    if (!migliore || migliore.length < 2) continue;
    let acqua = false, giusto = migliore;
    if (!migliore.some(t => t.a.id === fonte.id) && r() < 0.5){
      const a = percorso(es, paese.id, fonte.id), b = percorso(es, fonte.id, meta.id);
      const via = a && b ? [...a, ...b] : null;
      if (via && new Set(via.map(t => t.sentiero.id)).size === via.length){ acqua = true; giusto = via; }
    }
    const tempo = giusto.reduce((s, t) => s + tempoTratta(t), 0);
    const entro = PARTENZA + Math.ceil((tempo * 1.2 + 20) / 15) * 15;
    return {es, paese, fonte, meta, acqua, entro, giusto};
  }
  throw new Error("scenario");
}

const tol = (n, vero, p, minimo) => Math.abs(n - vero) <= Math.max(minimo, vero * p);

export function avvia(el, api){
  const r = casuale();
  const {es, paese, fonte, meta, acqua, entro} = scenario(r);
  const scelte = []; // le tratte del percorso scelto
  let fase = "percorso", curvi = null;
  const fine = () => (scelte.length ? scelte.at(-1).a : paese);
  if (window.__TRIANGOLA_TEST) window.__TRIANGOLA_TEST.pianifica = {es, paese, meta, fonte, acqua, entro, scelte, aggiungi: t => { scelte.push(t); aggiornaPercorso(); }, percorso, tratta};

  el.innerHTML = `<div class="quiz pianifica">
      <p class="domanda">🗓️ Uscita di squadriglia: partenza da 🏁 <b>${paese.nome}</b> alle <b>${orario(PARTENZA)}</b>, meta 🚩 <b>${meta.nome}</b>.
        Dovete arrivare <b>entro le ${orario(entro)}</b> (senza contare le soste)${acqua ? `, e passare dalla 💧 <b>${fonte.nome}</b> per prendere l'acqua` : ""}.</p>
      <p class="hint" id="passo">1️⃣ <b>Scegli il percorso</b>: tocca i sentieri uno dopo l'altro, partendo da ${paese.nome}. I sentieri si fanno nei due sensi.</p>
      <div class="esc-qui"></div>
      <div id="percorso"></div>
      <div id="tabella"></div>
      <div id="esito" aria-live="polite"></div>
    </div>`;
  const segni = () => segnoTesto(es, paese, "🏁", {size: 80, dy: -40}) + segnoTesto(es, meta, "🚩", {size: 80, dy: -40});
  const base = () => ({evidenzia: scelte.map(t => ({punti: t.punti})), segni: segni()});
  const vista = vistaCarta(el.querySelector(".esc-qui"), es, {...base(), inquadra: [paese, meta], onTocco: p => {
    if (fase === "tabella") return curvi && curvi.aggiungi(p);
    if (fase !== "percorso") return;
    // il sentiero toccato: il più vicino (entro 120 m)
    let best = null;
    for (const s of es.sentieri){ const v = vicinoA(s.punti, p); if (v.d <= 120 && (!best || v.d < best.d)) best = {s, d: v.d}; }
    if (!best) return (vista.info.innerHTML = `<span>Tocca un sentiero (le righe rosse).</span>`);
    const qui = fine();
    if (!daQui(es, qui.id).includes(best.s)) return (vista.info.innerHTML = `<span>Il ${best.s.numero} non parte da ${qui.nome}.</span>`);
    if (scelte.some(t => t.sentiero.id === best.s.id)) return (vista.info.innerHTML = `<span>Il ${best.s.numero} l'hai già preso.</span>`);
    scelte.push(tratta(es, best.s, qui.id));
    vista.info.innerHTML = "";
    aggiornaPercorso();
  }});

  function aggiornaPercorso(){
    vista.disegna(base());
    const box = el.querySelector("#percorso");
    box.innerHTML = `<p>Percorso: <b>${paese.nome}</b>${scelte.map(t => ` → <span class="numero-sentiero">${t.sentiero.numero}</span> → <b>${t.a.nome}</b>`).join("")}</p>
      <p class="centro"><button class="btn piccolo" id="togli"${scelte.length ? "" : " disabled"}>↩️ Togli l'ultimo sentiero</button>
      ${fine().id === meta.id ? `<button class="btn primario" id="avantiTab">Compila la tabella di marcia →</button>` : ""}</p>`;
    box.querySelector("#togli").onclick = () => { scelte.pop(); aggiornaPercorso(); };
    const av = box.querySelector("#avantiTab");
    if (av) av.onclick = tabella;
  }
  aggiornaPercorso();

  function tabella(){
    fase = "tabella";
    el.querySelector("#percorso").querySelectorAll("button").forEach(b => (b.hidden = true));
    el.querySelector("#passo").innerHTML = `2️⃣ <b>Compila la tabella di marcia.</b> Sulla carta ora c'è il 📏 curvimetro: tocca il sentiero punto per punto (1 cm = 250 m); i punti si trascinano per sistemarli, e trascinando la linea ne aggiungi uno in mezzo. Conta le curve per la salita e la discesa (una ogni ${EQUI} m). Minuti: 15 per km, 15 ogni 100 m di salita, 5 ogni 100 m di discesa.`;
    curvi = curvimetro(vista, es, base);
    const box = el.querySelector("#tabella");
    // la tabella di marcia: una scheda per tratta (sul telefono sta meglio di una tabella larga)
    const NOMI = {m: "Metri", su: "Salita m", giu: "Discesa m", min: "Minuti"};
    box.innerHTML = `<div class="tabella-marcia">
      ${scelte.map((t, i) => `<div class="riga-marcia" data-i="${i}"><div class="tratta-marcia">${i + 1}. ${t.da.nome} → ${t.a.nome} <span class="numero-sentiero">${t.sentiero.numero}</span></div>
        ${["m", "su", "giu", "min"].map(k => `<label class="casella-marcia"><span>${NOMI[k]}</span><input type="number" inputmode="numeric" min="0" step="1" data-k="${k}" aria-label="${NOMI[k]}, tratta ${i + 1}"></label>`).join("")}</div>`).join("")}
      </div>
      <p class="centro"><button class="btn primario grande-btn" id="controlla">✓ Controlla la tabella</button></p>`;
    box.querySelector("#controlla").onclick = controlla;
  }

  function controlla(){
    const righe = [...el.querySelectorAll(".riga-marcia")];
    const vuote = righe.some(tr => [...tr.querySelectorAll("input")].some(i => i.value === ""));
    if (vuote) return (el.querySelector("#esito").innerHTML = `<div class="msg avviso">Riempi tutte le caselle della tabella.</div>`);
    fase = "fatto";
    let errori = 0, totTu = 0, totVero = 0;
    righe.forEach((tr, i) => {
      const t = scelte[i], sg = suGiuCurve(es.ril, t.punti), v = k => Number(tr.querySelector(`[data-k="${k}"]`).value);
      const m = v("m"), su = v("su"), giu = v("giu"), min = v("min");
      const giusti = {m: tol(m, t.lunghezza, 0.12, 50), su: tol(su, sg.su, 0.15, EQUI), giu: tol(giu, sg.giu, 0.15, EQUI), min: Math.abs(min - minuti(m, su, giu)) <= 3};
      const veri = {m: Math.round(t.lunghezza / 10) * 10, su: sg.su, giu: sg.giu, min: Math.round(minuti(t.lunghezza, sg.su, sg.giu))};
      for (const k of ["m", "su", "giu", "min"]){
        const inp = tr.querySelector(`[data-k="${k}"]`), td = inp.parentElement;
        inp.disabled = true;
        td.classList.add(giusti[k] ? "giusta" : "sbagliata");
        if (!giusti[k]){ errori++; td.insertAdjacentHTML("beforeend", `<span class="vero">${veri[k]}</span>`); }
      }
      totTu += min; totVero += tempoTratta(t);
    });
    const arrivoTu = PARTENZA + totTu, arrivoVero = PARTENZA + totVero;
    const fonteOk = !acqua || scelte.some(t => t.a.id === fonte.id || t.da.id === fonte.id);
    const orarioOk = arrivoVero <= entro;
    const note = [];
    note.push(`Con la tua tabella arrivate alle <b>${orario(arrivoTu)}</b>; con i conti giusti alle <b>${orario(arrivoVero)}</b> (dovevate essere lì entro le ${orario(entro)}).`);
    if (!orarioOk) note.push("⏰ Il percorso scelto è troppo lungo per l'orario: cercane uno più veloce, o partite prima.");
    if (!fonteOk) note.push(`💧 Il percorso non passa dalla ${fonte.nome}: senza acqua non si parte!`);
    if (errori) note.push(`Nella tabella ${errori} ${errori === 1 ? "casella è sbagliata" : "caselle sono sbagliate"} (in rosso, con il valore giusto). Metri: va bene il 12% di errore; salita e discesa: una curva o il 15%; minuti: la regola del gioco con i tuoi numeri.`);
    else note.push("La tabella è giusta in ogni casella!");
    const caselle = scelte.length * 4, superato = orarioOk && fonteOk && errori <= Math.max(2, Math.floor(caselle / 4));
    const stelle = !superato ? 0 : errori === 0 ? 3 : errori <= 2 ? 2 : 1;
    el.querySelector("#esito").innerHTML = `<div class="msg ${superato ? "bene" : "avviso"}">${note.join(" ")}</div><p class="centro"><button class="btn primario grande-btn" id="risultato">Vedi il risultato</button></p>`;
    el.querySelector("#risultato").onclick = () => api.fine({stelle, superato, messaggio: note.join(" ")});
  }
}
