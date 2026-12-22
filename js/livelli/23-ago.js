// Lezione 23.9 · Allenamento «L'ago impazzito» (da soli)
// Interferenze magnetiche: una macchina, un traliccio, una recinzione di ferro vicini; o il telefono e il coltellino
// in mano, vicino alla bussola. L'ago devia e l'azimut non torna con la carta. Sai già quanto deve venire (l'azimut
// del punto sulla carta, già corretto): se la bussola dice altro, qualcosa disturba. Le cose grandi si evitano
// allontanandosi (la deviazione cala in fretta con la distanza); quelle che hai in mano si mettono via (allontanarsi
// non serve: vengono con te). 5 domande (una senza disturbi), se ne superano con 4.

import { casuale } from '../motore/caso.js';
import { eseguiQuiz } from '../motore/quiz.js';
import { scenaConBussola, scarto } from '../motore/bussola.js';

const norm = (g) => ((Math.round(g) % 360) + 360) % 360;
const tre = (g) => String(norm(g)).padStart(3, '0');
const di = (n) => n.replace(/^il /, 'del ').replace(/^la /, 'della ').replace(/^l'/, "dell'");
const PUNTI = [{ icona: '⛪', nome: 'il campanile' }, { icona: '🗼', nome: 'il ripetitore' }, { icona: '🏰', nome: 'il castello' }, { icona: '⛰️', nome: 'la cima' }];
// fonti: ambiente = una cosa ferma sul terreno (ci si allontana); in mano = una cosa che hai con te (si mette via)
const FONTI = {
  auto: { icona: '🚗', nome: "un'automobile", ambiente: true, d0: 3, A: 22, metti: 'accanto alla macchina parcheggiata' },
  traliccio: { icona: '⚡', nome: 'un traliccio della linea elettrica', ambiente: true, d0: 6, A: 18, metti: 'sotto un traliccio della linea elettrica' },
  recinzione: { icona: '🚧', nome: 'una recinzione di ferro', ambiente: true, d0: 2, A: 16, metti: 'appoggiato a una recinzione di ferro' },
  telefono: { icona: '📱', nome: 'il telefono', ambiente: false, A: 28, metti: 'con il telefono in mano, sotto la bussola', via: '📱 Metti via il telefono' },
  coltello: { icona: '🔪', nome: 'il coltellino', ambiente: false, A: 16, metti: 'con il coltellino aperto nella stessa mano della bussola', via: '🔪 Metti via il coltellino' },
};

function domanda(r, tipo) {
  const p = r.scegli(PUNTI), az = r.intero(360), F = tipo ? FONTI[tipo] : null, s = r() < 0.5 ? -1 : 1;
  const st = { d: F && F.ambiente ? F.d0 : 0, inMano: F && !F.ambiente };
  // la deviazione dell'ago (gradi): cala con il quadrato della distanza; sotto 1° non si vede
  const dev = () => {
    if (!F) return 0;
    if (!F.ambiente) return st.inMano ? s * F.A : 0;
    const x = F.A * (F.d0 / st.d) ** 2;
    return x < 1 ? 0 : s * Math.round(x);
  };
  const aFonte = norm(az + 90 + r.intero(180));
  return {
    testo: `Sei ${F ? F.metti : 'in un prato, senza niente di metallo intorno'}. Sulla carta (già corretto per l'angolo rete–magnetico) ${p.nome} ${p.icona} è a <b>${tre(az)}°</b>. Prendi il suo azimut con la bussola: girati verso il ❓, rosso nella casa, leggi l'indice. <b>Se non torna con la carta</b>, qualcosa disturba l'ago: rimedia e rifai la misura.`,
    disegna(corpo, rispondi) {
      corpo.innerHTML = `<p class="centro ago-stato" aria-live="polite"></p><div class="ago-scena"></div>
        <p class="centro"><button class="btn" id="via">🚶 Allontanati di 10 m</button> ${F && !F.ambiente ? `<button class="btn" id="mano">${F.via}</button>` : ''}</p>
        <p class="centro"><button class="btn primario" id="fatto">✅ Ho l'azimut ${di(p.nome)}</button></p>`;
      let sc = null, dir = norm(az + 120 + r.intero(120)), g = 5 * r.intero(72), mosse = 0;
      const scena = () => {
        if (sc) { dir = sc.pano.direzione(); g = sc.bussola.ghiera(); sc.pano.distruggi(); }
        const oggetti = [{ id: 'p', icona: p.icona, nome: p.nome, gradi: az, distanza: 60 }];
        if (F && F.ambiente) oggetti.push({ id: 'f', icona: F.icona, nome: F.nome, gradi: aFonte, distanza: 18 + st.d * 1.2 });
        sc = scenaConBussola(corpo.querySelector('.ago-scena'), r, { oggetti, gradi: true, inizio: dir, ghiera: g, declinazione: dev() });
        sc.pano.evidenzia('p', 'domanda');
        corpo.querySelector('.ago-stato').innerHTML = `In mano: 🧭${st.inMano ? ` ${F.icona}` : ''}${F && F.ambiente ? ` · ${F.icona} a <b>${st.d} m</b>` : ''}${mosse ? ` · ti sei spostato ${mosse} volt${mosse === 1 ? 'a' : 'e'}` : ''}`;
        if (window.__TRIANGOLA_TEST) window.__TRIANGOLA_TEST.ago = { az, dev: dev(), bussola: sc.bussola, pano: sc.pano };
      };
      corpo.querySelector('#via').onclick = () => { if (F && F.ambiente) st.d += 10; mosse++; scena(); };
      const mano = corpo.querySelector('#mano');
      if (mano) mano.onclick = () => { st.inMano = false; mano.disabled = true; scena(); };
      corpo.querySelector('#fatto').onclick = () => {
        const letta = sc.bussola.ghiera(), casa = sc.bussola.rossoInCasa(6), d = dev(), ok = casa && scarto(letta, az) <= 3;
        corpo.querySelectorAll('button').forEach((b) => (b.disabled = true));
        sc.pano.evidenzia('p', ok ? 'giusto' : 'sbagliato');
        let spiega;
        if (!casa) spiega = `Il rosso non era nella casa: prima girati verso il ❓ e porta il rosso nella casa girando la ghiera, poi leggi.`;
        else if (ok && !F) spiega = `Giusto: ${tre(letta)}°, come sulla carta. Qui niente disturbava l'ago: quando la misura torna, ci si può fidare.`;
        else if (ok) spiega = `Giusto: ${tre(letta)}°, come sulla carta. ${F.ambiente ? `Allontanandoti da ${F.nome} l'ago è tornato a posto: la deviazione cala in fretta con la distanza.` : `Messo via ${F.nome}, l'ago è tornato a posto.`}`;
        else if (d) spiega = `Avevi letto ${tre(letta)}°, ma sulla carta è ${tre(az)}°: l'ago era deviato di <b>${Math.abs(d)}°</b> da ${F.nome}. ${F.ambiente ? `Bisognava allontanarsi (con ${F.icona} a ${F.d0} m l'ago sbagliava di ${F.A}°; a 20–30 m quasi niente).` : 'Allontanarsi non serve: lo porti con te. Bisognava metterlo via, lontano dalla bussola.'}`;
        else spiega = `All'indice c'era ${tre(letta)}°, ma sulla carta è ${tre(az)}°${F ? ', e ormai l\'ago non era più disturbato' : ' e niente disturbava l\'ago'}: rifai la misura con calma, il ❓ proprio sulla linea rossa del panorama.`;
        rispondi(ok, spiega);
      };
      scena();
    },
  };
}

export function avvia(el, api) {
  const r = casuale();
  const amb = r.mescola(['auto', 'traliccio', 'recinzione']), man = r.mescola(['telefono', 'coltello']);
  eseguiQuiz(el, api, { domande: r.mescola([amb[0], amb[1], man[0], null, r.scegli([amb[2], man[1]])]).map((t) => domanda(r, t)), minimo: 4 });
}
