// Sezione 12 · Allenamento «Accendi e spegni le righe» (da soli)
// Una carta con tre famiglie di righe da accendere e spegnere (motore/strati.js): il reticolo (blu), i meridiani e i
// paralleli (rosso), le linee del nord magnetico (viola). Si vede dove nascono convergenza e declinazione.
// 8 domande, se ne superano con 6:
//   1–3  accendi SOLO le righe giuste: quelle su cui misuri con il goniometro, quelle che vanno al Polo, quelle
//        a cui resta parallelo l'ago (in ordine sparso);
//   4–5  accendi le DUE famiglie il cui angolo è la convergenza / la declinazione / l'angolo rete–magnetico (2 su 3);
//   6    il fuso visto da lontano: tocca dove la convergenza è zero (sul meridiano centrale);
//   7    il fuso con tre fogli: in quale la convergenza è più grande?
//   8    il fuso: in un foglio a est (o a ovest), il nord vero è a est o a ovest del nord della rete?

import { casuale } from '../motore/caso.js';
import { eseguiQuiz, domandaScelta } from '../motore/quiz.js';
import { creaTerritorio } from '../motore/carta.js';
import { convergenza, declinazione } from '../motore/nord.js';
import { cartaStrati, stratiSvg, convergenzaFuso } from '../motore/strati.js';

const NOME = { rete: 'il reticolo', vero: 'i meridiani', magnetico: 'le linee magnetiche' };
const uguali = (a, b) => ['rete', 'vero', 'magnetico'].every((k) => !!a[k] === !!b[k]);
const elenco = (st) => ['rete', 'vero', 'magnetico'].filter((k) => st[k]).map((k) => NOME[k]).join(' e ') || 'niente';

// una domanda «accendi»: giusto = {rete, vero, magnetico}
function accendi(r, testo, giusto, spiega) {
  const terr = creaTerritorio(r), C = convergenza(r), D = declinazione(r, { vera: true });
  // si parte da una combinazione sbagliata a caso
  let inizio;
  do inizio = { rete: r() < 0.5, vero: r() < 0.5, magnetico: r() < 0.5 }; while (uguali(inizio, giusto));
  return {
    testo,
    disegna(corpo, rispondi) {
      corpo.innerHTML = `<div class="accendi"></div><p class="centro"><button class="btn primario" id="controlla">Controlla</button></p>`;
      const carta = cartaStrati(corpo.querySelector('.accendi'), { vista: 'foglio', strati: inizio, C, D, terr });
      corpo.querySelector('#controlla').onclick = () => {
        const st = carta.strati(), ok = uguali(st, giusto);
        carta.blocca(); corpo.querySelector('#controlla').remove();
        carta.imposta({ rete: true, vero: true, magnetico: true });
        rispondi(ok, `${ok ? '' : `Avevi acceso ${elenco(st)}; andavano accesi ${elenco(giusto)}. `}${spiega} Ora sono accese tutte e tre: blu il reticolo, rosso i meridiani, viola le linee magnetiche.`);
      };
    },
  };
}

const SOLO = [
  (r) => accendi(r, 'Accendi <b>solo</b> le righe su cui misuri gli angoli con il goniometro (o con la bussola appoggiata sulla carta).', { rete: true },
    'Sulla carta si misura sul <b>reticolo</b>, le righe stampate, tutte parallele: è il nord della rete.'),
  (r) => accendi(r, 'Accendi <b>solo</b> le righe che vanno verso il Polo Nord.', { vero: true },
    'Vanno al Polo i <b>meridiani</b>: indicano il nord vero. Sulle carte topografiche spesso non sono stampati, ma i bordi del foglio li seguono.'),
  (r) => accendi(r, 'Accendi <b>solo</b> le righe a cui resta parallelo l\'ago della bussola.', { magnetico: true },
    'L\'ago segue il nord <b>magnetico</b>. Sulle carte da orienteering sono stampate proprio queste righe: per questo lì non si fanno conti.'),
];
const COPPIE = [
  (r) => accendi(r, 'Accendi le <b>due</b> famiglie di righe il cui angolo è la <b>convergenza</b>.', { rete: true, vero: true },
    'La convergenza è l\'angolo tra il <b>reticolo</b> e i <b>meridiani</b>: le righe del reticolo sono parallele, i meridiani si stringono verso il Polo.'),
  (r) => accendi(r, 'Accendi le <b>due</b> famiglie di righe il cui angolo è la <b>declinazione</b>.', { vero: true, magnetico: true },
    'La declinazione è l\'angolo tra i <b>meridiani</b> (nord vero) e le <b>linee magnetiche</b> (nord magnetico).'),
  (r) => accendi(r, 'Accendi le <b>due</b> famiglie di righe il cui angolo è l\'<b>angolo rete–magnetico</b>, quello che serve davvero con carta e bussola.', { rete: true, magnetico: true },
    'L\'angolo rete–magnetico è tra il <b>reticolo</b> (dove misuri) e le <b>linee magnetiche</b> (dove punta l\'ago): mette insieme convergenza e declinazione.'),
];

// il fuso: tocca dove la convergenza è zero
function zero(r) {
  return {
    testo: 'Ecco un <b>fuso</b> intero, visto da lontano: il Polo è in alto, fuori dal disegno. Accendi e spegni le righe per confrontarle, poi <b>tocca un punto dove la convergenza è zero</b> (le righe blu e rosse sono parallele).',
    disegna(corpo, rispondi) {
      corpo.innerHTML = '<div class="accendi"></div>';
      let fatto = false;
      const carta = cartaStrati(corpo.querySelector('.accendi'), {
        vista: 'fuso', strati: { rete: r() < 0.5, vero: true, magnetico: false },
        onTocca: (p) => {
          if (fatto || p.y > 220) return;
          fatto = true; carta.blocca();
          const c = convergenzaFuso(p.x, p.y), ok = Math.abs(c) < 1.6;
          carta.imposta({ rete: true, vero: true, magnetico: false });
          carta.disegna({ segno: { x: p.x, y: p.y, colore: ok ? '#2e7d32' : '#c62828' } });
          rispondi(ok, `${ok ? 'Sì: lì blu e rosso sono parallele. ' : 'Lì le righe blu e rosse non sono parallele. '}La convergenza è zero sul <b>meridiano centrale</b> del fuso (la riga rossa più spessa, in mezzo): lì il reticolo è parallelo ai meridiani. Più ti allontani verso est o verso ovest, più i meridiani si piegano verso il Polo.`);
        },
      });
    },
  };
}

// il fuso con tre fogli
function treFogli(r) {
  const lettere = r.mescola(['A', 'B', 'C']);
  const xs = r.mescola([160 + (r() < 0.5 ? -1 : 1) * (10 + r.intero(15)), 160 + (r() < 0.5 ? -1 : 1) * (55 + r.intero(15)), 160 + (r() < 0.5 ? -1 : 1) * (115 + r.intero(15))]);
  const fogli = xs.map((x, i) => ({ x, y: 50 + r.intero(130), lettera: lettere[i] }));
  const piu = fogli.reduce((a, b) => (Math.abs(convergenzaFuso(b.x, b.y)) > Math.abs(convergenzaFuso(a.x, a.y)) ? b : a));
  return {
    testo: 'Nel fuso ci sono tre fogli di carta, A, B e C. Accendi il reticolo e i meridiani: in quale foglio la <b>convergenza è più grande</b>?',
    disegna(corpo, rispondi) {
      corpo.innerHTML = `<div class="accendi"></div><div class="scelte">${['A', 'B', 'C'].map((l) => `<button class="btn scelta" data-l="${l}">Foglio ${l}</button>`).join('')}</div>`;
      const carta = cartaStrati(corpo.querySelector('.accendi'), { vista: 'fuso', strati: { rete: false, vero: false, magnetico: false }, fogli });
      corpo.querySelectorAll('[data-l]').forEach((b) => (b.onclick = () => {
        const ok = b.dataset.l === piu.lettera;
        corpo.querySelectorAll('[data-l]').forEach((x) => { x.disabled = true; x.classList.toggle('giusta', x.dataset.l === piu.lettera); });
        if (!ok) b.classList.add('sbagliata');
        carta.blocca(); carta.imposta({ rete: true, vero: true, magnetico: false });
        rispondi(ok, `Il foglio <b>${piu.lettera}</b> è il più lontano dal meridiano centrale: lì i meridiani sono più piegati rispetto al reticolo. Vicino al meridiano centrale la convergenza è quasi zero.`);
      }));
    },
  };
}

// est o ovest?
function lato(r) {
  const est = r() < 0.5, x = 160 + (est ? 1 : -1) * (85 + r.intero(40)), y = 60 + r.intero(110);
  const fogli = [{ x, y, lettera: 'A' }];
  return domandaScelta(r, {
    testo: `Il foglio A è a <b>${est ? 'est' : 'ovest'}</b> del meridiano centrale. Guarda le righe: lì il nord vero (verso il Polo) è…`,
    figura: stratiSvg({ vista: 'fuso', strati: { rete: true, vero: true, magnetico: false }, fogli }),
    opzioni: [{ t: `A ${est ? 'ovest' : 'est'} del nord della rete`, ok: true }, { t: `A ${est ? 'est' : 'ovest'} del nord della rete` }, { t: 'Uguale al nord della rete' }],
    spiega: `I meridiani vanno verso il Polo, che sta sopra il meridiano centrale. Da un foglio a ${est ? 'est' : 'ovest'} il Polo è un po' verso ${est ? 'sinistra' : 'destra'}: il nord vero è <b>a ${est ? 'ovest' : 'est'}</b> del nord della rete. Nello schemino del margine lo vedi scritto.`,
  });
}

export function avvia(el, api) {
  const r = casuale();
  const domande = [...r.mescola(SOLO).map((d) => d(r)), ...r.mescola(COPPIE).slice(0, 2).map((d) => d(r)), zero(r), treFogli(r), lato(r)];
  eseguiQuiz(el, api, { domande, minimo: 6 });
}
