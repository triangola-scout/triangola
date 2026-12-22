// Sezione 17 · Allenamento «La bussola lungo il sentiero» (da soli)
// Sei al bivio con la carta sul terreno, vista dall'alto. All'inizio la bussola non è sulla carta: si vedono bene
// i sentieri e le mete.
//   0. Tocca sulla carta il sentiero che porta alla meta: la bussola si appoggia con il bordo lungo quel sentiero
//      (di fianco, così il sentiero e la meta restano visibili). Se sbagli, tocca un altro sentiero della carta o
//      «Togli la bussola». Il bordo continua sull'erba come una riga tratteggiata arancione: con la carta orientata
//      cade proprio sul sentiero vero, anche quando i sentieri sul telefono sono piccoli.
//   1. Gira la ghiera finché le linee della bussola sono parallele alle righe blu del reticolo (N verso il nord della
//      carta): all'indice c'è l'angolo del sentiero sulla rete.
//      Poi correggi la ghiera per l'angolo rete–magnetico G = X + D (motore/nord.js; dalla carta alla bussola: est si
//      toglie, ovest si aggiunge): con 6° est, da 120° a 114°. Niente stime a occhio: tasti da 1° e lente sull'indice.
//      Cinque domande, dal più facile: G = 0; G scritto (due volte); lo schemino del margine (due volte).
//   2. Gira tutta la carta finché l'ago rosso entra nella casa.
//   3. La freccia di direzione indica il sentiero vero: toccalo, fuori dalla carta.
// Angoli sullo schermo, in senso orario da «in alto»:
//   nord vero = nord; sentiero vero i = nord + az_i; carta girata di R (lato alto = righe del reticolo); il nord vero
//   è a X dalle righe (convergenza); bussola B = R + az + X; N della ghiera = B − g; ago = nord + D.
//   Carta orientata: R + X = nord. Ghiera giusta: g = az + X − (X + D) = az − D.
// Le lenti: quella rotonda, sotto la scena accanto ai tasti, ingrandisce tre volte la bussola (girata dritta) con i
// meridiani della carta sotto; quella lunga è sull'indice, per leggere il grado esatto della ghiera.
// (Fino alla 0.13.10 la declinazione si correggeva a occhio, con l'ago fuori dalla casa e una tacca blu nella 3ª
// domanda: ora si corregge sulla ghiera, e l'ago va sempre nella casa.)

import {casuale} from "../motore/caso.js";
import {norm} from "../motore/direzioni.js";
import {bussolaSvg, scarto, lenteSvg, dritta, VERDE_DRITTA, lenteConScritta, rigaLuce, segnaDritta, collegaLuce} from "../motore/bussola.js";
import {eseguiQuiz} from "../motore/quiz.js";
import {creaBivio, puntiSentiero} from "../motore/sentieri.js";
import {notaNord, legendaNord, nomeAngolo, VIOLA, nomeCorr, perBase, notaFreccia} from "../motore/nord.js";

const f = v => Math.round(v * 10) / 10;
const MODI = [0, 1, 1, 2, 2];
const K = 95 / 180;   // scala della carta nella scena

function cartaSvg(b){
  const h = 95;
  let s = `<rect x="${-h}" y="${-h}" width="${2 * h}" height="${2 * h}" fill="#f6f1e3" stroke="#26241f" stroke-width="1.5"/>`;
  for (let k = -h + 25; k < h; k += 25) s += `<line x1="${k}" y1="${-h}" x2="${k}" y2="${h}" stroke="#26241f" stroke-opacity=".1"/><line x1="${-h}" y1="${k}" x2="${h}" y2="${k}" stroke="#26241f" stroke-opacity=".1"/>`;
  s += `<clipPath id="taglio-lungo"><rect x="${-h}" y="${-h}" width="${2 * h}" height="${2 * h}"/></clipPath><g clip-path="url(#taglio-lungo)">`;
  // le righe blu del reticolo, parallele ai lati della carta
  // (nelle basi, sezione 15, sono le linee del nord magnetico, come sulle carte da orienteering: seguono la freccia
  // del nord, girata di X, e non i lati del foglio; l'ago punta lungo di loro, quindi non c'è niente da correggere)
  if (b.base){
    s += `<g transform="rotate(${b.X})">`;
    for (let k = -2 * h + 19; k < 2 * h; k += 38) s += `<line x1="${k}" y1="${-2 * h}" x2="${k}" y2="${2 * h}" stroke="#1f78c8" stroke-width="1.2" stroke-opacity=".6"/>`;
    s += `</g>`;
  } else for (let k = -h + 19; k < h; k += 38) s += `<line x1="${k}" y1="${-h}" x2="${k}" y2="${h}" stroke="#1f78c8" stroke-width="1.2" stroke-opacity=".6"/>`;
  for (const t of b.sentieri){
    const pts = puntiSentiero(b, t, 175).map(p => ({x: p.x * K, y: -p.y * K}));
    s += `<polyline points="${pts.map(p => `${f(p.x)},${f(p.y)}`).join(" ")}" fill="none" stroke="#8a5a2b" stroke-width="2.6" stroke-dasharray="7 4"/>`;
  }
  s += `</g><circle r="3.5" fill="#26241f"/>`;
  // freccia del nord vero ★ (+ nord magnetico, viola) in un angolo
  s += `<g transform="translate(${h - 18} ${-h + 22}) rotate(${b.X})"><line y1="11" y2="-8" stroke="#c62828" stroke-width="2.5"/><polygon points="0,-15 5,-6 -5,-6" fill="#c62828"/></g>`;
  if (b.D) s += `<g transform="translate(${h - 18} ${-h + 22}) rotate(${b.X + b.D})"><line y1="11" y2="-12" stroke="${VIOLA}" stroke-width="1.6" stroke-dasharray="3 2"/></g>`;
  return s;
}

// le mete sulla carta: disegnate sopra la bussola, così si vedono sempre
function meteSvg(b){
  let s = "";
  for (const t of b.sentieri){
    const fine = puntiSentiero(b, t, 175).map(p => ({x: p.x * K, y: -p.y * K})).at(-1);
    s += `<circle cx="${f(fine.x * .88)}" cy="${f(fine.y * .88)}" r="9" fill="#fffc" stroke="#8a5a2b" stroke-width="1"/><text x="${f(fine.x * .88)}" y="${f(fine.y * .88 + 5)}" font-size="13" text-anchor="middle">${t.meta.icona}</text>`;
  }
  return s;
}

// la bussola è spostata di fianco al sentiero: il bordo sinistro (36) sta sul sentiero, più un filo
const LATO = 38;

function scena(st, finale = null){
  const {b, R, nord, g, tacca} = st, s0 = b.sentieri[b.meta], su = b.sentieri.find(t => t.id === st.su);
  const B = su ? R + su.az + b.X : 0;
  // dritta: la N della ghiera (B − g) verso l'alto della carta, che è girata di R; esattamente
  const ok = !!su && !finale && dritta(B - g, R + (b.base ? b.X : 0)); // nelle basi: lungo le linee magnetiche
  let s = `<svg viewBox="-200 -200 400 400" class="orienta-svg" role="img" aria-label="Il bivio visto dall'alto, con la carta e la bussola">`;
  s += `<rect x="-200" y="-200" width="400" height="400" fill="#8fb36a"/>`;
  for (const t of b.sentieri){
    const a = (nord + t.az) * Math.PI / 180, giusto = finale && t.id === s0.id, scelto = finale && t.id === finale.scelto;
    s += `<line x1="0" y1="0" x2="${f(Math.sin(a) * 290)}" y2="${f(-Math.cos(a) * 290)}" stroke="${giusto ? "#2e7d32" : scelto ? "#c62828" : "#d2b48c"}" stroke-width="${giusto || scelto ? 18 : 16}" stroke-linecap="round" data-s="${t.id}"/>`;
  }
  s += `<g transform="rotate(${f(R)})">${cartaSvg(b)}</g>`;
  const k = .5;
  if (!su){
    s += `<g transform="rotate(${f(R)})">${meteSvg(b)}</g></svg>`;
    return {svg: s, dritta: false, lente: `<p class="lente-vuota">Tocca sulla carta il sentiero della meta: ci appoggi la bussola.</p>`};
  }
  // il bordo della bussola che continua sull'erba
  s += `<g transform="rotate(${f(B)})"><line x1="0" y1="-100" x2="0" y2="-290" stroke="#c9581f" stroke-width="2.5" stroke-dasharray="9 6" opacity=".9"/></g>`;
  s += `<g transform="rotate(${f(B)}) translate(${LATO} -50)"><svg x="${-72 * k}" y="${-114 * k}" width="${144 * k}" height="${222 * k}" viewBox="-72 -114 144 222" overflow="visible">`;
  let bus = bussolaSvg({ago: norm(nord + b.D - B), ghiera: g, gradi: true, colori: {meridiane: ok ? VERDE_DRITTA : "#1f78c8"}, trasparente: true}).replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");
  // la tacca della declinazione: sotto l'ago (che è l'ultima cosa disegnata), D gradi dalla casa
  if (b.D && tacca){
    const segno = `<g transform="rotate(${f(b.D - g)} 0 25)" pointer-events="none"><line x1="0" y1="-12" x2="0" y2="19" stroke="#1f6fb3" stroke-width="2.2" stroke-dasharray="4 2.5"/><polygon points="0,-14 4,-7 -4,-7" fill="#1f6fb3"/></g>`;
    const i = bus.lastIndexOf("<g transform=\"rotate(");
    bus = i >= 0 ? bus.slice(0, i) + segno + bus.slice(i) : bus + segno;
  }
  s += bus + `</svg></g>`;
  s += `<g transform="rotate(${f(R)})">${meteSvg(b)}</g>`;
  if (finale) s += `<g transform="rotate(${f(nord)})"><line x1="0" y1="190" x2="0" y2="-172" stroke="#c62828" stroke-width="2.5" stroke-dasharray="8 6" opacity=".75"/><polygon points="0,-192 9,-172 -9,-172" fill="#c62828"/></g>`;
  s += `</svg>`;
  // la lente: la stessa scena, ingrandita tre volte intorno al centro della capsula e girata con la bussola dritta,
  // così si confrontano bene le linee della bussola con i meridiani e l'ago con la casa e la tacca
  const rad = B * Math.PI / 180, cx = LATO * Math.cos(rad) + 37.5 * Math.sin(rad), cy = LATO * Math.sin(rad) - 37.5 * Math.cos(rad);
  const dentro = s.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");
  const lente = `<svg viewBox="-34 -34 68 68" aria-hidden="true"><g transform="rotate(${f(-B)}) translate(${f(-cx)} ${f(-cy)})">${dentro}</g></svg>`;
  return {svg: s, lente: `${lente}<span>🔍 ×3</span>`, dritta: ok};
}

// Nelle basi (sezione 15) la carta ha i meridiani magnetici (blu), come nell'orienteering e come i meridiani blu di
// «Orienta la carta con la bussola» (6.a2). Non si spiega ancora che c'è un altro nord: la legenda li chiama
// «meridiani magnetici» e la nota rimanda alla sezione 16. si mette la ghiera parallela a loro e non c'è niente da correggere, anche
// quando non vanno verso il lato alto del foglio (girate di X: qui X non si toglie, si seguono le linee).
const LEGENDA_BASE = `<p class="legenda-nord"><span><i style="background:#1f78c8"></i>righe blu: meridiani magnetici</span><span><i style="background:#c62828"></i>freccia rossa: il nord</span></p>`;
function notaMagnetica(X){
  return `<p class="nota-nord">🧭 Le righe blu sono i <b>meridiani</b> di questa carta: linee della bussola parallele a loro, e <b>niente da correggere</b>.${X ? " Su questa carta <b>non</b> vanno verso il lato alto del foglio: segui le righe blu, non i bordi!" : ""} <span class="hint">(Perché nella legenda si chiamano «magnetici» lo scopri nella sezione 16.)</span></p>`;
}
function testoBase(s0, X, i){
  const vai = `Vai verso <b>${s0.meta.icona} ${s0.meta.nome}</b>`;
  if (i === 0) return `${vai}. <b>0.</b> Tocca sulla carta il sentiero che ci porta: la bussola si appoggia con il bordo lungo quel sentiero (se sbagli, tocca un altro sentiero o «Togli la bussola»). <b>1.</b> Ghiera: linee della bussola parallele alle <b>righe blu</b>, i meridiani della carta, con la N dalla parte della freccia rossa. <b>2.</b> Gira la carta finché il rosso entra nella casa. <b>3.</b> Tocca, fuori dalla carta, il sentiero vero: è dove va la freccia di direzione, e il bordo della bussola continua sull'erba (tratteggio arancione).`;
  return `${vai}: appoggia la bussola sul sentiero della carta, linee della bussola parallele alle righe blu, orienta la carta e tocca il sentiero vero.${X ? " Attento: qui le righe blu non vanno verso il lato alto del foglio." : ""}`;
}

function domanda(r, modo, i, base = false){
  const b = creaBivio(r, {modo, base}), s0 = b.sentieri[b.meta], G = base ? 0 : b.X + b.D; // nelle basi niente da correggere
  // la tacca della declinazione solo nella prima domanda con la declinazione
  const st = {b, R: 5 * r.intero(72), nord: 5 * r.intero(72), g: 5 * r.intero(72), tacca: false, su: null};
  const primaD = modo && (base ? i === 2 : MODI.indexOf(modo) === i); // la prima domanda con l'angolo scritto, e la prima con lo schemino: con il promemoria
  const tre = v => String(norm(Math.round(v))).padStart(3, "0"), nomeD = nomeCorr(base, G);
  const reteSu = su => su.az + b.X; // l'angolo del sentiero sulla rete
  if (scarto(st.g, s0.az) < 25) st.g = norm(st.g + 100);
  if (scarto(st.R + b.X, st.nord) < 25) st.R = norm(st.R + 130);
  const dNota = modo && primaD && !base ? ` Dopo il passo 1, <b>correggi la ghiera</b> per l'angolo rete–magnetico: dalla carta alla bussola, est si <b>toglie</b>, ovest si <b>aggiunge</b>. Poi il rosso nella casa, come sempre.` : "";
  return {
    testo: base ? testoBase(s0, b.X, i) : perBase(base, `${i === 0 ? `Vai verso <b>${s0.meta.icona} ${s0.meta.nome}</b>. <b>0.</b> Tocca sulla carta il sentiero che ci porta: la bussola si appoggia con il bordo lungo quel sentiero (se sbagli, tocca un altro sentiero o «Togli la bussola»). <b>1.</b> Ghiera: linee della bussola parallele alle righe blu del reticolo, N verso il nord della carta. <b>2.</b> Gira la carta finché il rosso entra nella casa. <b>3.</b> Tocca, fuori dalla carta, il sentiero vero: è dove va la freccia di direzione, e il bordo della bussola continua sull'erba (tratteggio arancione).` : `Vai verso <b>${s0.meta.icona} ${s0.meta.nome}</b>: appoggia la bussola sul sentiero della carta, orienta la carta e tocca il sentiero vero.`}${dNota}`),
    disegna(corpo, rispondi){
      corpo.innerHTML = `${base ? notaMagnetica(b.X) : notaNord(modo, b.X, b.D)}<div class="orienta-box"></div>${base ? LEGENDA_BASE : legendaNord({vero: true, magnetico: !!modo})}
        <div class="lungo-sotto">${lenteConScritta()}
        <div class="orienta-comandi">
          <div><span>Ghiera</span>${[-10, -1, 1, 10].map(p => `<button class="btn piccolo" data-ghiera="${p}">${p < 0 ? `⟲ ${-p}°` : `${p}° ⟳`}</button>`).join("")}</div>
          <div><span>Carta</span>${[-45, -10, -1, 1, 10, 45].map(p => `<button class="btn piccolo" data-carta="${p}">${p < 0 ? `⟲ ${-p}°` : `${p}° ⟳`}</button>`).join("")}</div>
          <div><button class="btn piccolo" id="togli" hidden>↩︎ Togli la bussola</button></div>
        </div>
        </div>
        <div class="lente-box" aria-hidden="true"></div>
        <p class="hint centro avviso-lungo" aria-live="polite"></p>
        ${rigaLuce()}
        <p class="hint centro">La 🔍 lente rotonda ingrandisce la bussola; quella lunga è sull'indice, per il grado esatto della ghiera. Quando la carta è orientata, tocca il sentiero vero (sull'erba, fuori dalla carta).</p>`;
      const box = corpo.querySelector(".orienta-box");
      const lenteBox = corpo.querySelector(".lente-lungo");
      const mostra = sc => { box.innerHTML = sc.svg; lenteBox.innerHTML = sc.lente; segnaDritta(corpo, sc.dritta); };
      const togli = corpo.querySelector("#togli"), avviso = corpo.querySelector(".avviso-lungo");
      const lenteIndice = corpo.querySelector(".lente-box");
      const disegna = () => { mostra(scena(st)); lenteIndice.innerHTML = lenteSvg(norm(st.g)); togli.hidden = st.su == null; };
      collegaLuce(corpo, () => disegna());
      togli.onclick = () => { st.su = null; avviso.textContent = ""; disegna(); };
      corpo.querySelectorAll("[data-ghiera]").forEach(el => el.onclick = () => { st.g = norm(st.g + Number(el.dataset.ghiera)); disegna(); });
      corpo.querySelectorAll("[data-carta]").forEach(el => el.onclick = () => { st.R = norm(st.R + Number(el.dataset.carta)); disegna(); });
      disegna();
      // per i test automatici
      if (window.__TRIANGOLA_TEST) window.__TRIANGOLA_TEST.lungo = {st, meta: s0.id, disegna};
      box.onclick = e => {
        const svg = box.querySelector("svg"), pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
        const p = pt.matrixTransform(svg.getScreenCTM().inverse());
        const ang = norm(Math.atan2(p.x, -p.y) * 180 / Math.PI);
        // sulla carta? (la carta è girata di R): si appoggia la bussola sul sentiero della carta più vicino
        const rr = -st.R * Math.PI / 180, mx = p.x * Math.cos(rr) - p.y * Math.sin(rr), my = p.x * Math.sin(rr) + p.y * Math.cos(rr);
        if (Math.abs(mx) <= 95 && Math.abs(my) <= 95){
          if (Math.hypot(p.x, p.y) < 6) return;
          let su = null, meglio = 40;
          for (const t of b.sentieri){ const d = scarto(ang, st.R + t.az + b.X); if (d < meglio){ meglio = d; su = t; } }
          if (su){ st.su = su.id; avviso.textContent = ""; disegna(); }
          return;
        }
        if (Math.hypot(p.x, p.y) < 100) return;
        if (st.su == null){ avviso.textContent = "Prima appoggia la bussola: tocca sulla carta il sentiero che porta alla meta."; return; }
        let scelto = null, migliore = 25;
        for (const t of b.sentieri){ const d = scarto(ang, st.nord + t.az); if (d < migliore){ migliore = d; scelto = t; } }
        if (!scelto) return;
        box.onclick = null;
        const su = b.sentieri.find(t => t.id === st.su);
        // e1: la ghiera (l'azimut del sentiero sulla carta, corretto per la declinazione); e2: la carta orientata
        const giusta = norm(su.az - b.D), e1 = scarto(st.g, giusta), e2 = scarto(st.R + b.X, st.nord);
        mostra(scena(st, {scelto: scelto.id}));
        let spiega;
        if (su.id !== s0.id) spiega = `La bussola era appoggiata sul sentiero della carta che va ${su.meta.nome.replace(/^il /, "al ").replace(/^la /, "alla ").replace(/^l'/, "all'")} ${su.meta.icona}, non su quello verso ${s0.meta.icona} ${s0.meta.nome}. Il sentiero giusto è il verde.`;
        else if (scelto.id !== s0.id) spiega = "Non è quello: il sentiero giusto è il verde. La freccia di direzione della bussola, con la carta orientata, punta proprio lì.";
        else if (e1 > 3 && G && scarto(st.g, reteSu(su)) <= 3) spiega = `Sentiero ${scelto.id === s0.id ? "giusto" : "sbagliato"}, ma all'indice c'era l'angolo sulla rete, ${tre(reteSu(su))}°: l'angolo rete–magnetico non era corretto. Dalla carta alla bussola, con ${nomeD}, si ${G > 0 ? "toglie" : "aggiunge"}: ${tre(reteSu(su))}° ${G > 0 ? "−" : "+"} ${Math.abs(G)}° = <b>${tre(giusta)}°</b>. Su un bivio con sentieri vicini avresti potuto sbagliare.`;
        else if (e1 > 3 && G && scarto(st.g, reteSu(su) + G) <= 3) spiega = `Hai corretto al contrario: dalla carta alla bussola, est si toglie e ovest si aggiunge. Era ${tre(reteSu(su))}° ${G > 0 ? "−" : "+"} ${Math.abs(G)}° = <b>${tre(giusta)}°</b>.`;
        else if (e1 > 3) spiega = `Sentiero giusto, ma la ghiera non era a posto: all'indice c'era ${tre(st.g)}°, doveva esserci ${tre(giusta)}°${G ? ` (l'angolo sulla rete ${tre(reteSu(su))}° corretto di ${nomeD})` : ` (con le linee parallele alle righe blu)`}.`;
        else if (e2 > 5) spiega = `Sentiero giusto, ma la carta era girata di ${Math.round(e2)}° rispetto al nord${base ? "" : " vero"} (la freccia rossa tratteggiata).`;
        else spiega = `Carta orientata e sentiero giusto! Nota: la ghiera ora segna <b>${tre(st.g)}°</b>, cioè l'azimut del sentiero${G ? ` sulla bussola (sulla rete ${tre(reteSu(su))}°, corretto di ${nomeD})` : ""}: è lo stesso conto del primo metodo.`;
        togli.hidden = true;
        avviso.textContent = "";
        rispondi(su.id === s0.id && scelto.id === s0.id && e1 <= 3 && e2 <= 5, base ? spiega.replace("alle righe blu)", "alle righe blu, i meridiani della carta)") : spiega);
      };
    },
  };
}

// base: true = la sezione 15 (le basi): linee del nord magnetico sulla carta, niente da correggere; due domande con
// le linee verso il lato alto del foglio, tre con le linee (e la freccia del nord) girate di X
export function avvia(el, api, {base = false} = {}){
  const r = casuale();
  eseguiQuiz(el, api, {domande: (base ? [0, 0, 1, 1, 1] : MODI).map((m, i) => domanda(r, m, i, base)), minimo: 3});
}
