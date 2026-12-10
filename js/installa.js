// Finestra "Installa Triangola!" all'avvio.
// - Chrome, Edge, Samsung Internet, Firefox per Android: il browser offre l'installazione
//   (evento beforeinstallprompt) → pulsante "Installa".
// - iPhone e iPad: nessun invito automatico → istruzioni "Condividi → Aggiungi alla schermata Home".
// - Già installata, o browser che non la permette: nessuna finestra.
// "Non ora" la nasconde per 14 giorni, "Non chiedere più" per sempre (su questo dispositivo).

const CHIAVE = "triangola.installa";
const GIORNI_PAUSA = 14;

let invito = null;           // evento salvato dal browser
let mostrata = false;

const giaInstallata = () =>
  matchMedia("(display-mode: standalone)").matches || matchMedia("(display-mode: fullscreen)").matches || navigator.standalone === true;

const suIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);   // iPad che si presenta come Mac

function leggi(){ try { return JSON.parse(localStorage.getItem(CHIAVE) || "{}"); } catch(e){ return {}; } }
function scrivi(v){ try { localStorage.setItem(CHIAVE, JSON.stringify(v)); } catch(e){} }

function daNonMostrare(){
  const s = leggi();
  if (s.mai) return true;
  if (s.finoA && Date.now() < s.finoA) return true;
  return false;
}

function chiudi(scelta){
  const m = document.getElementById("installa-modale");
  if (m) m.remove();
  if (scelta === "dopo") scrivi({finoA: Date.now() + GIORNI_PAUSA * 864e5});
  if (scelta === "mai") scrivi({mai: true});
}

function mostra(tipo, forza){
  if (giaInstallata() || (!forza && (mostrata || daNonMostrare()))) return;
  if (document.getElementById("installa-modale")) return;
  mostrata = true;
  const corpo = tipo === "ios"
    ? `<p>Aggiungi Triangola! alla schermata Home: avrai la sua icona e funzionerà anche senza rete.</p>
       <ol class="installa-passi">
         <li>Tocca <b>Condividi</b> <span class="installa-icona" aria-hidden="true">⬆︎</span> nella barra del browser.</li>
         <li>Scorri e scegli <b>Aggiungi alla schermata Home</b>.</li>
         <li>Conferma con <b>Aggiungi</b>.</li>
       </ol>`
    : `<p>Installa Triangola! come app: avrai la sua icona, si aprirà a schermo intero e funzionerà anche senza rete.</p>`;
  const azioni = tipo === "ios"
    ? `<button class="btn primario" data-a="ok">Ho capito</button>`
    : `<button class="btn primario" data-a="installa">📲 Installa</button>`;
  const m = document.createElement("div");
  m.id = "installa-modale";
  m.className = "modale";
  m.setAttribute("role", "dialog");
  m.setAttribute("aria-modal", "true");
  m.setAttribute("aria-labelledby", "installa-titolo");
  m.innerHTML = `<div class="modale-box">
      <h2 id="installa-titolo">🧭 Installa Triangola!</h2>
      ${corpo}
      <div class="row">${azioni}<button class="btn" data-a="dopo">Non ora</button></div>
      <p class="centro"><button class="link" data-a="mai">Non chiedere più</button></p>
    </div>`;
  document.body.appendChild(m);
  m.addEventListener("click", async e => {
    const a = e.target.dataset && e.target.dataset.a;
    if (e.target === m) return chiudi("dopo");          // tocco fuori dalla finestra
    if (!a) return;
    if (a === "installa" && invito){
      invito.prompt();
      const r = await invito.userChoice.catch(() => null);
      if (r && r.outcome === "accepted"){ invito = null; pulsante(false); }
      chiudi(r && r.outcome === "accepted" ? null : "dopo");
    } else if (a === "ok") chiudi("dopo");
    else chiudi(a);
  });
  m.querySelector("[data-a]").focus();
}

export function avviaInstallazione(){
  if (giaInstallata()) return;
  // Browser che offrono l'installazione: salvo l'invito e mostro la nostra finestra
  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    invito = e;
    pulsante(true);
    setTimeout(() => mostra("prompt"), 1200);
  });
  window.addEventListener("appinstalled", () => { chiudi(null); pulsante(false); });
  // iPhone / iPad: nessun evento, mostro le istruzioni
  if (suIOS()){ pulsante(true); setTimeout(() => mostra("ios"), 1500); }
}

// Pulsante fisso "📲 Installa" in alto: visibile solo quando l'installazione è possibile
function pulsante(visibile){
  const b = document.getElementById("installaBtn"); if (!b) return;
  b.hidden = !visibile;
  b.onclick = async () => {
    if (invito){                       // Android / computer: conferma del browser, subito
      invito.prompt();
      const r = await invito.userChoice.catch(() => null);
      if (r && r.outcome === "accepted"){ invito = null; pulsante(false); }
    } else if (suIOS()) mostra("ios", true);   // iPhone: istruzioni, anche dopo "Non chiedere più"
  };
}
