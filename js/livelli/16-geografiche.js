// Sezione 16 · Allenamento «Le coordinate geografiche» (da soli)
// Latitudine e longitudine, in gradi, primi e secondi o in gradi decimali; una carta con meridiani e paralleli ogni
// primo (motore/coordinate.js). 7 domande, se ne superano con 5:
//   da gradi e primi a decimali; da decimali a gradi e primi; leggi le coordinate di P (2 volte); tocca il punto;
//   latitudine o longitudine?; quanto è lungo un primo di latitudine.

import { casuale } from '../motore/caso.js';
import { eseguiQuiz, domandaScelta } from '../motore/quiz.js';
import { foglioGeo, geoSvg, gms, daSvgGeo, puntoSvg } from '../motore/coordinate.js';

const virgola = (x, c = 2) => x.toFixed(c).replace('.', ',');

function aDecimali(r) {
  const g = 40 + r.intero(7), p = r.scegli([6, 12, 15, 30, 45, 36, 24, 48]), d = g + p / 60;
  return domandaScelta(r, {
    testo: `Il cartello dice <b>${g}°${p}' N</b>. Quanto fa in gradi decimali (come lo scrive il telefono)?`,
    opzioni: [{ t: `${virgola(d)}°`, ok: true }, { t: `${g},${p}°` }, { t: `${virgola(g + p / 100)}°` }, { t: `${virgola(g + p / 10)}°` }].filter((o, i, a) => a.findIndex((x) => x.t === o.t) === i),
    spiega: `Un grado ha <b>60 primi</b>: ${p}' sono ${p}/60 = ${virgola(p / 60)} di grado. Quindi ${g}°${p}' = <b>${virgola(d)}°</b>. Attenzione: ${g},${p}° è un'altra cosa!`,
  });
}

function aPrimi(r) {
  const g = 10 + r.intero(8), q = r.scegli([0.1, 0.2, 0.25, 0.4, 0.5, 0.75, 0.6, 0.8]), p = Math.round(q * 60);
  return domandaScelta(r, {
    testo: `Il GPS del telefono dice <b>${virgola(g + q)}° E</b>. Quanto fa in gradi e primi (come sul bordo della carta)?`,
    opzioni: [{ t: `${g}°${p}'`, ok: true }, { t: `${g}°${Math.round(q * 100)}'` }, { t: `${g}°${Math.round(q * 10)}'` }, { t: `${g}°${p + 10}'` }].filter((o, i, a) => a.findIndex((x) => x.t === o.t) === i),
    spiega: `La parte dopo la virgola è una parte di grado: ${virgola(q)} × 60 = <b>${p} primi</b>. Quindi ${virgola(g + q)}° = <b>${g}°${p}'</b>.`,
  });
}

// un punto sulla carta, a primi interi o mezzi (30")
const punto = (r, g) => ({ lat: g.lat0 + 0.5 + r.intero(7) * 0.5, lon: g.lon0 + 0.5 + r.intero(7) * 0.5 });
const scrivi = (p) => `${gms(p.lat)} N · ${gms(p.lon)} E`;

function leggi(r) {
  const g = foglioGeo(r), p = punto(r, g), giusta = scrivi(p);
  const sbagliate = [`${gms(p.lon)} N · ${gms(p.lat)} E`, scrivi({ lat: p.lat + 0.5, lon: p.lon }), scrivi({ lat: p.lat, lon: p.lon - 0.5 }), scrivi({ lat: p.lat - 1, lon: p.lon + 1 })];
  return domandaScelta(r, {
    testo: 'Quali sono le coordinate geografiche di <b>P</b>? I paralleli (righe orizzontali) danno la latitudine, i meridiani (righe verticali) la longitudine. Le tacche sul bordo sono ogni 30".',
    figura: geoSvg(g, { punti: [{ ...p, testo: 'P', colore: '#c62828' }] }),
    opzioni: [{ t: giusta, ok: true }, ...[...new Set(sbagliate)].filter((x) => x !== giusta).slice(0, 3).map((t) => ({ t }))],
    spiega: `Latitudine: il parallelo sotto P e i secondi verso l'alto → <b>${gms(p.lat)} N</b>. Longitudine: il meridiano a sinistra e i secondi verso destra → <b>${gms(p.lon)} E</b>. Di solito si dice prima la latitudine.`,
  });
}

function tocca(r) {
  const g = foglioGeo(r), p = punto(r, g);
  return {
    testo: `Tocca sulla carta il punto <b>${scrivi(p)}</b>.`,
    disegna(corpo, rispondi) {
      corpo.innerHTML = '<div class="coord-box"></div>';
      const box = corpo.querySelector('.coord-box');
      box.innerHTML = geoSvg(g);
      box.onclick = (e) => {
        const t = daSvgGeo(g, puntoSvg(box.querySelector('svg'), e)), ok = Math.abs(t.lat - p.lat) <= 0.25 && Math.abs(t.lon - p.lon) <= 0.25;
        box.onclick = null;
        box.innerHTML = geoSvg(g, { punti: [{ ...p, testo: '✓', colore: '#2e7d32' }], segno: { ...t, colore: ok ? '#2e7d32' : '#c62828' } });
        rispondi(ok, `Il punto è quello verde: sul parallelo ${gms(p.lat)} (contalo dal basso) e sul meridiano ${gms(p.lon)} (contalo da sinistra).${ok ? '' : ` Tu eri a circa ${scrivi({ lat: Math.round(t.lat * 2) / 2, lon: Math.round(t.lon * 2) / 2 })}.`}`);
      };
    },
  };
}

const CONCETTI = [
  { testo: 'La latitudine di un posto dice…', opzioni: [{ t: 'Quanto è lontano dall\'equatore, verso nord o verso sud (da 0° a 90°)', ok: true }, { t: 'Quanto è lontano da Greenwich, verso est o verso ovest' }, { t: 'A che quota è' }, { t: 'Quanto è lontano dal nord magnetico' }],
    spiega: 'La latitudine si conta dall\'<b>equatore</b> (0°) fino ai poli (90° N o S): si legge sui <b>paralleli</b>. La longitudine si conta dal meridiano di <b>Greenwich</b>, verso est o ovest.' },
  { testo: 'Un primo di latitudine (1\', da un parallelo al successivo) è lungo circa…', opzioni: [{ t: '1,85 km (un miglio marino)', ok: true }, { t: '1 km' }, { t: '100 m' }, { t: '111 km' }],
    spiega: 'Un grado di latitudine è circa 111 km; un primo è un sessantesimo: circa <b>1,85 km</b>, il miglio marino. Un secondo è circa 31 m.' },
  { testo: 'In Italia le coordinate geografiche sono sempre…', opzioni: [{ t: 'Latitudine nord e longitudine est', ok: true }, { t: 'Latitudine sud e longitudine est' }, { t: 'Latitudine nord e longitudine ovest' }, { t: 'Dipende dalla stagione' }],
    spiega: 'L\'Italia è a nord dell\'equatore e a est di Greenwich: <b>N</b> ed <b>E</b>. Per esempio Roma è circa 41°54\' N, 12°30\' E.' },
];

export const domandeGeografiche = (r) => [aDecimali(r), aPrimi(r), leggi(r), tocca(r), domandaScelta(r, r.scegli(CONCETTI))];

export function avvia(el, api) {
  const r = casuale();
  const c = r.mescola(CONCETTI);
  eseguiQuiz(el, api, { domande: [aDecimali(r), leggi(r), aPrimi(r), tocca(r), leggi(r), domandaScelta(r, c[0]), domandaScelta(r, c[1])], minimo: 5 });
}
