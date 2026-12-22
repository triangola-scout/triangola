// Lezione 23.9 · Allenamento «Controlla la bussola» (da soli)
// Prima di fidarsi di una bussola (presa in prestito, caduta, rimasta vicino a una calamita) la si prova su un azimut
// noto: un punto che si vede, di cui si conosce l'azimut magnetico. Tre casi nel panorama:
//   buona          la misura torna (entro un paio di gradi);
//   polarità       la misura viene rovesciata di 180°: il rosso punta a sud (l'ago è stato rimagnetizzato da una
//                  calamita forte: altoparlanti, chiusure magnetiche, la cover del telefono);
//   sbaglia        la misura sbaglia sempre di 10–15°: ago disturbato o rovinato, non fidarsi.
// Più due domande senza panorama: la bolla d'aria e la cover magnetica. 6 domande, se ne superano con 5.

import { casuale } from '../motore/caso.js';
import { eseguiQuiz, domandaScelta } from '../motore/quiz.js';
import { scenaConBussola, bussolaSvg } from '../motore/bussola.js';

const norm = (g) => ((Math.round(g) % 360) + 360) % 360;
const tre = (g) => String(norm(g)).padStart(3, '0');
const PUNTI = [{ icona: '⛪', nome: 'il campanile' }, { icona: '🗼', nome: 'il ripetitore' }, { icona: '🏰', nome: 'il castello' }, { icona: '⛰️', nome: 'la cima' }];
const VERDETTI = [['buona', '✅ È buona: ci si può fidare'], ['polarita', '🔄 Polarità invertita: il rosso punta a sud'], ['sbaglia', '⚠️ Sbaglia di parecchi gradi: non fidarti']];

function prova(r, caso) {
  const p = r.scegli(PUNTI), az = r.intero(360), dev = caso === 'polarita' ? 180 : caso === 'sbaglia' ? (r() < 0.5 ? -1 : 1) * (10 + r.intero(6)) : 0;
  return {
    testo: `Provi una bussola su un azimut noto: ${p.nome} ${p.icona} è a <b>${tre(az)}°</b> (magnetico). Girati verso il ❓, rosso nella casa, leggi l'indice e confronta. Com'è la bussola?`,
    disegna(corpo, rispondi) {
      corpo.innerHTML = `<div class="ago-scena"></div><div class="scelte colonna">${VERDETTI.map(([k, t]) => `<button class="btn scelta" data-v="${k}">${t}</button>`).join('')}</div>`;
      const sc = scenaConBussola(corpo.querySelector('.ago-scena'), r, { oggetti: [{ id: 'p', icona: p.icona, nome: p.nome, gradi: az, distanza: 60 }], gradi: true, inizio: norm(az + 90 + r.intero(180)), ghiera: 5 * r.intero(72), declinazione: dev });
      sc.pano.evidenzia('p', 'domanda');
      if (window.__TRIANGOLA_TEST) window.__TRIANGOLA_TEST.controlla = { az, dev, caso, bussola: sc.bussola };
      corpo.querySelectorAll('[data-v]').forEach((b) => (b.onclick = () => {
        const ok = b.dataset.v === caso;
        corpo.querySelectorAll('button').forEach((x) => { x.disabled = true; if (x.dataset.v === caso) x.classList.add('giusta'); });
        if (!ok) b.classList.add('sbagliata');
        const giusta = norm(az - dev);
        rispondi(ok, caso === 'buona' ? `Con il rosso nella casa l'indice segna ${tre(giusta)}°, come ${p.nome}: la bussola è <b>buona</b>.`
          : caso === 'polarita' ? `Con il rosso nella casa l'indice segna ${tre(giusta)}°: esattamente il <b>contrario</b> (± 180°) di ${tre(az)}°. Il rosso punta a sud: <b>polarità invertita</b>. Succede se la bussola resta vicino a una calamita forte. Non si usa più (o si usa ricordandosi di girare tutto di 180°, ma è facilissimo sbagliare).`
            : `Con il rosso nella casa l'indice segna ${tre(giusta)}°: ${Math.abs(dev)}° di differenza. Troppi per un errore di lettura: l'ago è disturbato o rovinato. <b>Non fidarti</b>: prova lontano da metalli, e se sbaglia ancora cambia bussola.`);
      }));
    },
  };
}

// la bussola con una bolla d'aria nella capsula
function bollaSvg() {
  const s = bussolaSvg({ ago: 20, ghiera: 0, gradi: true });
  return s.replace(/<\/svg>$/, '<circle cx="-18" cy="38" r="11" fill="#fff" fill-opacity=".85" stroke="#9ab6c8" stroke-width="1.5"/><circle cx="-21" cy="35" r="3" fill="#fff"/></svg>');
}

const STATICHE = [
  (r) => domandaScelta(r, { testo: 'Nella capsula della tua bussola c\'è una <b>bolla d\'aria</b> grande (quella bianca a sinistra). Che cosa vuol dire?', figura: bollaSvg(),
    opzioni: [{ t: 'L\'ago può impuntarsi e fermarsi storto: se è grande, la bussola non è affidabile', ok: true }, { t: 'Niente: è una livella per tenerla in piano' }, { t: 'Che la bussola è nuova' }],
    spiega: 'Una bolla piccola, a volte, viene col freddo o in quota e sparisce. Una bolla grande frena l\'ago, che si ferma prima o storto: controlla su un azimut noto, e se non torna cambia bussola.' }),
  (r) => domandaScelta(r, { testo: 'Tieni la bussola nella stessa tasca del telefono, che ha una <b>cover con la chiusura magnetica</b>. Che cosa rischi?', opzioni: [{ t: 'Che l\'ago si rimagnetizzi storto o al contrario (polarità invertita)', ok: true }, { t: 'Niente: il telefono spento non fa niente' }, { t: 'Che si scarichi la batteria della bussola' }],
    spiega: 'Le calamite forti (chiusure magnetiche, altoparlanti, attacchi magnetici) possono <b>rimagnetizzare</b> l\'ago: dopo punta storto o addirittura a sud. Tieni la bussola lontana da calamite, e provala ogni tanto su un azimut noto.' }),
  (r) => domandaScelta(r, { testo: 'Quando conviene <b>provare la bussola</b> su un azimut noto?', opzioni: [{ t: 'Prima di un\'uscita, se è caduta, se è prestata o se è rimasta vicino a calamite', ok: true }, { t: 'Mai: le bussole non si rompono' }, { t: 'Solo quando ci si è già persi' }],
    spiega: 'Basta un punto che si vede e di cui sai l\'azimut (o due punti sulla carta): se la misura torna entro un paio di gradi, la bussola è buona.' }),
];

export function avvia(el, api) {
  const r = casuale();
  const casi = r.mescola(['buona', 'polarita', 'sbaglia', r.scegli(['buona', 'sbaglia', 'polarita'])]);
  const st = r.mescola(STATICHE).slice(0, 2);
  eseguiQuiz(el, api, { domande: [...casi.map((c) => prova(r, c)), ...st.map((f) => f(r))], minimo: 5 });
}
