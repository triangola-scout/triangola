// Test d'ingresso (pre-valutazione): da dove conviene partire?
// Domande su tutto il percorso (sezioni 1–24, non l'Approfondimento), in ordine di difficoltà.
// Non si dice mai quale risposta è giusta: così il test si può rifare per vedere i progressi.
// Ogni domanda ha sempre «Non lo so». I numeri cambiano a ogni test.
//
//   paginaTest(el)        il test, poi il risultato
//   ultimoTest()          l'ultimo risultato salvato (o null)
//   proponiTest()         true se conviene proporre il test (primo avvio, non rimandato)
//   rimandaTest()         «Più tardi»: non proporlo più da solo

import { SEZIONI, sezione } from './dati.js';
import { casuale } from './motore/caso.js';

const CHIAVE = 'triangola.test',
  RIMANDATO = 'triangola.test.rimandato',
  AZZERATO = 'triangola.test.azzerato'; // dopo «Azzera le risposte»: si riparte come la prima volta
const tre = (g) => String(((Math.round(g) % 360) + 360) % 360).padStart(3, '0');
const num = (v) => v.toLocaleString('it-IT');

function leggi() {
  try {
    return (JSON.parse(localStorage.getItem(CHIAVE)) || []).map(aggiorna);
  } catch (e) {
    return [];
  }
}
// I risultati salvati prima della 0.15.0 (senza «v») hanno la vecchia numerazione: dalla 13 in poi le sezioni scalano
// di uno, e chi doveva partire dalla 13 o dopo ora parte dalla 13 nuova (quella che il test di allora non chiedeva).
// I risultati della 0.15.x (v: 2): la 13 è diventata la 11, la 11 la 12 e la 12 la 13; chi partiva da una di queste
// ora parte dalla 11.
function aggiorna(ris) {
  if (!ris || ris.v >= 6) return ris;
  if (ris.v === 5) return aggiorna6(ris);
  if (ris.v === 4) return aggiorna5(ris);
  if (ris.v === 3) return aggiorna4(ris);
  if (ris.v !== 2) {
    const sezioni = {};
    for (const [n, v] of Object.entries(ris.sezioni || {})) sezioni[Number(n) >= 13 ? Number(n) + 1 : n] = v;
    ris = { ...ris, v: 2, partenza: Math.min(ris.partenza, 13), sezioni };
  }
  const sposta = (n) => ({ 11: 12, 12: 13, 13: 11 })[n] || n,
    sezioni = {};
  for (const [n, v] of Object.entries(ris.sezioni || {})) sezioni[sposta(Number(n))] = v;
  ris = { ...ris, v: 3, partenza: ris.partenza >= 11 && ris.partenza <= 13 ? 11 : ris.partenza, sezioni };
  return aggiorna4(ris);
}
// I risultati v: 3 (0.16–0.17): dalla 0.18.0 c'è la sezione 14 «Le coordinate» e dalla 14 in poi le sezioni scalano
// di uno; chi partiva dalla 14 o dopo ora parte dalla 14 nuova (il test di allora non la chiedeva).
function aggiorna4(ris) {
  const sezioni = {};
  for (const [n, v] of Object.entries(ris.sezioni || {})) sezioni[Number(n) >= 14 ? Number(n) + 1 : n] = v;
  return aggiorna5({ ...ris, v: 4, partenza: Math.min(ris.partenza, 14), sezioni });
}
// I risultati v: 4 (0.18): dalla 0.19.0 ci sono le sezioni 12 e 13 (le basi di altimetria e di bussola e carta, per il
// reparto) e dalla 12 in poi le sezioni scalano di due; chi partiva dalla 12 o dopo ora parte dalla 12 nuova.
function aggiorna5(ris) {
  const sezioni = {};
  for (const [n, v] of Object.entries(ris.sezioni || {})) sezioni[Number(n) >= 12 ? Number(n) + 2 : n] = v;
  return aggiorna6({ ...ris, v: 5, partenza: Math.min(ris.partenza, 12), sezioni });
}
// I risultati v: 5 (0.19): dalla 0.20.0 la 2 si divide in 2 (conoscere la bussola) e 4 (usarla), e c'è la 3 nuova (il
// nord senza bussola, con il sole e l'ombra che prima erano nella 1); dalla 3 in poi le sezioni scalano di due. La 1 di
// prima vale anche per la 3, la 2 di prima anche per la 4.
function aggiorna6(ris) {
  const sezioni = {};
  for (const [n, v] of Object.entries(ris.sezioni || {})) {
    const k = Number(n);
    sezioni[k >= 3 ? k + 2 : k] = v;
    if (k === 1) sezioni[3] = v;
    if (k === 2) sezioni[4] = v;
  }
  return { ...ris, v: 6, partenza: ris.partenza >= 3 ? ris.partenza + 2 : ris.partenza, sezioni };
}
export const ultimoTest = () => leggi().at(-1) || null;
export function proponiTest() {
  try {
    return !leggi().length && localStorage.getItem(RIMANDATO) !== '1';
  } catch (e) {
    return false;
  }
}
export function rimandaTest() {
  try {
    localStorage.setItem(RIMANDATO, '1');
    localStorage.removeItem(AZZERATO);
  } catch (e) {}
}
// true dopo «Azzera le risposte», finché non si fa un test o si sceglie «Più tardi»: la pagina iniziale ripropone il
// test come la prima volta, anche a chi ha già fatto dei livelli
export function testAzzerato() {
  try {
    return localStorage.getItem(AZZERATO) === '1';
  } catch (e) {
    return false;
  }
}

// Le domande: {sez, testo, opzioni: [{t, ok}]}. Le opzioni sbagliate sono plausibili.
export function domande(r) {
  const D = [];
  const q = (sez, testo, giusta, sbagliate) =>
    D.push({ sez, testo, opzioni: [{ t: giusta, ok: true }, ...sbagliate.map((t) => ({ t }))] });
  const DIR = [
    ['nord', 0],
    ['nord-est', 45],
    ['est', 90],
    ['sud-est', 135],
    ['sud', 180],
    ['sud-ovest', 225],
    ['ovest', 270],
    ['nord-ovest', 315],
  ];

  // 1 · Nord, sud, est, ovest
  q(1, 'Al tramonto guardi il sole. Verso quale punto cardinale stai guardando, più o meno?', 'Ovest', [
    'Est',
    'Nord',
    'Sud',
  ]);
  {
    const [a, b] = r.scegli([
      ['nord', 'est'],
      ['sud', 'ovest'],
      ['sud', 'est'],
      ['nord', 'ovest'],
    ]);
    const M = (x) => x.charAt(0).toUpperCase() + x.slice(1),
      giusta = `${a}-${b}`;
    const altre = ['nord-est', 'sud-ovest', 'sud-est', 'nord-ovest'].filter((x) => x !== giusta);
    q(1, `Come si chiama la direzione che sta a metà tra ${a} e ${b}?`, M(giusta), altre.map(M));
  }

  // 2 · Conosci la bussola
  q(2, 'Quale parte della bussola indica il nord?', "La punta rossa dell'ago", [
    'La freccia di direzione sulla basetta',
    "L'indice sulla ghiera",
    'Il righello',
  ]);
  q(2, 'Appoggi la bussola sul cofano della macchina per leggerla meglio. Ti fidi di quello che dice?', 'No: il ferro della macchina sposta l\'ago', [
    'Sì: più è in alto, meglio funziona',
    'Sì, se la macchina è spenta',
    'Sì, se la tieni piatta',
  ]);

  // 3 · Il nord senza bussola
  q(3, 'Verso mezzogiorno, in Italia, da che parte è il sole?', 'A sud', ['A nord', 'A est', 'Proprio sopra la testa, in ogni stagione']);
  q(3, 'Di notte, come trovi la stella polare?', 'Prolungando di circa cinque volte le due stelle in fondo al Grande Carro', [
    'È la stella più luminosa del cielo',
    'È sempre la stella più bassa, sull\'orizzonte',
    'Sta proprio al centro del Grande Carro',
  ]);
  q(3, 'Pianti un bastone, segni la punta dell\'ombra, aspetti un quarto d\'ora e la segni di nuovo. Il primo segno è…', 'A ovest del secondo', [
    'A est del secondo',
    'A nord del secondo',
    'Nello stesso punto: l\'ombra non si muove',
  ]);

  // 4 · Usare la bussola
  q(4, 'Come si tiene la bussola per leggerla?', 'Piatta sul palmo, davanti al petto, ferma', [
    'In verticale, davanti agli occhi',
    'Inclinata verso di te, così vedi meglio l\'ago',
    'Appesa al collo mentre cammini',
  ]);
  q(
    4,
    "Per andare in una direzione con la bussola, dove deve stare la punta rossa dell'ago?",
    'Dentro la freccia di orientamento (la «casa»)',
    ['Sulla freccia di direzione', "Sull'indice", 'Sulla lettera S della ghiera'],
  );

  // 5 · L'azimut
  {
    const [nome, g] = r.scegli(DIR.slice(1));
    q(
      5,
      `Che azimut ha la direzione ${nome}?`,
      `${tre(g)}°`,
      r
        .mescola(DIR.filter((d) => d[1] !== g))
        .slice(0, 3)
        .map((d) => `${tre(d[1])}°`),
    );
  }
  {
    const [nome, g] = r.scegli(DIR.slice(1));
    const altre = r
      .mescola(DIR.filter((d) => d[1] !== g))
      .slice(0, 3)
      .map((d) => d[0]);
    q(
      5,
      `Un compagno ti dice: «vai a ${tre(g)}°». Più o meno, verso dove vai?`,
      nome.charAt(0).toUpperCase() + nome.slice(1),
      altre.map((x) => x.charAt(0).toUpperCase() + x.slice(1)),
    );
  }

  // 6 · La carta
  {
    const scala = r.scegli([10000, 25000, 50000]),
      cm = r.scegli([2, 3, 4, 6]),
      m = (cm * scala) / 100;
    const f = (x) => (x >= 1000 ? `${num(x / 1000)} km` : `${num(x)} m`);
    q(
      6,
      `Su una carta in scala 1:${num(scala)}, ${cm} cm corrispondono sul terreno a…`,
      f(m),
      [f(m / 10), f(m * 10), f(cm * 100)].filter((x) => x !== f(m)),
    );
  }
  {
    const [dove, giusta] = r.scegli([
      ['proprio sopra', 'Nord'],
      ['proprio sotto', 'Sud'],
      ['proprio a destra', 'Est'],
      ['proprio a sinistra', 'Ovest'],
      ['in alto a destra', 'Nord-est'],
      ['in basso a sinistra', 'Sud-ovest'],
    ]);
    const altre = r
      .mescola(
        ['Nord', 'Sud', 'Est', 'Ovest', 'Nord-est', 'Sud-ovest', 'Nord-ovest', 'Sud-est'].filter((x) => x !== giusta),
      )
      .slice(0, 3);
    q(
      6,
      `Su una carta con il nord in alto, la fontana è disegnata ${dove} rispetto al rifugio. La fontana, rispetto al rifugio, è a…`,
      giusta,
      altre,
    );
  }
  q(6, "Che cos'è la legenda di una carta?", 'Lo specchietto che spiega cosa vuole dire ogni simbolo', [
    'Il titolo della carta',
    'La freccia del nord',
    "Il nome di chi l'ha disegnata",
  ]);

  // 7 · Il reticolo
  {
    const L = 'ABCDEFGH',
      c = 1 + r.intero(4),
      rr = 1 + r.intero(5),
      dc = 1 + r.intero(3),
      dr = 1 + r.intero(2);
    const giusta = `${L[c + dc]}${rr + 1 + dr}`;
    const altre = [`${L[c - 1 + dc]}${rr + 1 + dr}`, `${L[c + dc]}${rr + 1 - dr}`, `${L[c]}${rr + 1 + dr + dc}`].filter(
      (x, i, a) => x !== giusta && a.indexOf(x) === i,
    );
    q(
      7,
      `Sul reticolo le lettere vanno da ovest a est e i numeri dal basso verso l'alto. Sei in ${L[c]}${rr + 1}: fai ${dc} ${dc === 1 ? 'quadretto' : 'quadretti'} verso est e ${dr} verso nord. Dove arrivi?`,
      giusta,
      altre,
    );
  }
  q(7, 'Su una carta a reticolo, il quadretto B3 è…', 'Nella seconda colonna da ovest e nella terza riga dal basso', [
    "Nella seconda riga dall'alto e nella terza colonna",
    'Nella terza colonna da est e nella seconda riga',
    'Nel centro della carta',
  ]);

  // 8 · Orientare la carta
  {
    const X = 10 + 5 * r.intero(8),
      a = 60 + 5 * r.intero(40);
    q(
      8,
      `Su una cartina disegnata la freccia del nord è ruotata: è a ${tre(X)}° sul goniometro. Sulla griglia misuri ${tre(a)}°. Che azimut detti?`,
      `${tre(a - X)}°`,
      [`${tre(a + X)}°`, `${tre(a)}°`, `${tre(a - X + 180)}°`],
    );
  }
  {
    const [verso, giusta] = r.scegli([
      ['verso destra', 'Ovest'],
      ['verso sinistra', 'Est'],
      ['verso il basso', 'Sud'],
    ]);
    const altre = ['Nord', 'Est', 'Ovest', 'Sud'].filter((x) => x !== giusta);
    q(
      8,
      `Su una cartina disegnata la freccia del nord punta ${verso}. Che punto cardinale sta in alto sulla carta?`,
      giusta,
      altre,
    );
  }
  q(
    8,
    'Per orientare la carta con la bussola metti le linee della bussola parallele ai meridiani della carta. E poi?',
    'Giri tutta la carta, con la bussola sopra, finché il rosso entra nella casa',
    [
      'Giri la ghiera finché il rosso entra nella casa',
      'Ti giri tu, lasciando ferma la carta',
      'Non serve altro: è già orientata',
    ],
  );

  // 9 · Marciare all'azimut
  {
    const p = r.scegli([1.2, 1.5, 1.6]),
      n = r.scegli([100, 150, 200]),
      m = Math.round(n * p);
    q(9, `Il tuo doppio passo è di ${num(p)} m. Quanti doppi passi fai per ${m} m?`, String(n), [
      String(Math.round(m * p)),
      String(m),
      String(Math.round(n / 2)),
    ]);
  }
  q(
    9,
    'Sei arrivato in un posto e vuoi tornare indietro per la stessa strada, senza fare conti. Come usi la bussola?',
    "Lasci la ghiera com'è e ti giri finché il bianco dell'ago è nella casa",
    [
      'Giri la ghiera di 90° e segui il rosso',
      "Segui la freccia di direzione al contrario, senza guardare l'ago",
      'Metti la ghiera a 000°',
    ],
  );

  // 10 · Triangolazione
  {
    const a = 20 + r.intero(140);
    q(
      10,
      `Dal punto dove sei vedi una torre con azimut ${tre(a)}°. Per trovarti sulla carta, da quella torre tracci una retta con quale azimut?`,
      `${tre(a + 180)}°`,
      [`${tre(a)}°`, `${tre(a + 90)}°`, `${tre(a + 270)}°`],
    );
  }
  q(
    10,
    "Con tre rilievi le rette formano un triangolo d'errore molto grande. Che cosa fai?",
    'Rifai i rilievi: probabilmente una misura è sbagliata',
    [
      'Ti metti al centro del triangolo e parti',
      "Scegli l'angolo del triangolo più vicino alla meta",
      'Tracci una quarta retta a caso',
    ],
  );

  // 11 · Intersezione in avanti
  q(
    11,
    "Hai rilevato l'azimut di una bandiera lontana. Per il secondo rilievo, dove ti sposti?",
    'Di lato, così le due rette si incrociano quasi ad angolo retto',
    [
      'Verso la bandiera, sulla stessa linea',
      'Indietro, sulla stessa linea',
      'Basta fare due passi da qualsiasi parte',
    ],
  );
  q(
    11,
    "Sai dove sei e vedi una bandiera che sulla carta non c'è. Sulla carta la retta…",
    "Parte da te, con l'azimut della bandiera",
    ['Parte dalla bandiera, con il reciproco', 'Parte dal campanile più vicino', 'Non si può tracciare'],
  );

  // 12 · Missione completa
  {
    const scala = r.scegli([5000, 10000, 20000]),
      cm = r.scegli([2.5, 3.5, 4.5]),
      m = (cm * scala) / 100;
    q(
      12,
      `Su una carta 1:${num(scala)} misuri ${num(cm)} cm. Quanti metri sono sul terreno?`,
      `${num(m)} m`,
      [`${num(m / 10)} m`, `${num(m * 10)} m`, `${num(cm * 100)} m`].filter((x) => x !== `${num(m)} m`),
    );
  }
  q(
    12,
    "Il navigatore non sa dove si trova l'esploratore. Che cosa gli conviene fare per prima cosa?",
    'Farsi dire gli azimut di due o tre punti alti e triangolare',
    [
      "Dettargli subito l'azimut della bandiera",
      'Dirgli di camminare dritto finché trova qualcosa',
      'Indovinare dove può essere',
    ],
  );

  // 13 · Le conoscenze dell'escursionista saggio
  q(
    13,
    "Su un sasso lungo il sentiero c'è il segno bianco e rosso con il numero 350. Che cosa ti dice?",
    'Che sei sul sentiero numero 350: lo confronti con la carta',
    ['Che mancano 350 m alla meta', 'Che sei a 350 m di quota', 'Che il sentiero 350 è chiuso'],
  );
  q(
    13,
    'Mentre cammini tieni il pollice sulla carta, nel punto dove sei. A che cosa serve?',
    'A ritrovare subito dove sei quando guardi la carta',
    ['A tenere ferma la carta col vento', 'A misurare le distanze', 'A orientare la carta senza bussola'],
  );
  q(
    13,
    'Cammini con la carta orientata in mano. Il sentiero gira a destra e tu giri con lui. Che cosa fai con la carta?',
    "Giro il polso finché l'ago è di nuovo parallelo alle righe, con il rosso verso il nord",
    [
      'Niente: orientata una volta, resta orientata',
      'La giro sempre con il nord verso di me',
      'La metto via fino al prossimo bivio',
    ],
  );
  q(
    13,
    "Cerchi una fontana piccola nel bosco. Quale scegli come «punto di arresto», per accorgerti se l'hai superata?",
    'Un torrente poco dopo la fontana, di traverso alla tua strada',
    [
      'Un grosso masso vicino alla fontana',
      'Un sentiero che corre accanto alla tua strada',
      'Il punto da cui sei partito',
    ],
  );

  // 14 · L'altimetria: le basi
  q(14, 'Che cos\'è una curva di livello?', 'Una linea che unisce i punti alla stessa quota', ['Il disegno di un sentiero che sale', 'Il confine di un bosco', 'Una strada di montagna']);
  q(14, 'Sulla carta le curve di livello sono molto vicine tra loro. Che cosa vuol dire?', 'Che lì il terreno è ripido', ['Che lì è pianeggiante', 'Che lì c\'è un lago', 'Niente: è solo un disegno']);
  { const base = 700 + 50 * r.intero(6), k = 2 + r.intero(3);
    q(14, `Le curve sono ogni 10 m. Parti dalla curva dei ${base} m e sali di ${k} curve. A che quota sei?`, `${base + 10 * k} m`, [`${base + k} m`, `${base + 100 * k} m`, `${base - 10 * k} m`]); }
  // 15 · Bussola e carta: le basi
  q(15, 'Sei a un bivio. Come trovi il sentiero giusto con carta e bussola?', 'Misuro sulla carta l\'azimut del primo tratto del sentiero, lo metto sulla bussola e mi giro finché il rosso è nella casa', ['Prendo sempre il sentiero più largo', 'Seguo il sentiero che va verso nord', 'Metto il rosso nella casa e prendo il sentiero a destra']);
  q(15, 'Usi la bussola per tracciare un azimut sulla carta. Come la metti?', 'Con l\'azimut all\'indice, le linee della capsula parallele alle righe del reticolo e la N della ghiera in alto', ['Con l\'ago nella casa, sempre', 'Con la freccia di direzione verso l\'alto della carta', 'Come capita: conta solo la ghiera']);
  // 16 · I tre nord
  {
    const Dg = 2 + r.intero(6),
      a = 40 + r.intero(250);
    q(
      16,
      `La declinazione è di ${Dg}° est. Su una carta senza reticolo misuri ${tre(a)}° rispetto ai meridiani (il nord vero). Che azimut metti sulla bussola?`,
      `${tre(a - Dg)}°`,
      [`${tre(a + Dg)}°`, `${tre(a)}°`, `${tre(a - 2 * Dg)}°`],
    );
  }
  {
    const C = 1 + r.intero(2),
      Dg = 3 + r.intero(4),
      stessa = r() < 0.5,
      G = stessa ? C + Dg : Dg - C;
    q(
      16,
      `Nello schemino del margine il nord vero è ${C}° ${stessa ? 'est' : 'ovest'} del nord della rete, e il nord magnetico è ${Dg}° est del nord vero. Qual è l'angolo rete–magnetico?`,
      `${G}° est`,
      [`${stessa ? Dg - C : C + Dg}° est`, `${Dg}° est`, `${G}° ovest`],
    );
  }
  q(
    16,
    'Perché le righe del reticolo di una carta non puntano proprio al nord vero?',
    'Sono tutte parallele, mentre i meridiani si stringono verso il Polo',
    ['Perché sono stampate storte', 'Perché seguono il nord magnetico', 'Perché la carta è vecchia'],
  );
  {
    const [righe, giusta] = r.scegli([
      ['il reticolo e i meridiani', 'La convergenza'],
      ['i meridiani e le linee magnetiche', 'La declinazione'],
      ['il reticolo e le linee magnetiche', "L'angolo rete–magnetico"],
    ]);
    q(
      16,
      `Su una carta accendi solo ${righe}. Come si chiama l'angolo tra queste due famiglie di righe?`,
      giusta,
      ['La convergenza', 'La declinazione', "L'angolo rete–magnetico", "L'azimut"].filter((x) => x !== giusta),
    );
  }

  // 17 · Tecniche con bussola e carta
  q(
    17,
    'Al bivio appoggi la bussola con il bordo lungo il sentiero sulla carta, metti le linee parallele alle righe del reticolo e giri la carta finché il rosso è nella casa. Adesso che cosa ti indica la strada?',
    'La freccia di direzione della bussola',
    ["La punta rossa dell'ago", 'Il lato alto della carta', "La parte bianca dell'ago"],
  );
  {
    const a = 10 + 5 * r.intero(30),
      b = (a + 60 + 5 * r.intero(6)) % 180,
      c = (b + 50) % 180;
    q(
      17,
      `Sei su un sentiero dritto e misuri l'azimut della strada: ${tre(a + 180)}°. Sulla carta (niente da correggere) ci sono tre sentieri dritti. Quale può essere il tuo?`,
      `Quello che va a ${tre(a)}° (e dall'altra parte a ${tre(a + 180)}°)`,
      [
        `Quello che va a ${tre(b)}° (e dall'altra parte a ${tre(b + 180)}°)`,
        `Quello che va a ${tre(c)}° (e dall'altra parte a ${tre(c + 180)}°)`,
      ],
    );
  }

  {
    const Dg = 4 + r.intero(7),
      est = r() < 0.5,
      az = 40 + r.intero(250);
    q(
      17,
      `Al bivio, con la bussola lungo il sentiero e le linee parallele alle righe del reticolo, all'indice leggi ${tre(az)}°. L'angolo rete–magnetico è di ${Dg}° ${est ? 'est' : 'ovest'}. Prima di girare la carta finché il rosso è nella casa, che cosa fai?`,
      `Porto l'indice a ${tre(est ? az - Dg : az + Dg)}°`,
      [
        `Porto l'indice a ${tre(est ? az + Dg : az - Dg)}°`,
        'Niente: metto subito il rosso nella casa',
        `Porto l'indice a ${tre(az + 180)}°`,
      ],
    );
  }
  q(
    17,
    "Vuoi l'azimut da A a B sulla carta, usando la bussola come goniometro. Appoggi il bordo da A a B, con la freccia di direzione verso B. E poi?",
    "Giri la ghiera finché le linee sono parallele alle righe del reticolo, con la N verso il nord della carta, e leggi all'indice",
    [
      "Giri la carta finché il rosso è nella casa e leggi all'indice",
      "Leggi dove punta l'ago",
      'Giri la ghiera finché il rosso è nella casa',
    ],
  );
  {
    const Dg = 4 + r.intero(8),
      est = r() < 0.5,
      m = 30 + r.intero(280);
    q(
      17,
      `Con la bussola hai misurato l'azimut di una cima: ${tre(m)}°. L'angolo rete–magnetico è di ${Dg}° ${est ? 'est' : 'ovest'}. Che angolo tracci sulla carta, rispetto alla rete, per capire che cima è?`,
      `${tre(est ? m + Dg : m - Dg)}°`,
      [`${tre(est ? m - Dg : m + Dg)}°`, `${tre(m)}°`, `${tre(m + 180)}°`],
    );
  }

  // 18 · Le coordinate
  {
    const az = 20 + 5 * r.intero(30),
      m = 300 + 100 * r.intero(8);
    q(
      18,
      `Dal campanile vedi la tua tenda a ${tre(az)}°, a ${m} m. Che coordinate polari ha la tenda, partendo dal campanile?`,
      `${tre(az)}°, ${m} m`,
      [`${tre(az + 180)}°, ${m} m`, `${m}°, ${az} m`, `${tre(az)}°, ${m * 10} m`],
    );
  }
  q(
    18,
    'Con le coordinate chilometriche (UTM) che cosa si legge per primo?',
    'La Est: la riga verticale, da sinistra a destra; poi la Nord',
    ['La Nord: la riga orizzontale, dal basso in alto', 'Si può leggere in tutti e due i modi', 'Il numero del foglio'],
  );
  {
    const e = 350 + r.intero(60),
      n = 4600 + r.intero(90),
      de = 1 + r.intero(9),
      dn = 1 + r.intero(9),
      sei = `${String(e % 100).padStart(2, '0')}${de} ${String(n % 100).padStart(2, '0')}${dn}`;
    q(
      18,
      `Il GPS dice E ${e} ${de}00 · N ${String(n).replace(/^(\d)(\d{3})$/, '$1 $2')} ${dn}00. Che coordinate a 6 cifre detti al compagno?`,
      sei,
      [
        sei.split(' ').reverse().join(' '),
        `${e} ${String(n).slice(0, 3)}`,
        `${de}00 ${dn}00`,
        `${String(e % 100).padStart(2, '0')} ${String(n % 100).padStart(2, '0')}`,
      ]
        .filter((x, k, v) => x !== sei && v.indexOf(x) === k)
        .slice(0, 3),
    );
  }
  q(18, 'Mezzo grado di latitudine (0,5°) quanti primi sono?', "30 primi (30'): circa 55 km", [
    "50 primi (50')",
    "5 primi (5')",
    '0,5 primi',
  ]);
  // 19 · Altimetria
  q(
    19,
    'Sulla carta le curve di livello sono molto vicine tra loro. Che cosa vuol dire?',
    'Che il terreno è molto ripido',
    ['Che il terreno è pianeggiante', "Che c'è un fiume", "Che c'è un sentiero"],
  );
  {
    const eq = r.scegli([10, 20, 25]),
      n = 3 + r.intero(4);
    q(
      19,
      `L'equidistanza è di ${eq} m. Salendo da un punto all'altro attraversi ${n} curve di livello. Di quanto sei salito, più o meno?`,
      `${eq * n} m`,
      [`${n} m`, `${eq} m`, `${eq * n * 10} m`],
    );
  }

  q(
    19,
    'Sulla carta le curve di livello formano tante V con la punta rivolta verso monte (verso le quote più alte). Che forma del terreno è?',
    'Una valle',
    ['Una cresta', 'Una cima', 'Un colle'],
  );
  q(
    19,
    "Che cos'è il profilo altimetrico di un percorso?",
    'Il percorso visto di lato: in orizzontale la strada, in verticale la quota',
    [
      'La linea del percorso disegnata sulla carta',
      "La montagna vista dall'alto",
      "L'elenco dei rifugi lungo il percorso",
    ],
  );

  q(19, 'Sulla carta ci sono le curve di livello. Si può sapere la quota di <b>ogni</b> punto, o solo di quelli che stanno sopra una curva?', 'Di ogni punto: tra due curve la quota si stima, con una proporzione', ['Solo dei punti sopra una curva', 'Solo delle cime con la quota scritta', 'Di nessun punto: le curve dicono solo dove è ripido']);
  // 20 · Pendenze e distanza reale
  {
    const d = r.scegli([100, 200, 400]),
      pc = r.scegli([10, 15, 20, 25]),
      dz = (d * pc) / 100;
    const altre = [`${pc / 2}%`, `${pc * 2}%`, `${pc * 4}%`, `${dz + 5}%`]
      .filter((x, i, a) => x !== `${pc}%` && a.indexOf(x) === i)
      .slice(0, 3);
    q(20, `Sulla carta un tratto è lungo ${d} m e sale di ${dz} m. Qual è la sua pendenza?`, `${pc}%`, altre);
  }
  q(
    20,
    'Sulla carta un sentiero misura 400 m, ma sale e scende parecchio. Camminandolo, la strada vera è…',
    'Più lunga di 400 m',
    ['Esattamente 400 m', 'Più corta di 400 m', 'Dipende dalla scala della carta'],
  );

  q(20, 'Un pendio ha una pendenza del 100%. Di quanti gradi è inclinato?', '45°', ['90°', '100°', '10°']);

  // 21 · Sapere sempre dove sei
  {
    const dp = r.scegli([50, 60, 70]),
      p = 1.5,
      min = r.scegli([10, 15, 20]),
      m = dp * p * min;
    q(
      21,
      `In un minuto fai ${dp} doppi passi da 1,5 m. Dopo ${min} minuti di cammino in piano, senza soste, quanta strada hai fatto?`,
      `circa ${num(m)} m`,
      [`circa ${num(dp * min)} m`, `circa ${num(m / 10)} m`, `circa ${num(m * 2)} m`],
    );
  }

  {
    const m = r.scegli([600, 800, 1200, 1500]),
      sc = r.scegli([10000, 20000, 25000]),
      cm = (m * 100) / sc;
    const f = (v) => `${v.toLocaleString('it-IT', { maximumFractionDigits: 1 })} cm`;
    const altre = [f(cm * 10), f(cm / 10), f(cm * 2), f(cm / 2)]
      .filter((x, i, a) => x !== f(cm) && a.indexOf(x) === i)
      .slice(0, 3);
    q(
      21,
      `Lungo il sentiero hai fatto ${num(m)} m. La carta è in scala 1:${num(sc)}. Quanto misura quel tratto sulla carta, con il righello lungo il sentiero?`,
      f(cm),
      altre,
    );
  }

  // 22 · Tecniche da esperti
  q(
    22,
    "Che cos'è il punto d'attacco?",
    "Un punto grande e facile da trovare vicino alla meta, da cui fai l'ultimo tratto all'azimut",
    [
      "Il punto da cui parti all'inizio dell'uscita",
      'Il punto più alto del percorso',
      'Il punto dove ci si ferma a mangiare',
    ],
  );

  // 23 · Preparare un'uscita
  q(23, 'In una tabella di marcia, per ogni tappa si scrivono…', 'Azimut, distanza, dislivello e tempo previsto', [
    'Solo il nome della tappa',
    "Solo l'ora di partenza",
    'Il numero di persone',
  ]);
  q(23, 'Su una carta 1:25.000 fai scorrere il curvimetro lungo un sentiero e leggi 6 cm. Quanto è lungo il sentiero?', 'Circa 1500 m', [
    'Circa 600 m',
    'Circa 6 km',
    'Non si può sapere: il sentiero curva',
  ]);

  {
    const km = r.scegli([1, 2, 3]),
      su = r.scegli([100, 200, 300]),
      t = 15 * km + (15 * su) / 100;
    const altre = [15 * km, t + 15, 15 * km + (5 * su) / 100, t * 2]
      .filter((x, i, a) => x !== t && a.indexOf(x) === i)
      .slice(0, 3);
    q(
      23,
      `Una tappa è lunga ${km} km e sale di ${su} m. Con la regola del gioco (15 minuti ogni km, più 15 minuti ogni 100 m di salita), quanto tempo prevedi?`,
      `${t} minuti`,
      altre.map((x) => `${x} minuti`),
    );
  }

  // 24 · Ritrovare il sentiero
  q(
    24,
    'Ti accorgi di esserti perso. Qual è la prima cosa da fare?',
    'Fermarsi, stare calmi e pensare a dove si è passati',
    [
      'Camminare più veloce per ritrovare la strada',
      'Scendere lungo il primo torrente',
      'Dividersi per cercare in più direzioni',
    ],
  );
  q(
    24,
    "Devi raggiungere un bivio lungo un sentiero che corre davanti a te. Perché miri apposta un po' a destra del bivio?",
    'Così, arrivato sul sentiero, sai che il bivio è a sinistra',
    [
      'Perché a destra la strada è più corta',
      'Per non vedere il bivio troppo presto',
      'Non serve: si mira sempre dritto',
    ],
  );

  return D;
}

const NON_SO = 'Non lo so';

export function paginaTest(el) {
  const r = casuale();
  const D = domande(r).map((d) => ({ ...d, opzioni: r.mescola(d.opzioni) }));
  const risposte = [];
  let i = 0;

  const perSezione = () => {
    const s = {};
    risposte.forEach((ok, k) => {
      const n = D[k].sez;
      s[n] = s[n] || { giuste: 0, tot: 0 };
      s[n].tot++;
      if (ok) s[n].giuste++;
    });
    return s;
  };

  function mostra() {
    const d = D[i];
    el.innerHTML = `<div class="quiz test-ingresso">
        <div class="quiz-testa"><span>Domanda ${i + 1} di ${D.length}</span><span>sezione ${d.sez}</span></div>
        <div class="test-barra"><span style="width:${Math.round((i / D.length) * 100)}%"></span></div>
        <p class="domanda">${d.testo}</p>
        <div class="scelte colonna">${d.opzioni.map((o, k) => `<button class="btn scelta" data-k="${k}">${o.t}</button>`).join('')}
          <button class="btn scelta non-so" data-k="x">🤷 ${NON_SO}</button></div>
        <p class="centro"><button class="btn piccolo" id="basta">Basta così, dimmi il risultato</button></p>
      </div>`;
    el.querySelectorAll('[data-k]').forEach(
      (b) => (b.onclick = () => rispondi(b.dataset.k === 'x' ? false : !!d.opzioni[Number(b.dataset.k)].ok)),
    );
    el.querySelector('#basta').onclick = () => fine();
  }

  function rispondi(ok) {
    risposte.push(ok);
    const fatta = D[i].sez;
    i++;
    if (i >= D.length) return fine();
    // finita una sezione: se le ultime due (dalla 3 in poi) sono andate a vuoto, propongo di fermarsi
    if (D[i].sez !== fatta && fatta >= 3) {
      const s = perSezione();
      if (!s[fatta].giuste && s[fatta - 1] && !s[fatta - 1].giuste) return proponiStop();
    }
    mostra();
  }

  function proponiStop() {
    el.innerHTML = `<div class="quiz test-ingresso">
        <p class="domanda">Le prossime domande riguardano cose che probabilmente non hai ancora visto. Vuoi fermarti qui?</p>
        <div class="row centro-row"><button class="btn primario" id="stop">Sì, dimmi il risultato</button><button class="btn" id="avanti">No, vado avanti</button></div>
      </div>`;
    el.querySelector('#stop').onclick = () => fine();
    el.querySelector('#avanti').onclick = () => mostra();
  }

  function fine() {
    const s = perSezione();
    const ultima = SEZIONI.filter((x) => !x.bloccata).at(-1).n;
    const stato = (n) => (!s[n] ? 'nonvisto' : s[n].giuste === s[n].tot ? 'sai' : s[n].giuste ? 'ripassa' : 'scopri');
    let partenza = 1;
    while (partenza <= ultima && stato(partenza) === 'sai') partenza++;
    const risultato = { v: 6, quando: new Date().toISOString().slice(0, 10), partenza, sezioni: s };
    const prima = ultimoTest();
    try {
      const tutti = leggi();
      tutti.push(risultato);
      localStorage.setItem(CHIAVE, JSON.stringify(tutti.slice(-10)));
      localStorage.removeItem(AZZERATO);
    } catch (e) {}

    const giocabile = (n) => sezione(n) && sezione(n).livelli.some((l) => l.gioco);
    const livello =
      partenza <= 2
        ? 'Si parte dalle basi: perfetto per i lupetti e per chi comincia.'
        : partenza <= 15
          ? 'Hai già delle basi: il tuo posto è nel percorso del reparto.'
          : 'Sai già molto: sei pronto per le sezioni del reparto avanzato e del clan.';
    const ripassa = Object.keys(s)
      .map(Number)
      .filter((n) => stato(n) === 'ripassa' && n !== partenza);
    const icona = { sai: '✅', ripassa: '🟡', scopri: '⬜', nonvisto: '·' };
    const nome = (n) => `${n} · ${sezione(n).titolo}`;
    let consiglio;
    if (partenza > ultima)
      consiglio = `<p>Hai risposto bene a tutto! Prova le <b>prove finali</b> per conquistare i distintivi, e l'<a href="#/sezione/25">Approfondimento</a> quando si sblocca.</p>`;
    else if (!giocabile(partenza))
      consiglio = `<p>Ti consiglio di partire dalla sezione <b>${nome(partenza)}</b>, che è ancora in preparazione. Intanto prova le <b>prove finali</b> delle sezioni che sai già, per conquistare i distintivi.</p>`;
    else
      consiglio = `<p>Ti consiglio di partire dalla sezione <a class="btn primario" href="#/sezione/${partenza}">${nome(partenza)} →</a></p><p class="hint">Comincia dalla teoria.${partenza > 1 ? ' Le sezioni prima di questa le sai già: puoi fare direttamente le loro prove finali per prendere i distintivi.' : ''}</p>`;

    el.innerHTML = `<div class="scheda test-risultato">
        <h3>Il tuo risultato</h3>
        <p><b>${livello}</b></p>
        ${consiglio}
        ${ripassa.length ? `<p>Rivedi bene anche: ${ripassa.map((n) => `<a href="#/teoria/${n}">${nome(n)}</a>`).join(', ')}.</p>` : ''}
        ${prima ? `<p class="hint">L'ultima volta (${prima.quando}) ti consigliavamo di partire dalla sezione ${prima.partenza}; ora dalla ${partenza}.${partenza > prima.partenza ? ' Hai fatto progressi! 🎉' : ''}</p>` : ''}
        <ul class="test-sezioni">${SEZIONI.filter((x) => !x.bloccata)
          .map((x) => `<li class="${stato(x.n)}"><span>${icona[stato(x.n)]}</span> ${nome(x.n)}</li>`)
          .join('')}</ul>
        <p class="hint">✅ la sai già · 🟡 da ripassare · ⬜ da scoprire · · non ci sei arrivato.<br>Non ti diciamo quali risposte erano giuste: così puoi rifare il test più avanti e vedere quanto sei migliorato.</p>
        <div class="row centro-row"><button class="btn" id="rifai">🔁 Rifai il test</button><a class="btn" href="#/">Torna al percorso</a></div>
      </div>`;
    el.querySelector('#rifai').onclick = () => paginaTest(el);
  }

  el.innerHTML = `<div class="scheda test-ingresso">
      <h3>🧪 Da dove parto?</h3>
      <p>Un piccolo test su tutto il percorso, dalle basi alle tecniche da esperti. Alla fine ti diciamo da quale sezione conviene partire e cosa ripassare.</p>
      <ul>
        <li>Se non sai una risposta, scegli <b>«${NON_SO}»</b>: tirare a indovinare falserebbe il consiglio.</li>
        <li>Non ti diciamo quali risposte sono giuste: così puoi rifarlo più avanti e vedere i progressi.</li>
        <li>Puoi fermarti quando vuoi. Ci vogliono una ventina di minuti.</li>
      </ul>
      <div class="row centro-row"><button class="btn primario grande-btn" id="via">Inizia il test</button><button class="btn" id="salta">Salta il test</button></div>
      <p class="hint centro">Puoi farlo quando vuoi dal pulsante «🧪 Da dove parto?» nella pagina iniziale.</p>
      ${
        ultimoTest()
          ? `<p class="centro"><button class="btn piccolo" id="azzera">🗑️ Azzera le risposte</button></p>
      <p class="hint centro" id="azzera-nota">Cancella i risultati dei test fatti finora su questo telefono: si riparte da capo, come la prima volta, anche con la proposta del test nella pagina iniziale. I progressi dei livelli restano.</p>`
          : ''
      }
    </div>`;
  el.querySelector('#via').onclick = () => mostra();
  const azzera = el.querySelector('#azzera');
  if (azzera)
    azzera.onclick = () => {
      // due tocchi: il primo chiede conferma (niente finestre del browser)
      if (!azzera.dataset.sicuro) {
        azzera.dataset.sicuro = '1';
        azzera.textContent = '⚠️ Sicuro? Tocca di nuovo per azzerare';
        return;
      }
      try {
        localStorage.removeItem(CHIAVE);
        localStorage.removeItem(RIMANDATO);
        localStorage.setItem(AZZERATO, '1');
      } catch (e) {}
      paginaTest(el);
      const n = el.querySelector('.test-ingresso');
      if (n) n.insertAdjacentHTML('afterbegin', '<div class="msg bene">✅ Risposte azzerate: il test riparte da capo.</div>');
    };
  el.querySelector('#salta').onclick = () => {
    rimandaTest();
    location.hash = '#/';
  };
}
