// Dati del percorso: le sezioni, i loro livelli e i prerequisiti.
// Per aggiungere o modificare una sezione basta cambiare questo file.
//
// Campi di una sezione:
//   n             numero della sezione
//   titolo, breve titolo e descrizione in una riga
//   eta           "lupetti" | "reparto" | "clan"   (fascia consigliata)
//   fermataLupetti  true sulla sezione dove si consiglia ai lupetti di fermarsi
//   prima         sezioni da completare prima (solo consiglio: non blocca)
//   bloccata      true per le sezioni speciali (21 Approfondimento, 22 Dal disegno alla carta reale)
//   laboratorio   true per la sezione dei livelli in lavorazione (la 90, vedi CONTRIBUTING.md, «Lavorare a livelli
//                 nuovi: il laboratorio»): si vede solo in modalità sviluppatore, mai ai ragazzi. Su develop è vuota:
//                 si riempie nei rami di lavoro.
//   apreCon       sezioni che sbloccano la sezione (solo se bloccata)
//   chiusa        testo che si vede finché la sezione speciale è bloccata
//   lezioni       (solo 19) lezioni: {id, titolo, teoria, richiede, livelli}; i loro livelli vengono aggiunti
//                 da soli all'elenco «livelli» della sezione
//   teoria        file della teoria in /teoria, o null se in preparazione
//   livelli       elenco di allenamenti (tipo "allenamento"), missioni (tipo "missione")
//                 e prova finale (tipo "prova")
//
// Campi di un livello:
//   id, titolo, tipo, durata (minuti), coppia (true = si gioca in due)
//   gioco         nome del modulo in js/livelli/ che gestisce il livello (registra da solo il risultato)
//   link          pagina esterna del gioco (facoltativo)
//   richiede      id di livelli o di lezioni, o "sN" (sezione N completata)

// Il prototipo del gioco resta disponibile come «gioco libero» dalla home
export const PROTOTIPO = 'prototipo/index.html';
// La missione speciale
export const SPECIALE = 'speciale/index.html';
// Il repository del progetto (pulsante in Info)
export const REPOSITORY = 'https://github.com/triangola-scout/triangola';

export const ETA = {
  lupetti: { nome: 'Dai lupetti in su', breve: '8+ anni' },
  reparto: { nome: 'Reparto', breve: '11–16 anni' },
  clan: { nome: 'Reparto avanzato, noviziato e clan', breve: '15+ anni' },
};

export const TUTTE_LE_SEZIONI = [
  {
    n: 1,
    titolo: 'Nord, sud, est, ovest',
    breve: 'Punti cardinali, rosa dei venti, il giro di 360°',
    eta: 'lupetti',
    prima: [],
    teoria: '01.html',
    livelli: [
      { id: '1.a1', tipo: 'allenamento', titolo: 'Dove sorge il sole?', durata: 5, gioco: '1-sole' },
      { id: '1.a2', tipo: 'allenamento', titolo: 'Da direzione a gradi', durata: 5, gioco: '1-gradi' },
      {
        id: '1.m1',
        tipo: 'missione',
        titolo: 'Il castello è a est: trovalo',
        durata: 10,
        coppia: true,
        gioco: '1-trova',
      },
      { id: '1.p', tipo: 'prova', titolo: 'Descrivi il paesaggio', durata: 10, coppia: true, gioco: '1-descrivi' },
    ],
  },
  {
    n: 2,
    titolo: 'Conosci la bussola',
    breve: 'Le parti della bussola e quando fidarsi',
    eta: 'lupetti',
    fermataLupetti: true,
    prima: [1],
    teoria: '02.html',
    livelli: [
      { id: '2.a1', tipo: 'allenamento', titolo: 'Le parti della bussola', durata: 5, gioco: '2-parti' },
      { id: '2.a2', tipo: 'allenamento', titolo: 'Ti fidi della bussola?', durata: 5, gioco: '2-fidi' },
      { id: '2.m1', tipo: 'missione', titolo: 'Indovina la parte', durata: 10, coppia: true, gioco: '2-indovina' },
      { id: '2.m2', tipo: 'missione', titolo: 'Mi fido o no?', durata: 10, coppia: true, gioco: '2-mifido' },
      { id: '2.m3', tipo: 'missione', titolo: 'Montiamo la bussola', durata: 10, coppia: true, gioco: '2-monta' },
      { id: '2.p', tipo: 'prova', titolo: 'Il patentino della bussola', durata: 10, gioco: '2-prova' },
    ],
  },
  {
    n: 3,
    titolo: 'Il nord senza bussola',
    breve: "Il sole, l'ombra, il bastone e la stella polare",
    eta: 'reparto',
    prima: [1],
    teoria: '03.html',
    livelli: [
      { id: '3.a1', tipo: 'allenamento', titolo: "Dov'è il nord? Il sole e l'ombra", durata: 5, gioco: '3-nord' },
      { id: '3.a2', tipo: 'allenamento', titolo: "L'ombra del bastone", durata: 5, gioco: '3-bastone' },
      { id: '3.a3', tipo: 'allenamento', titolo: 'Trova la stella polare', durata: 5, gioco: '3-polare' },
      { id: '3.m1', tipo: 'missione', titolo: 'Il castello, con il sole', durata: 10, coppia: true, gioco: '3-sole' },
      { id: '3.p', tipo: 'prova', titolo: 'Orientarsi senza bussola', durata: 10, gioco: '3-prova' },
    ],
  },
  {
    n: 4,
    titolo: 'Usare la bussola',
    breve: 'Come funziona, come si tiene, il rosso nella casa',
    eta: 'reparto',
    prima: [2],
    teoria: '04.html',
    livelli: [
      { id: '4.a1', tipo: 'allenamento', titolo: 'Girati verso…', durata: 5, gioco: '4-girati' },
      { id: '4.a2', tipo: 'allenamento', titolo: 'Che direzione è?', durata: 5, gioco: '4-direzione' },
      { id: '4.m1', tipo: 'missione', titolo: 'Il messaggio segreto', durata: 10, coppia: true, gioco: '4-messaggio' },
      {
        id: '4.m2',
        tipo: 'missione',
        titolo: 'Descrivi il paesaggio, con la bussola',
        durata: 10,
        coppia: true,
        gioco: '4-descrivi',
      },
      { id: '4.p', tipo: 'prova', titolo: 'La patente della bussola', durata: 10, gioco: '4-patente' },
    ],
  },
  {
    n: 5,
    titolo: "L'azimut",
    breve: 'Leggere un azimut e dirlo con tre cifre',
    eta: 'reparto',
    prima: [4],
    teoria: '05.html',
    livelli: [
      { id: '5.a1', tipo: 'allenamento', titolo: 'Leggi la ghiera', durata: 5, gioco: '5-ghiera' },
      { id: '5.a2', tipo: 'allenamento', titolo: 'Dalle lettere ai gradi', durata: 5, gioco: '5-lettere' },
      { id: '5.a3', tipo: 'allenamento', titolo: 'Punta e leggi', durata: 10, gioco: '5-punta' },
      { id: '5.m1', tipo: 'missione', titolo: 'Cosa vedi a 120°?', durata: 10, coppia: true, gioco: '5-cosavedi' },
      { id: '5.p', tipo: 'prova', titolo: 'Cinque rilevamenti precisi', durata: 10, gioco: '5-prova' },
    ],
  },
  {
    n: 6,
    titolo: 'La carta',
    breve: 'Simboli, scala, misurare distanze',
    eta: 'reparto',
    prima: [1],
    teoria: '06.html',
    livelli: [
      { id: '6.a1', tipo: 'allenamento', titolo: 'Riconosci i simboli', durata: 5, gioco: '6-simboli' },
      { id: '6.a3', tipo: 'allenamento', titolo: 'I punti cardinali sulla carta', durata: 5, gioco: '6-cardinali' },
      { id: '6.a2', calcoli: true, tipo: 'allenamento', titolo: 'Misura con la scala', durata: 10, gioco: '6-scala' },
      { id: '6.m1', calcoli: true, tipo: 'missione', titolo: 'Dettato di carta', durata: 10, coppia: true, gioco: '6-dettato' },
      {
        id: '6.p', calcoli: true,
        tipo: 'prova',
        titolo: 'Dettato con scala variabile',
        durata: 15,
        coppia: true,
        gioco: '6-variabile',
      },
    ],
  },
  {
    n: 7,
    titolo: 'Il reticolo',
    breve: 'In che quadretto sei? Lettere, numeri e direzioni sulla carta',
    eta: 'reparto',
    prima: [5, 6],
    teoria: '07.html',
    livelli: [
      { id: '7.a1', tipo: 'allenamento', titolo: 'Leggi il quadretto', durata: 5, gioco: '7-leggi' },
      { id: '7.a2', tipo: 'allenamento', titolo: "Cammina e di' dove sei", durata: 5, gioco: '7-cammina' },
      { id: '7.a3', tipo: 'allenamento', titolo: 'Da qui a là: direzione e azimut', durata: 5, gioco: '7-daquiala' },
      { id: '7.m1', tipo: 'missione', titolo: 'Battaglia topografica', durata: 15, coppia: true, gioco: '7-battaglia' },
      { id: '7.m2', tipo: 'missione', titolo: 'Il percorso dettato', durata: 10, coppia: true, gioco: '7-percorso' },
      { id: '7.p', tipo: 'prova', titolo: 'La patente del cartografo', durata: 10, gioco: '7-patente' },
    ],
  },
  {
    n: 8,
    titolo: 'Orientare la carta',
    breve: 'Orientare la carta con la bussola, la freccia del nord e la correzione degli angoli',
    eta: 'reparto',
    prima: [5, 6],
    teoria: '08.html',
    livelli: [
      {
        id: '8.a1', calcoli: true,
        tipo: 'allenamento',
        titolo: "Leggi la freccia e correggi l'angolo",
        durata: 5,
        gioco: '8-freccia',
      },
      {
        id: '8.a3',
        tipo: 'allenamento',
        titolo: 'I punti cardinali sulla carta girata',
        durata: 10,
        gioco: '8-cardinali',
      },
      { id: '8.a2', tipo: 'allenamento', titolo: 'Orienta la carta con la bussola', durata: 5, gioco: '8-orienta' },
      { id: '8.m1', tipo: 'missione', titolo: 'Il nord in alto', durata: 15, coppia: true, gioco: '8-nordalto' },
      { id: '8.m2', tipo: 'missione', titolo: 'La freccia ruotata', durata: 15, coppia: true, gioco: '8-ruotata' },
      {
        id: '8.m3',
        tipo: 'missione',
        titolo: 'Orienta la carta con un azimut',
        durata: 15,
        coppia: true,
        gioco: '8-amano',
      },
      {
        id: '8.p',
        tipo: 'prova',
        titolo: 'Alla bandiera senza errori di orientamento',
        durata: 15,
        coppia: true,
        gioco: '8-prova',
      },
    ],
  },
  {
    n: 9,
    titolo: "Marciare all'azimut",
    breve: 'Azimut e distanza, doppio passo, tornare indietro, aggirare gli ostacoli',
    eta: 'reparto',
    prima: [8],
    teoria: '09.html',
    livelli: [
      { id: '9.a1', calcoli: true, tipo: 'allenamento', titolo: 'Passi e metri', durata: 5, gioco: '9-passi' },
      {
        id: '9.a2', calcoli: true,
        tipo: 'allenamento',
        titolo: 'Torna indietro: il bianco nella casa',
        durata: 5,
        gioco: '9-indietro',
      },
      {
        id: '9.m1',
        tipo: 'missione',
        titolo: 'Partenza nota, percorso tra gli ostacoli',
        durata: 15,
        coppia: true,
        gioco: '9-ostacoli',
      },
      { id: '9.m2', tipo: 'missione', titolo: "Aggirare l'ostacolo", durata: 10, coppia: true, gioco: '9-aggira' },
      {
        id: '9.p',
        tipo: 'prova',
        titolo: 'Alla bandiera in 4 tratti, senza urti',
        durata: 15,
        coppia: true,
        gioco: '9-prova',
      },
    ],
  },
  {
    n: 10,
    titolo: 'Dove sono? La triangolazione',
    breve: "Il reciproco, intersezione inversa, triangolo d'errore",
    eta: 'reparto',
    prima: [8, 9],
    teoria: '10.html',
    livelli: [
      {
        id: '10.a1', calcoli: true,
        tipo: 'allenamento',
        titolo: 'Il reciproco: dal bianco nella casa ai numeri',
        durata: 5,
        gioco: '10-reciproco',
      },
      { id: '10.a2', tipo: 'allenamento', titolo: 'Traccia le rette', durata: 10, gioco: '10-rette' },
      { id: '10.m1', tipo: 'missione', titolo: 'Dove sono? Nord in alto', durata: 20, coppia: true, gioco: '10-facile' },
      {
        id: '10.m2',
        tipo: 'missione',
        titolo: 'Dove sono? Freccia ruotata',
        durata: 20,
        coppia: true,
        gioco: '10-ruotata',
      },
      { id: '10.p', tipo: 'prova', titolo: 'Dove sono? Errore sotto i 35 m', durata: 15, gioco: '10-prova' },
    ],
  },
  {
    n: 11,
    titolo: "Dov'è quella cosa? L'intersezione in avanti",
    breve: 'Trovare la bandiera da due posizioni',
    eta: 'reparto',
    prima: [10],
    teoria: '11.html',
    livelli: [
      { id: '11.a1', calcoli: true, tipo: 'allenamento', titolo: 'Quanto spostarsi?', durata: 5, gioco: '11-spostarsi' },
      { id: '11.m1', tipo: 'missione', titolo: 'Caccia alla bandiera', durata: 15, coppia: true, gioco: '11-caccia' },
      {
        id: '11.p',
        tipo: 'prova',
        titolo: 'La bandiera con due soli azimut, errore sotto i 25 m',
        durata: 15,
        coppia: true,
        gioco: '11-prova',
      },
    ],
  },
  {
    n: 12,
    titolo: 'Missione completa',
    breve: 'Tutto insieme: dove sono, carta ruotata, scala scritta, doppi passi',
    eta: 'reparto',
    prima: [8, 9, 10, 11],
    teoria: '12.html',
    livelli: [
      {
        id: '12.m1',
        tipo: 'missione',
        titolo: 'Missione completa breve',
        durata: 20,
        coppia: true,
        gioco: '12-missione',
      },
      { id: '12.m2', tipo: 'missione', titolo: 'Missione completa lunga', durata: 30, coppia: true, gioco: '12-lunga' },
      {
        id: '12.p',
        tipo: 'prova',
        titolo: 'Missione completa entro 30 minuti',
        durata: 30,
        coppia: true,
        gioco: '12-prova',
      },
    ],
  },
  {
    n: 13,
    titolo: "Le conoscenze dell'escursionista saggio",
    breve:
      'Camminare con la testa, oltre alla bussola: segnavia e cartelli, il pollice sulla carta, i punti di controllo, il punto di arresto, la carta in mano mentre cammini.',
    eta: 'reparto',
    prima: [8],
    teoria: '13.html',
    livelli: [
      { id: '13.a1', tipo: 'allenamento', titolo: 'Segnavia e cartelli', durata: 10, gioco: '13-segnavia' },
      { id: '13.a2', tipo: 'allenamento', titolo: 'Il pollice sulla carta', durata: 10, gioco: '13-pollice' },
      { id: '13.a3', tipo: 'allenamento', titolo: 'Spuntare i punti di controllo', durata: 10, gioco: '13-controllo' },
      { id: '13.a4', tipo: 'allenamento', titolo: 'Il punto di arresto', durata: 10, gioco: '13-arresto' },
      { id: '13.a5', tipo: 'allenamento', titolo: 'Cammina con la carta in mano', durata: 10, gioco: '13-cammina' },
      {
        id: '13.m1',
        tipo: 'missione',
        titolo: 'Carta in mano, voce al compagno',
        durata: 15,
        coppia: true,
        gioco: '13-guida',
      },
      { id: '13.p', tipo: 'prova', titolo: "La patente dell'escursionista saggio", durata: 10, gioco: '13-prova' },
    ],
  },
  {
    n: 14,
    titolo: "L'altimetria: le basi",
    breve: 'Le curve di livello: salire e scendere, dove è ripido, le quote, cime, valli e creste, il profilo',
    eta: 'reparto',
    prima: [6, 9],
    teoria: '14.html',
    livelli: [
      { id: '14.a1', tipo: 'allenamento', titolo: 'Le curve di livello', durata: 10, gioco: '14-curve', disegno: true },
      { id: '14.a2', tipo: 'allenamento', titolo: 'Le forme del terreno', durata: 10, gioco: '14-forme', disegno: true },
      { id: '14.a3', tipo: 'allenamento', titolo: 'Quale è il profilo giusto?', durata: 10, gioco: '14-profilo', disegno: true },
      { id: '14.m1', tipo: 'missione', titolo: 'Su e giù', durata: 15, coppia: true, gioco: '14-salita' },
      { id: '14.p', tipo: 'prova', titolo: "La patente dell'altimetria", durata: 10, gioco: '14-prova' },
    ],
  },
  {
    n: 15,
    titolo: 'Bussola e carta: le basi',
    breve: 'Al bivio con la carta, la bussola come goniometro, dalla carta al terreno e ritorno, la bussola lungo il sentiero: senza correzioni',
    eta: 'reparto',
    prima: [8],
    teoria: '15.html',
    livelli: [
      { id: '15.a1', tipo: 'allenamento', titolo: "L'azimut del sentiero", durata: 10, gioco: '15-azimut' },
      { id: '15.a2', tipo: 'allenamento', titolo: "Traccia l'azimut sulla carta", durata: 10, gioco: '15-perno' },
      { id: '15.a3', tipo: 'allenamento', titolo: 'Che cima è quella?', durata: 10, gioco: '15-cima' },
      { id: '15.a4', tipo: 'allenamento', titolo: 'Dalla carta al terreno', durata: 10, gioco: '15-terreno' },
      { id: '15.a5', tipo: 'allenamento', titolo: 'La bussola lungo il sentiero', durata: 10, gioco: '15-lungo' },
      { id: '15.m1', tipo: 'missione', titolo: 'Al bivio', durata: 15, coppia: true, gioco: '15-bivio' },
      { id: '15.p', tipo: 'prova', titolo: 'Una catena di bivi: al massimo un errore', durata: 20, coppia: true, gioco: '15-prova' },
    ],
  },
  {
    n: 16,
    titolo: 'I tre nord: declinazione e convergenza',
    breve: 'Nord vero, magnetico e della rete; lo schemino del margine; quando la correzione conta e come si fa',
    eta: 'clan',
    prima: [8],
    teoria: '16.html',
    livelli: [
      { id: '16.a1', tipo: 'allenamento', titolo: 'Quale nord?', durata: 5, gioco: '16-quale' },
      { id: '16.a5', tipo: 'allenamento', titolo: 'Accendi e spegni le righe', durata: 10, gioco: '16-accendi' },
      {
        id: '16.a2', calcoli: true,
        tipo: 'allenamento',
        titolo: 'Aggiungi o togli: dalla carta alla bussola e ritorno',
        durata: 10,
        gioco: '16-aggiungi',
      },
      { id: '16.a4', tipo: 'allenamento', titolo: 'Lo schemino del margine', durata: 10, gioco: '16-schemino' },
      { id: '16.a3', tipo: 'allenamento', titolo: 'Quando si può trascurare?', durata: 5, gioco: '16-trascurare' },
      {
        id: '16.m1', calcoli: true,
        tipo: 'missione',
        titolo: 'Alla bandiera con la declinazione',
        durata: 15,
        coppia: true,
        gioco: '16-missione',
      },
      {
        id: '16.p', calcoli: true,
        tipo: 'prova',
        titolo: 'Carta, bussola e declinazione: in 5 tratti',
        durata: 15,
        coppia: true,
        gioco: '16-prova',
      },
    ],
  },
  {
    n: 17,
    titolo: 'Tecniche con bussola e carta',
    breve:
      "La bussola sulla carta come goniometro: l'azimut del sentiero, tracciare un azimut, che cima è quella, dalla carta al terreno, la bussola lungo il sentiero; al bivio e che sentiero sto facendo?",
    eta: 'clan',
    prima: [8, 16],
    teoria: '17.html',
    livelli: [
      { id: '17.a1', tipo: 'allenamento', titolo: "L'azimut del sentiero", durata: 10, gioco: '17-azimut' },
      { id: '17.a7', tipo: 'allenamento', titolo: "Traccia l'azimut sulla carta", durata: 10, gioco: '17-perno' },
      { id: '17.a8', tipo: 'allenamento', titolo: 'Che cima è quella?', durata: 10, gioco: '17-cima' },
      { id: '17.a9', tipo: 'allenamento', titolo: 'Dalla carta al terreno', durata: 10, gioco: '17-terreno' },
      { id: '17.a2', tipo: 'allenamento', titolo: 'La bussola lungo il sentiero', durata: 10, gioco: '17-lungo' },
      { id: '17.m1', tipo: 'missione', titolo: 'Al bivio', durata: 15, coppia: true, gioco: '17-bivio' },
      {
        id: '17.m2',
        tipo: 'missione',
        titolo: 'Che sentiero sto facendo?',
        durata: 15,
        coppia: true,
        gioco: '17-sentiero',
      },
      {
        id: '17.p',
        tipo: 'prova',
        titolo: 'Una catena di bivi: al massimo un errore',
        durata: 20,
        coppia: true,
        gioco: '17-prova',
      },
    ],
  },
  {
    n: 18,
    titolo: 'Le coordinate',
    breve: 'Dire dove sei con i numeri: coordinate polari, chilometriche (UTM) e geografiche',
    eta: 'clan',
    prima: [7, 16],
    teoria: '18.html',
    livelli: [
      { id: '18.a1', calcoli: true, tipo: 'allenamento', titolo: 'Le coordinate polari', durata: 10, gioco: '18-polari' },
      {
        id: '18.a2', calcoli: true,
        tipo: 'allenamento',
        titolo: 'Le coordinate chilometriche',
        durata: 10,
        gioco: '18-chilometriche',
      },
      { id: '18.a3', tipo: 'allenamento', titolo: 'Le coordinate geografiche', durata: 10, gioco: '18-geografiche' },
      { id: '18.m1', calcoli: true, tipo: 'missione', titolo: 'Tre punti a 6 cifre', durata: 15, coppia: true, gioco: '18-messaggio' },
      {
        id: '18.m2', calcoli: true,
        tipo: 'missione',
        titolo: 'Sono qui: ti do le polari',
        durata: 15,
        coppia: true,
        gioco: '18-sonoqui',
      },
      { id: '18.p', calcoli: true, tipo: 'prova', titolo: 'La patente delle coordinate', durata: 15, gioco: '18-prova' },
    ],
  },
  {
    n: 19,
    titolo: 'Altimetria',
    breve: 'Quote, curve di livello, forme del terreno, profilo altimetrico',
    eta: 'clan',
    prima: [6, 9],
    teoria: '19.html',
    livelli: [
      { id: '19.a1', tipo: 'allenamento', titolo: 'Sali o scendi?', durata: 5, gioco: '19-sali', disegno: true },
      { id: '19.a3', tipo: 'allenamento', titolo: 'Le forme del terreno', durata: 5, gioco: '19-forme', disegno: true },
      {
        id: '19.a4',
        tipo: 'allenamento',
        titolo: 'Costruisci il profilo, punto per punto',
        durata: 10,
        gioco: '19-costruisci',
        disegno: true,
      },
      {
        id: '19.a2',
        tipo: 'allenamento',
        titolo: 'Quale è il profilo giusto?',
        durata: 10,
        gioco: '19-profilo',
        disegno: true,
      },
      { id: '19.a7', calcoli: true, tipo: 'allenamento', titolo: 'La quota di un punto tra due curve', durata: 10, gioco: '19-interpola', disegno: true },
      {
        id: '19.a5',
        tipo: 'allenamento',
        titolo: 'Abbina profilo e montagna',
        durata: 5,
        gioco: '19-abbina',
        disegno: true,
      },
      { id: '19.a6', tipo: 'allenamento', titolo: 'Trascina e abbina', durata: 5, gioco: '19-trascina', disegno: true },
      { id: '19.m1', tipo: 'missione', titolo: 'Marcia in salita', durata: 15, coppia: true, gioco: '19-salita' },
      { id: '19.m2', tipo: 'missione', titolo: 'In cima!', durata: 15, coppia: true, gioco: '19-cima' },
      {
        id: '19.p',
        tipo: 'prova',
        titolo: 'Missione con il rilievo: 6 tratti, al massimo 1 urto',
        durata: 20,
        coppia: true,
        gioco: '19-prova',
      },
    ],
  },
  {
    n: 20,
    titolo: 'Pendenze e distanza reale',
    breve: 'La pendenza in percentuale e in gradi; la distanza sulla carta e quella vera lungo il pendio',
    eta: 'clan',
    prima: [19],
    teoria: '20.html',
    livelli: [
      {
        id: '20.a1', calcoli: true,
        tipo: 'allenamento',
        titolo: 'Calcola la pendenza',
        durata: 10,
        gioco: '20-pendenza',
        disegno: true,
      },
      { id: '20.a2', calcoli: true, tipo: 'allenamento', titolo: 'Percentuale o gradi?', durata: 5, gioco: '20-gradi' },
      { id: '20.a3', calcoli: true, tipo: 'allenamento', titolo: 'Quanto è più lunga?', durata: 10, gioco: '20-reale' },
      { id: '20.a4', calcoli: true, tipo: 'allenamento', titolo: 'Quanto è ripido questo tratto?', durata: 10, gioco: '20-tratto' },
      { id: '20.m1', tipo: 'missione', titolo: 'Scegli il passaggio', durata: 15, coppia: true, gioco: '20-passaggio' },
      { id: '20.m2', calcoli: true, tipo: 'missione', titolo: 'Quanto è ripido qui?', durata: 15, coppia: true, gioco: '20-ripido' },
      {
        id: '20.p', calcoli: true,
        tipo: 'prova',
        titolo: 'Mai sopra il 30%: in 7 tratti',
        durata: 20,
        coppia: true,
        gioco: '20-prova',
      },
    ],
  },
  {
    n: 21,
    titolo: 'Sapere sempre dove sei',
    breve: 'Velocità media, tempo e strada fatta; una retta e un sentiero; quota e curve di livello',
    eta: 'clan',
    prima: [9, 10, 19],
    teoria: '21.html',
    livelli: [
      { id: '21.a1', calcoli: true, tipo: 'allenamento', titolo: 'La mia velocità', durata: 10, gioco: '21-velocita' },
      { id: '21.a2', calcoli: true, tipo: 'allenamento', titolo: 'Quanta strada ho fatto?', durata: 10, gioco: '21-strada' },
      { id: '21.m1', tipo: 'missione', titolo: 'Una retta e un sentiero', durata: 15, coppia: true, gioco: '21-dove' },
      {
        id: '21.m2',
        tipo: 'missione',
        titolo: 'Quota e curve di livello',
        durata: 15,
        coppia: true,
        gioco: '21-quota',
      },
      {
        id: '21.p',
        tipo: 'prova',
        titolo: 'Dove sono sul sentiero? Errore sotto i 35 m',
        durata: 20,
        coppia: true,
        gioco: '21-prova',
      },
    ],
  },
  {
    n: 22,
    titolo: 'Tecniche da esperti',
    breve: "Punto d'attacco, la strada più sicura, la nebbia",
    eta: 'clan',
    prima: [12, 20],
    teoria: '22.html',
    livelli: [
      {
        id: '22.m1',
        tipo: 'missione',
        titolo: 'La strada breve non è la più sicura',
        durata: 20,
        coppia: true,
        gioco: '22-breve',
      },
      { id: '22.m2', tipo: 'missione', titolo: 'Nebbia', durata: 20, coppia: true, gioco: '22-nebbia' },
      {
        id: '22.p',
        tipo: 'prova',
        titolo: 'Il traguardo nascosto: in 6 tratti',
        durata: 20,
        coppia: true,
        gioco: '22-prova',
      },
    ],
  },
  {
    n: 23,
    titolo: "Preparare un'uscita",
    breve: 'Sentieri e cartelli, curvimetro, salita e discesa, tappe, il pollice, tabella di marcia',
    eta: 'clan',
    prima: [12, 19, 21],
    teoria: '23.html',
    livelli: [
      { id: '23.a1', calcoli: true, tipo: 'allenamento', titolo: 'Calcola i tempi', durata: 10, gioco: '23-tempi' },
      { id: '23.a2', calcoli: true, tipo: 'allenamento', titolo: 'Misura il sentiero', durata: 10, gioco: '23-misura' },
      { id: '23.a3', calcoli: true, tipo: 'allenamento', titolo: 'Salita e discesa', durata: 10, gioco: '23-salita' },
      { id: '23.a4', tipo: 'allenamento', titolo: 'Tappe e bivi', durata: 10, gioco: '23-tappe' },
      { id: '23.a5', tipo: 'allenamento', titolo: 'Leggi il cartello', durata: 10, gioco: '23-cartello' },
      { id: '23.a6', tipo: 'allenamento', titolo: 'Segui con il pollice', durata: 10, gioco: '23-pollice' },
      { id: '23.a7', calcoli: true, tipo: 'allenamento', titolo: "Pianifica l'uscita", durata: 20, gioco: '23-pianifica' },
      {
        id: '23.m1', calcoli: true,
        tipo: 'missione',
        titolo: 'Prepara e percorri la tabella di marcia',
        durata: 30,
        coppia: true,
        gioco: '23-tabella',
      },
      {
        id: '23.p', calcoli: true,
        tipo: 'prova',
        titolo: 'Uscita a più tappe: al massimo 2 urti',
        durata: 30,
        coppia: true,
        gioco: '23-prova',
      },
    ],
  },
  {
    n: 24,
    titolo: 'Ritrovare il sentiero',
    breve: "Fermarsi, tornare all'ultimo punto sicuro, il corrimano, la mira di lato",
    eta: 'clan',
    prima: [17, 13, 21, 22],
    teoria: '24.html',
    livelli: [
      { id: '24.a1', tipo: 'allenamento', titolo: 'Prima di tutto fermati', durata: 5, gioco: '24-fermati' },
      { id: '24.a2', tipo: 'allenamento', titolo: "Torna all'ultimo punto sicuro", durata: 10, gioco: '24-indietro' },
      { id: '24.m1', tipo: 'missione', titolo: 'Il corrimano', durata: 15, coppia: true, gioco: '24-corrimano' },
      {
        id: '24.m2',
        tipo: 'missione',
        titolo: 'Mira di lato verso il sentiero',
        durata: 15,
        coppia: true,
        gioco: '24-mira',
      },
      {
        id: '24.p',
        tipo: 'prova',
        titolo: 'Ritrova il sentiero e arriva al rifugio: 8 tratti, 2 urti',
        durata: 20,
        coppia: true,
        gioco: '24-prova',
      },
    ],
  },
  {
    n: 25,
    titolo: 'Approfondimento',
    breve: 'Declinazione nel tempo e nord del reticolo, coordinate, UTM, datum, GPS e carta, ostacoli, mi sono perso, errori e interferenze',
    eta: 'clan',
    bloccata: true,
    apreCon: [12],
    prima: [12],
    teoria: null,
    chiusa:
      'Qui si va oltre il gioco: declinazione reale, coordinate geografiche, UTM, datum e GPS. È divisa in lezioni: ognuna, con la sua teoria, si sblocca a sua volta giocando.',
    // Le lezioni: ognuna è una piccola sezione, con la sua teoria e i suoi livelli.
    // richiede: "sN" (prova finale della sezione N) o l'id di un'altra lezione (completata).
    lezioni: [
      {
        id: '25.1',
        titolo: 'La declinazione nel tempo e il nord del reticolo',
        teoria: '25-1.html',
        richiede: ['s12', 's16'],
        livelli: [
          {
            id: '25.1.a1', calcoli: true,
            tipo: 'allenamento',
            titolo: 'La declinazione di oggi',
            durata: 10,
            gioco: '25-declinazione',
          },
          { id: '25.1.a2', tipo: 'allenamento', titolo: 'Tre nord sulla carta', durata: 10, gioco: '25-tre-nord' },
          { id: '25.1.a3', tipo: 'allenamento', titolo: 'La bussola con la vite', durata: 10, gioco: '25-vite' },
        ],
      },
      {
        id: '25.2',
        titolo: 'Coordinate geografiche',
        teoria: '25-2.html',
        richiede: ['s7', '25.1'],
        livelli: [
          { id: '25.2.a1', calcoli: true, tipo: 'allenamento', titolo: 'Gradi, primi e secondi', durata: 10, gioco: '25-gradi-primi' },
          { id: '25.2.a2', tipo: 'allenamento', titolo: 'Latitudine e longitudine', durata: 10, gioco: '25-latlon' },
        ],
      },
      {
        id: '25.3',
        titolo: 'Proiezioni cartografiche',
        teoria: '25-3.html',
        richiede: ['25.2'],
        livelli: [
          { id: '25.3.a1', tipo: 'allenamento', titolo: 'Dalla Terra al foglio', durata: 10, gioco: '25-proiezioni' },
        ],
      },
      {
        id: '25.4',
        titolo: 'Il reticolato chilometrico e le coordinate UTM',
        teoria: '25-4.html',
        richiede: ['25.3'],
        livelli: [
          { id: '25.4.a1', calcoli: true, tipo: 'allenamento', titolo: 'Leggi le coordinate UTM', durata: 10, gioco: '25-utm-leggi' },
          {
            id: '25.4.m1',
            tipo: 'missione',
            titolo: 'Ti mando le coordinate',
            durata: 15,
            coppia: true,
            gioco: '25-coordinate',
          },
        ],
      },
      {
        id: '25.5',
        titolo: 'Datum e sistemi di riferimento',
        teoria: '25-5.html',
        richiede: ['25.4'],
        livelli: [
          { id: '25.5.a1', tipo: 'allenamento', titolo: 'Che datum ha la mia carta?', durata: 10, gioco: '25-datum' },
        ],
      },
      {
        id: '25.6',
        titolo: 'GPS e carta',
        teoria: '25-6.html',
        richiede: ['25.5'],
        livelli: [
          { id: '25.6.a1', tipo: 'allenamento', titolo: 'Il GPS dice, la carta mostra', durata: 10, gioco: '25-gps' },
          {
            id: '25.6.m1',
            tipo: 'missione',
            titolo: 'Dal GPS alla bandiera',
            durata: 20,
            coppia: true,
            gioco: '25-gps-bandiera',
          },
        ],
      },
      {
        id: '25.7',
        titolo: "Aggirare gli ostacoli: punto di mira oltre l'ostacolo, triangolo dei 60°, ostacoli di sbieco",
        teoria: '25-7.html',
        richiede: ['s9'],
        livelli: [
          { id: '25.7.a1', tipo: 'allenamento', titolo: 'I conti per aggirare', durata: 10, gioco: '25-aggira-conti' },
          {
            id: '25.7.m1',
            tipo: 'missione',
            titolo: 'Il lago in mezzo',
            durata: 15,
            coppia: true,
            gioco: '25-aggira-missione',
          },
        ],
      },
      {
        id: '25.8',
        titolo: 'Mi sono perso: un caso completo, con la sicurezza',
        teoria: '25-8.html',
        richiede: ['s24'],
        livelli: [{ id: '25.8.a1', tipo: 'allenamento', titolo: 'Cosa fai adesso?', durata: 10, gioco: '25-perso' }],
      },
      {
        id: '25.9',
        titolo: 'Errori e interferenze: quanto sbagli e come te ne accorgi',
        teoria: '25-9.html',
        richiede: ['s17', '25.1'],
        livelli: [
          { id: '25.9.a1', tipo: 'allenamento', titolo: 'Quanto è grande la macchia?', durata: 10, gioco: '25-macchia' },
          { id: '25.9.a2', tipo: 'allenamento', titolo: 'Errori che si sommano', durata: 10, gioco: '25-sommano' },
          { id: '25.9.a3', tipo: 'allenamento', titolo: "L'ago impazzito", durata: 10, gioco: '25-ago' },
          { id: '25.9.a4', tipo: 'allenamento', titolo: 'Controlla la bussola', durata: 10, gioco: '25-controlla' },
          { id: '25.9.a5', tipo: 'allenamento', titolo: 'Che errore è?', durata: 10, gioco: '25-cheerrore' },
          { id: '25.9.m1', tipo: 'missione', titolo: "Il triangolo d'errore", durata: 20, coppia: true, gioco: '25-triangolo' },
        ],
      },
    ],
    livelli: [
      {
        id: '25.p',
        tipo: 'prova',
        titolo: 'Dal GPS alla carta',
        durata: 30,
        coppia: true,
        richiede: ['25.6'],
        gioco: '25-prova',
      },
    ],
  },
  {
    n: 26,
    titolo: 'Dal disegno alla carta reale',
    breve:
      'Le carte topografiche vere: legenda, scala, quote e forme, e le missioni già fatte, ma in un posto vero (la Marsica)',
    eta: 'clan',
    bloccata: true,
    apreCon: [12, 19],
    prima: [12, 19],
    teoria: '26.html',
    chiusa:
      'Qui si passa dai disegni del gioco a una carta topografica vera di un posto vero, la Marsica. Le carte si scaricano solo quando apri un livello che le usa.',
    livelli: [
      { id: '26.a1', tipo: 'allenamento', titolo: 'La legenda della carta reale', durata: 10, gioco: '26-legenda' },
      { id: '26.a2', tipo: 'allenamento', titolo: 'Dal disegno alla carta', durata: 10, gioco: '26-disegno' },
      { id: '26.a5', tipo: 'allenamento', titolo: 'Dalla carta al disegno', durata: 15, gioco: '26-semplifica' },
      { id: '26.a3', calcoli: true, tipo: 'allenamento', titolo: 'La scala vera', durata: 10, gioco: '26-scala' },
      { id: '26.a4', tipo: 'allenamento', titolo: 'Le quote vere', durata: 10, gioco: '26-quote' },
      { id: '26.a6', calcoli: true, tipo: 'allenamento', titolo: 'Misura il sentiero vero', durata: 10, gioco: '26-sentiero' },
      { id: '26.m1', tipo: 'missione', titolo: 'Orienta la carta reale', durata: 15, coppia: true },
      {
        id: '26.m2',
        tipo: 'missione',
        titolo: 'Triangolazione dal belvedere',
        durata: 20,
        coppia: true,
        gioco: '26-triangola',
      },
      { id: '26.m3', tipo: 'missione', titolo: 'Dove sono sul sentiero?', durata: 15, coppia: true },
      { id: '26.p', tipo: 'prova', titolo: "Un'uscita vera: dal parcheggio al traguardo", durata: 30, coppia: true },
    ],
  },
  // Laboratorio: livelli nuovi in lavorazione, che si vedono solo in modalità sviluppatore (CONTRIBUTING.md,
  // «Lavorare a livelli nuovi: il laboratorio»). SU develop RESTA VUOTO: ognuno lo riempie nel ramo del proprio
  // lavoro, e prima di unire la pull request i livelli si spostano al loro posto nel percorso (cambia l'id, non il
  // gioco).
  {
    n: 90,
    titolo: 'Laboratorio',
    breve: 'Livelli in lavorazione',
    descrizione: 'Livelli nuovi in prova: si vedono solo in modalità sviluppatore.',
    eta: 'reparto',
    prima: [],
    laboratorio: true,
    teoria: null,
    livelli: [],
  },
];

// Le sezioni «laboratorio» (in lavorazione) ci sono solo in modalità sviluppatore: per tutti gli altri è come se
// non esistessero (niente elenco, niente ricerca, niente link diretto ai loro livelli).
const SVILUPPO = (() => {
  try {
    return sessionStorage.getItem('triangola.sviluppo') === '1';
  } catch (e) {
    return false;
  }
})();
export const SEZIONI = TUTTE_LE_SEZIONI.filter((s) => !s.laboratorio || SVILUPPO);

export const TIPO = {
  allenamento: { nome: 'Allenamento', icona: '🎯' },
  missione: { nome: 'Missione', icona: '🧭' },
  prova: { nome: 'Prova finale', icona: '🏅' },
};

// Il nome «da ragazzi» di un livello, al posto del codice (4.a1): «Allenamento 1», «Missione 2», «Prova finale», come
// è scritto sotto il titolo nella pagina della sezione.
// Conta i livelli dello stesso tipo nella sezione, nell'ordine in cui compaiono.
export function nomeOrdinale(id) {
  for (const s of SEZIONI) {
    const l = s.livelli.find((x) => x.id === id);
    if (!l) continue;
    if (l.tipo === 'prova') return { s, l, nome: 'Prova finale' };
    const k = s.livelli.filter((x) => x.tipo === l.tipo).indexOf(l) + 1;
    return { s, l, k, nome: `${TIPO[l.tipo].nome} ${k}` };
  }
  return null;
}

// Le sezioni a lezioni (Approfondimento): i livelli delle lezioni entrano nell'elenco dei livelli della sezione,
// con i requisiti della loro lezione e il campo «lezione».
for (const s of TUTTE_LE_SEZIONI)
  if (s.lezioni)
    s.livelli = [
      ...s.lezioni.flatMap((lz) =>
        lz.livelli.map((l) => ({ ...l, lezione: lz.id, richiede: [...(lz.richiede || []), ...(l.richiede || [])] })),
      ),
      ...s.livelli,
    ];

export const sezione = (n) => SEZIONI.find((s) => s.n === Number(n));
export const lezione = (id) => SEZIONI.flatMap((s) => s.lezioni || []).find((lz) => lz.id === id);
