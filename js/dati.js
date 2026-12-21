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

export const SEZIONI = [
  {
    n: 1,
    titolo: 'Nord, sud, est, ovest',
    breve: 'Punti cardinali, rosa dei venti, il giro di 360°',
    eta: 'lupetti',
    prima: [],
    teoria: '01.html',
    livelli: [
      { id: '1.a1', tipo: 'allenamento', titolo: "Dov'è il nord? Il sole e l'ombra", durata: 5, gioco: '1-nord' },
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
    titolo: 'La bussola',
    breve: "Com'è fatta, come si tiene, le direzioni a lettere",
    eta: 'lupetti',
    fermataLupetti: true,
    prima: [1],
    teoria: '02.html',
    livelli: [
      { id: '2.a1', tipo: 'allenamento', titolo: 'Le parti della bussola', durata: 5, gioco: '2-parti' },
      { id: '2.a2', tipo: 'allenamento', titolo: 'Ti fidi della bussola?', durata: 5, gioco: '2-fidi' },
      { id: '2.a3', tipo: 'allenamento', titolo: 'Girati verso…', durata: 5, gioco: '2-girati' },
      { id: '2.a4', tipo: 'allenamento', titolo: 'Che direzione è?', durata: 5, gioco: '2-direzione' },
      { id: '2.m1', tipo: 'missione', titolo: 'Il messaggio segreto', durata: 10, coppia: true, gioco: '2-messaggio' },
      {
        id: '2.m2',
        tipo: 'missione',
        titolo: 'Descrivi il paesaggio, con la bussola',
        durata: 10,
        coppia: true,
        gioco: '2-descrivi',
      },
      { id: '2.p', tipo: 'prova', titolo: 'La patente della bussola', durata: 10, gioco: '2-patente' },
    ],
  },
  {
    n: 3,
    titolo: "L'azimut",
    breve: 'Leggere un azimut e dirlo con tre cifre',
    eta: 'reparto',
    prima: [2],
    teoria: '03.html',
    livelli: [
      { id: '3.a1', tipo: 'allenamento', titolo: 'Leggi la ghiera', durata: 5, gioco: '3-ghiera' },
      { id: '3.a2', tipo: 'allenamento', titolo: 'Dalle lettere ai gradi', durata: 5, gioco: '3-lettere' },
      { id: '3.a3', tipo: 'allenamento', titolo: 'Punta e leggi', durata: 10, gioco: '3-punta' },
      { id: '3.m1', tipo: 'missione', titolo: 'Cosa vedi a 120°?', durata: 10, coppia: true, gioco: '3-cosavedi' },
      { id: '3.p', tipo: 'prova', titolo: 'Cinque rilevamenti precisi', durata: 10, gioco: '3-prova' },
    ],
  },
  {
    n: 4,
    titolo: 'La carta',
    breve: 'Simboli, scala, misurare distanze',
    eta: 'reparto',
    prima: [1],
    teoria: '04.html',
    livelli: [
      { id: '4.a1', tipo: 'allenamento', titolo: 'Riconosci i simboli', durata: 5, gioco: '4-simboli' },
      { id: '4.a3', tipo: 'allenamento', titolo: 'I punti cardinali sulla carta', durata: 5, gioco: '4-cardinali' },
      { id: '4.a2', tipo: 'allenamento', titolo: 'Misura con la scala', durata: 10, gioco: '4-scala' },
      { id: '4.m1', tipo: 'missione', titolo: 'Dettato di carta', durata: 10, coppia: true, gioco: '4-dettato' },
      {
        id: '4.p',
        tipo: 'prova',
        titolo: 'Dettato con scala variabile',
        durata: 15,
        coppia: true,
        gioco: '4-variabile',
      },
    ],
  },
  {
    n: 5,
    titolo: 'Il reticolo',
    breve: 'In che quadretto sei? Lettere, numeri e direzioni sulla carta',
    eta: 'reparto',
    prima: [3, 4],
    teoria: '05.html',
    livelli: [
      { id: '5.a1', tipo: 'allenamento', titolo: 'Leggi il quadretto', durata: 5, gioco: '5-leggi' },
      { id: '5.a2', tipo: 'allenamento', titolo: "Cammina e di' dove sei", durata: 5, gioco: '5-cammina' },
      { id: '5.a3', tipo: 'allenamento', titolo: 'Da qui a là: direzione e azimut', durata: 5, gioco: '5-daquiala' },
      { id: '5.m1', tipo: 'missione', titolo: 'Battaglia topografica', durata: 15, coppia: true, gioco: '5-battaglia' },
      { id: '5.m2', tipo: 'missione', titolo: 'Il percorso dettato', durata: 10, coppia: true, gioco: '5-percorso' },
      { id: '5.p', tipo: 'prova', titolo: 'La patente del cartografo', durata: 10, gioco: '5-patente' },
    ],
  },
  {
    n: 6,
    titolo: 'Orientare la carta',
    breve: 'Orientare la carta con la bussola, la freccia del nord e la correzione degli angoli',
    eta: 'reparto',
    prima: [3, 4],
    teoria: '06.html',
    livelli: [
      {
        id: '6.a1',
        tipo: 'allenamento',
        titolo: "Leggi la freccia e correggi l'angolo",
        durata: 5,
        gioco: '6-freccia',
      },
      {
        id: '6.a3',
        tipo: 'allenamento',
        titolo: 'I punti cardinali sulla carta girata',
        durata: 10,
        gioco: '6-cardinali',
      },
      { id: '6.a2', tipo: 'allenamento', titolo: 'Orienta la carta con la bussola', durata: 5, gioco: '6-orienta' },
      { id: '6.m1', tipo: 'missione', titolo: 'Il nord in alto', durata: 15, coppia: true, gioco: '6-nordalto' },
      { id: '6.m2', tipo: 'missione', titolo: 'La freccia ruotata', durata: 15, coppia: true, gioco: '6-ruotata' },
      {
        id: '6.m3',
        tipo: 'missione',
        titolo: 'Orienta la carta con un azimut',
        durata: 15,
        coppia: true,
        gioco: '6-amano',
      },
      {
        id: '6.p',
        tipo: 'prova',
        titolo: 'Alla bandiera senza errori di orientamento',
        durata: 15,
        coppia: true,
        gioco: '6-prova',
      },
    ],
  },
  {
    n: 7,
    titolo: "Marciare all'azimut",
    breve: 'Azimut e distanza, doppio passo, tornare indietro, aggirare gli ostacoli',
    eta: 'reparto',
    prima: [6],
    teoria: '07.html',
    livelli: [
      { id: '7.a1', tipo: 'allenamento', titolo: 'Passi e metri', durata: 5, gioco: '7-passi' },
      {
        id: '7.a2',
        tipo: 'allenamento',
        titolo: 'Torna indietro: il bianco nella casa',
        durata: 5,
        gioco: '7-indietro',
      },
      {
        id: '7.m1',
        tipo: 'missione',
        titolo: 'Partenza nota, percorso tra gli ostacoli',
        durata: 15,
        coppia: true,
        gioco: '7-ostacoli',
      },
      { id: '7.m2', tipo: 'missione', titolo: "Aggirare l'ostacolo", durata: 10, coppia: true, gioco: '7-aggira' },
      {
        id: '7.p',
        tipo: 'prova',
        titolo: 'Alla bandiera in 4 tratti, senza urti',
        durata: 15,
        coppia: true,
        gioco: '7-prova',
      },
    ],
  },
  {
    n: 8,
    titolo: 'Dove sono? La triangolazione',
    breve: "Il reciproco, intersezione inversa, triangolo d'errore",
    eta: 'reparto',
    prima: [6, 7],
    teoria: '08.html',
    livelli: [
      {
        id: '8.a1',
        tipo: 'allenamento',
        titolo: 'Il reciproco: dal bianco nella casa ai numeri',
        durata: 5,
        gioco: '8-reciproco',
      },
      { id: '8.a2', tipo: 'allenamento', titolo: 'Traccia le rette', durata: 10, gioco: '8-rette' },
      { id: '8.m1', tipo: 'missione', titolo: 'Dove sono? Nord in alto', durata: 20, coppia: true, gioco: '8-facile' },
      {
        id: '8.m2',
        tipo: 'missione',
        titolo: 'Dove sono? Freccia ruotata',
        durata: 20,
        coppia: true,
        gioco: '8-ruotata',
      },
      { id: '8.p', tipo: 'prova', titolo: 'Dove sono? Errore sotto i 35 m', durata: 15, gioco: '8-prova' },
    ],
  },
  {
    n: 9,
    titolo: "Dov'è quella cosa? L'intersezione in avanti",
    breve: 'Trovare la bandiera da due posizioni',
    eta: 'reparto',
    prima: [8],
    teoria: '09.html',
    livelli: [
      { id: '9.a1', tipo: 'allenamento', titolo: 'Quanto spostarsi?', durata: 5, gioco: '9-spostarsi' },
      { id: '9.m1', tipo: 'missione', titolo: 'Caccia alla bandiera', durata: 15, coppia: true, gioco: '9-caccia' },
      {
        id: '9.p',
        tipo: 'prova',
        titolo: 'La bandiera con due soli azimut, errore sotto i 25 m',
        durata: 15,
        coppia: true,
        gioco: '9-prova',
      },
    ],
  },
  {
    n: 10,
    titolo: 'Missione completa',
    breve: 'Tutto insieme: dove sono, carta ruotata, scala scritta, doppi passi',
    eta: 'reparto',
    prima: [6, 7, 8, 9],
    teoria: '10.html',
    livelli: [
      {
        id: '10.m1',
        tipo: 'missione',
        titolo: 'Missione completa breve',
        durata: 20,
        coppia: true,
        gioco: '10-missione',
      },
      { id: '10.m2', tipo: 'missione', titolo: 'Missione completa lunga', durata: 30, coppia: true, gioco: '10-lunga' },
      {
        id: '10.p',
        tipo: 'prova',
        titolo: 'Missione completa entro 30 minuti',
        durata: 30,
        coppia: true,
        gioco: '10-prova',
      },
    ],
  },
  {
    n: 11,
    titolo: "Le conoscenze dell'escursionista saggio",
    breve:
      'Camminare con la testa, oltre alla bussola: segnavia e cartelli, il pollice sulla carta, i punti di controllo, il punto di arresto, la carta in mano mentre cammini.',
    eta: 'reparto',
    prima: [6],
    teoria: '11.html',
    livelli: [
      { id: '11.a1', tipo: 'allenamento', titolo: 'Segnavia e cartelli', durata: 10, gioco: '11-segnavia' },
      { id: '11.a2', tipo: 'allenamento', titolo: 'Il pollice sulla carta', durata: 10, gioco: '11-pollice' },
      { id: '11.a3', tipo: 'allenamento', titolo: 'Spuntare i punti di controllo', durata: 10, gioco: '11-controllo' },
      { id: '11.a4', tipo: 'allenamento', titolo: 'Il punto di arresto', durata: 10, gioco: '11-arresto' },
      { id: '11.a5', tipo: 'allenamento', titolo: 'Cammina con la carta in mano', durata: 10, gioco: '11-cammina' },
      {
        id: '11.m1',
        tipo: 'missione',
        titolo: 'Carta in mano, voce al compagno',
        durata: 15,
        coppia: true,
        gioco: '11-guida',
      },
      { id: '11.p', tipo: 'prova', titolo: "La patente dell'escursionista saggio", durata: 10, gioco: '11-prova' },
    ],
  },
  {
    n: 12,
    titolo: 'I tre nord: declinazione e convergenza',
    breve: 'Nord vero, magnetico e della rete; lo schemino del margine; quando la correzione conta e come si fa',
    eta: 'clan',
    prima: [6],
    teoria: '12.html',
    livelli: [
      { id: '12.a1', tipo: 'allenamento', titolo: 'Quale nord?', durata: 5, gioco: '12-quale' },
      { id: '12.a5', tipo: 'allenamento', titolo: 'Accendi e spegni le righe', durata: 10, gioco: '12-accendi' },
      {
        id: '12.a2',
        tipo: 'allenamento',
        titolo: 'Aggiungi o togli: dalla carta alla bussola e ritorno',
        durata: 10,
        gioco: '12-aggiungi',
      },
      { id: '12.a4', tipo: 'allenamento', titolo: 'Lo schemino del margine', durata: 10, gioco: '12-schemino' },
      { id: '12.a3', tipo: 'allenamento', titolo: 'Quando si può trascurare?', durata: 5, gioco: '12-trascurare' },
      {
        id: '12.m1',
        tipo: 'missione',
        titolo: 'Alla bandiera con la declinazione',
        durata: 15,
        coppia: true,
        gioco: '12-missione',
      },
      {
        id: '12.p',
        tipo: 'prova',
        titolo: 'Carta, bussola e declinazione: in 5 tratti',
        durata: 15,
        coppia: true,
        gioco: '12-prova',
      },
    ],
  },
  {
    n: 13,
    titolo: 'Tecniche con bussola e carta',
    breve:
      "La bussola sulla carta come goniometro: l'azimut del sentiero, tracciare un azimut, che cima è quella, dalla carta al terreno, la bussola lungo il sentiero; al bivio e che sentiero sto facendo?",
    eta: 'clan',
    prima: [6, 12],
    teoria: '13.html',
    livelli: [
      { id: '13.a1', tipo: 'allenamento', titolo: "L'azimut del sentiero", durata: 10, gioco: '13-azimut' },
      { id: '13.a7', tipo: 'allenamento', titolo: "Traccia l'azimut sulla carta", durata: 10, gioco: '13-perno' },
      { id: '13.a8', tipo: 'allenamento', titolo: 'Che cima è quella?', durata: 10, gioco: '13-cima' },
      { id: '13.a9', tipo: 'allenamento', titolo: 'Dalla carta al terreno', durata: 10, gioco: '13-terreno' },
      { id: '13.a2', tipo: 'allenamento', titolo: 'La bussola lungo il sentiero', durata: 10, gioco: '13-lungo' },
      { id: '13.m1', tipo: 'missione', titolo: 'Al bivio', durata: 15, coppia: true, gioco: '13-bivio' },
      {
        id: '13.m2',
        tipo: 'missione',
        titolo: 'Che sentiero sto facendo?',
        durata: 15,
        coppia: true,
        gioco: '13-sentiero',
      },
      {
        id: '13.p',
        tipo: 'prova',
        titolo: 'Una catena di bivi: al massimo un errore',
        durata: 20,
        coppia: true,
        gioco: '13-prova',
      },
    ],
  },
  {
    n: 14,
    titolo: 'Le coordinate',
    breve: 'Dire dove sei con i numeri: coordinate polari, chilometriche (UTM) e geografiche',
    eta: 'clan',
    prima: [5, 12],
    teoria: '14.html',
    livelli: [
      { id: '14.a1', tipo: 'allenamento', titolo: 'Le coordinate polari', durata: 10, gioco: '14-polari' },
      {
        id: '14.a2',
        tipo: 'allenamento',
        titolo: 'Le coordinate chilometriche',
        durata: 10,
        gioco: '14-chilometriche',
      },
      { id: '14.a3', tipo: 'allenamento', titolo: 'Le coordinate geografiche', durata: 10, gioco: '14-geografiche' },
      { id: '14.m1', tipo: 'missione', titolo: 'Tre punti a 6 cifre', durata: 15, coppia: true, gioco: '14-messaggio' },
      {
        id: '14.m2',
        tipo: 'missione',
        titolo: 'Sono qui: ti do le polari',
        durata: 15,
        coppia: true,
        gioco: '14-sonoqui',
      },
      { id: '14.p', tipo: 'prova', titolo: 'La patente delle coordinate', durata: 15, gioco: '14-prova' },
    ],
  },
  {
    n: 15,
    titolo: 'Altimetria',
    breve: 'Quote, curve di livello, forme del terreno, profilo altimetrico',
    eta: 'clan',
    prima: [4, 7],
    teoria: '15.html',
    livelli: [
      { id: '15.a1', tipo: 'allenamento', titolo: 'Sali o scendi?', durata: 5, gioco: '15-sali', disegno: true },
      { id: '15.a3', tipo: 'allenamento', titolo: 'Le forme del terreno', durata: 5, gioco: '15-forme', disegno: true },
      {
        id: '15.a4',
        tipo: 'allenamento',
        titolo: 'Costruisci il profilo, punto per punto',
        durata: 10,
        gioco: '15-costruisci',
        disegno: true,
      },
      {
        id: '15.a2',
        tipo: 'allenamento',
        titolo: 'Quale è il profilo giusto?',
        durata: 10,
        gioco: '15-profilo',
        disegno: true,
      },
      {
        id: '15.a5',
        tipo: 'allenamento',
        titolo: 'Abbina profilo e montagna',
        durata: 5,
        gioco: '15-abbina',
        disegno: true,
      },
      { id: '15.a6', tipo: 'allenamento', titolo: 'Trascina e abbina', durata: 5, gioco: '15-trascina', disegno: true },
      { id: '15.m1', tipo: 'missione', titolo: 'Marcia in salita', durata: 15, coppia: true, gioco: '15-salita' },
      { id: '15.m2', tipo: 'missione', titolo: 'In cima!', durata: 15, coppia: true, gioco: '15-cima' },
      {
        id: '15.p',
        tipo: 'prova',
        titolo: 'Missione con il rilievo: 6 tratti, al massimo 1 urto',
        durata: 20,
        coppia: true,
        gioco: '15-prova',
      },
    ],
  },
  {
    n: 16,
    titolo: 'Pendenze e distanza reale',
    breve: 'La pendenza in percentuale e in gradi; la distanza sulla carta e quella vera lungo il pendio',
    eta: 'clan',
    prima: [15],
    teoria: '16.html',
    livelli: [
      {
        id: '16.a1',
        tipo: 'allenamento',
        titolo: 'Calcola la pendenza',
        durata: 10,
        gioco: '16-pendenza',
        disegno: true,
      },
      { id: '16.a2', tipo: 'allenamento', titolo: 'Percentuale o gradi?', durata: 5, gioco: '16-gradi' },
      { id: '16.a3', tipo: 'allenamento', titolo: 'Quanto è più lunga?', durata: 10, gioco: '16-reale' },
      { id: '16.m1', tipo: 'missione', titolo: 'Scegli il passaggio', durata: 15, coppia: true, gioco: '16-passaggio' },
      {
        id: '16.p',
        tipo: 'prova',
        titolo: 'Mai sopra il 30%: in 7 tratti',
        durata: 20,
        coppia: true,
        gioco: '16-prova',
      },
    ],
  },
  {
    n: 17,
    titolo: 'Sapere sempre dove sei',
    breve: 'Velocità media, tempo e strada fatta; una retta e un sentiero; quota e curve di livello',
    eta: 'clan',
    prima: [7, 8, 15],
    teoria: '17.html',
    livelli: [
      { id: '17.a1', tipo: 'allenamento', titolo: 'La mia velocità', durata: 10, gioco: '17-velocita' },
      { id: '17.a2', tipo: 'allenamento', titolo: 'Quanta strada ho fatto?', durata: 10, gioco: '17-strada' },
      { id: '17.m1', tipo: 'missione', titolo: 'Una retta e un sentiero', durata: 15, coppia: true, gioco: '17-dove' },
      {
        id: '17.m2',
        tipo: 'missione',
        titolo: 'Quota e curve di livello',
        durata: 15,
        coppia: true,
        gioco: '17-quota',
      },
      {
        id: '17.p',
        tipo: 'prova',
        titolo: 'Dove sono sul sentiero? Errore sotto i 35 m',
        durata: 20,
        coppia: true,
        gioco: '17-prova',
      },
    ],
  },
  {
    n: 18,
    titolo: 'Tecniche da esperti',
    breve: "Punto d'attacco, la strada più sicura, la nebbia",
    eta: 'clan',
    prima: [10, 16],
    teoria: '18.html',
    livelli: [
      {
        id: '18.m1',
        tipo: 'missione',
        titolo: 'La strada breve non è la più sicura',
        durata: 20,
        coppia: true,
        gioco: '18-breve',
      },
      { id: '18.m2', tipo: 'missione', titolo: 'Nebbia', durata: 20, coppia: true, gioco: '18-nebbia' },
      {
        id: '18.p',
        tipo: 'prova',
        titolo: 'Il traguardo nascosto: in 6 tratti',
        durata: 20,
        coppia: true,
        gioco: '18-prova',
      },
    ],
  },
  {
    n: 19,
    titolo: "Preparare un'uscita",
    breve: 'Tabella di marcia, tempi di percorrenza, velocità media, alternative',
    eta: 'clan',
    prima: [10, 15, 17],
    teoria: '19.html',
    livelli: [
      { id: '19.a1', tipo: 'allenamento', titolo: 'Calcola i tempi', durata: 10, gioco: '19-tempi' },
      {
        id: '19.m1',
        tipo: 'missione',
        titolo: 'Prepara e percorri la tabella di marcia',
        durata: 30,
        coppia: true,
        gioco: '19-tabella',
      },
      {
        id: '19.p',
        tipo: 'prova',
        titolo: 'Uscita a più tappe: al massimo 2 urti',
        durata: 30,
        coppia: true,
        gioco: '19-prova',
      },
    ],
  },
  {
    n: 20,
    titolo: 'Ritrovare il sentiero',
    breve: "Fermarsi, tornare all'ultimo punto sicuro, il corrimano, la mira di lato",
    eta: 'clan',
    prima: [13, 11, 17, 18],
    teoria: '20.html',
    livelli: [
      { id: '20.a1', tipo: 'allenamento', titolo: 'Prima di tutto fermati', durata: 5, gioco: '20-fermati' },
      { id: '20.a2', tipo: 'allenamento', titolo: "Torna all'ultimo punto sicuro", durata: 10, gioco: '20-indietro' },
      { id: '20.m1', tipo: 'missione', titolo: 'Il corrimano', durata: 15, coppia: true, gioco: '20-corrimano' },
      {
        id: '20.m2',
        tipo: 'missione',
        titolo: 'Mira di lato verso il sentiero',
        durata: 15,
        coppia: true,
        gioco: '20-mira',
      },
      {
        id: '20.p',
        tipo: 'prova',
        titolo: 'Ritrova il sentiero e arriva al rifugio: 8 tratti, 2 urti',
        durata: 20,
        coppia: true,
        gioco: '20-prova',
      },
    ],
  },
  {
    n: 21,
    titolo: 'Approfondimento',
    breve: 'Declinazione nel tempo e nord del reticolo, coordinate, UTM, datum, GPS e carta, ostacoli, mi sono perso, errori e interferenze',
    eta: 'clan',
    bloccata: true,
    apreCon: [10],
    prima: [10],
    teoria: null,
    chiusa:
      'Qui si va oltre il gioco: declinazione reale, coordinate geografiche, UTM, datum e GPS. È divisa in lezioni: ognuna, con la sua teoria, si sblocca a sua volta giocando.',
    // Le lezioni: ognuna è una piccola sezione, con la sua teoria e i suoi livelli.
    // richiede: "sN" (prova finale della sezione N) o l'id di un'altra lezione (completata).
    lezioni: [
      {
        id: '21.1',
        titolo: 'La declinazione nel tempo e il nord del reticolo',
        teoria: '21-1.html',
        richiede: ['s10', 's12'],
        livelli: [
          {
            id: '21.1.a1',
            tipo: 'allenamento',
            titolo: 'La declinazione di oggi',
            durata: 10,
            gioco: '21-declinazione',
          },
          { id: '21.1.a2', tipo: 'allenamento', titolo: 'Tre nord sulla carta', durata: 10, gioco: '21-tre-nord' },
          { id: '21.1.a3', tipo: 'allenamento', titolo: 'La bussola con la vite', durata: 10, gioco: '21-vite' },
        ],
      },
      {
        id: '21.2',
        titolo: 'Coordinate geografiche',
        teoria: '21-2.html',
        richiede: ['s5', '21.1'],
        livelli: [
          { id: '21.2.a1', tipo: 'allenamento', titolo: 'Gradi, primi e secondi', durata: 10, gioco: '21-gradi-primi' },
          { id: '21.2.a2', tipo: 'allenamento', titolo: 'Latitudine e longitudine', durata: 10, gioco: '21-latlon' },
        ],
      },
      {
        id: '21.3',
        titolo: 'Proiezioni cartografiche',
        teoria: '21-3.html',
        richiede: ['21.2'],
        livelli: [
          { id: '21.3.a1', tipo: 'allenamento', titolo: 'Dalla Terra al foglio', durata: 10, gioco: '21-proiezioni' },
        ],
      },
      {
        id: '21.4',
        titolo: 'Il reticolato chilometrico e le coordinate UTM',
        teoria: '21-4.html',
        richiede: ['21.3'],
        livelli: [
          { id: '21.4.a1', tipo: 'allenamento', titolo: 'Leggi le coordinate UTM', durata: 10, gioco: '21-utm-leggi' },
          {
            id: '21.4.m1',
            tipo: 'missione',
            titolo: 'Ti mando le coordinate',
            durata: 15,
            coppia: true,
            gioco: '21-coordinate',
          },
        ],
      },
      {
        id: '21.5',
        titolo: 'Datum e sistemi di riferimento',
        teoria: '21-5.html',
        richiede: ['21.4'],
        livelli: [
          { id: '21.5.a1', tipo: 'allenamento', titolo: 'Che datum ha la mia carta?', durata: 10, gioco: '21-datum' },
        ],
      },
      {
        id: '21.6',
        titolo: 'GPS e carta',
        teoria: '21-6.html',
        richiede: ['21.5'],
        livelli: [
          { id: '21.6.a1', tipo: 'allenamento', titolo: 'Il GPS dice, la carta mostra', durata: 10, gioco: '21-gps' },
          {
            id: '21.6.m1',
            tipo: 'missione',
            titolo: 'Dal GPS alla bandiera',
            durata: 20,
            coppia: true,
            gioco: '21-gps-bandiera',
          },
        ],
      },
      {
        id: '21.7',
        titolo: "Aggirare gli ostacoli: punto di mira oltre l'ostacolo, triangolo dei 60°, ostacoli di sbieco",
        teoria: '21-7.html',
        richiede: ['s7'],
        livelli: [
          { id: '21.7.a1', tipo: 'allenamento', titolo: 'I conti per aggirare', durata: 10, gioco: '21-aggira-conti' },
          {
            id: '21.7.m1',
            tipo: 'missione',
            titolo: 'Il lago in mezzo',
            durata: 15,
            coppia: true,
            gioco: '21-aggira-missione',
          },
        ],
      },
      {
        id: '21.8',
        titolo: 'Mi sono perso: un caso completo, con la sicurezza',
        teoria: '21-8.html',
        richiede: ['s20'],
        livelli: [{ id: '21.8.a1', tipo: 'allenamento', titolo: 'Cosa fai adesso?', durata: 10, gioco: '21-perso' }],
      },
      {
        id: '21.9',
        titolo: 'Errori e interferenze: quanto sbagli e come te ne accorgi',
        teoria: '21-9.html',
        richiede: ['s13', '21.1'],
        livelli: [
          { id: '21.9.a1', tipo: 'allenamento', titolo: 'Quanto è grande la macchia?', durata: 10, gioco: '21-macchia' },
          { id: '21.9.a2', tipo: 'allenamento', titolo: 'Errori che si sommano', durata: 10, gioco: '21-sommano' },
          { id: '21.9.a3', tipo: 'allenamento', titolo: "L'ago impazzito", durata: 10, gioco: '21-ago' },
          { id: '21.9.a4', tipo: 'allenamento', titolo: 'Controlla la bussola', durata: 10, gioco: '21-controlla' },
          { id: '21.9.a5', tipo: 'allenamento', titolo: 'Che errore è?', durata: 10, gioco: '21-cheerrore' },
          { id: '21.9.m1', tipo: 'missione', titolo: "Il triangolo d'errore", durata: 20, coppia: true, gioco: '21-triangolo' },
        ],
      },
    ],
    livelli: [
      {
        id: '21.p',
        tipo: 'prova',
        titolo: 'Dal GPS alla carta',
        durata: 30,
        coppia: true,
        richiede: ['21.6'],
        gioco: '21-prova',
      },
    ],
  },
  {
    n: 22,
    titolo: 'Dal disegno alla carta reale',
    breve:
      'Le carte topografiche vere: legenda, scala, quote e forme, e le missioni già fatte, ma in un posto vero (la Marsica)',
    eta: 'clan',
    bloccata: true,
    apreCon: [10, 15],
    prima: [10, 15],
    teoria: '22.html',
    chiusa:
      'Qui si passa dai disegni del gioco a una carta topografica vera di un posto vero, la Marsica. Le carte si scaricano solo quando apri un livello che le usa.',
    livelli: [
      { id: '22.a1', tipo: 'allenamento', titolo: 'La legenda della carta reale', durata: 10, gioco: '22-legenda' },
      { id: '22.a2', tipo: 'allenamento', titolo: 'Dal disegno alla carta', durata: 10, gioco: '22-disegno' },
      { id: '22.a5', tipo: 'allenamento', titolo: 'Dalla carta al disegno', durata: 15, gioco: '22-semplifica' },
      { id: '22.a3', tipo: 'allenamento', titolo: 'La scala vera', durata: 10, gioco: '22-scala' },
      { id: '22.a4', tipo: 'allenamento', titolo: 'Le quote vere', durata: 10, gioco: '22-quote' },
      { id: '22.m1', tipo: 'missione', titolo: 'Orienta la carta reale', durata: 15, coppia: true },
      {
        id: '22.m2',
        tipo: 'missione',
        titolo: 'Triangolazione dal belvedere',
        durata: 20,
        coppia: true,
        gioco: '22-triangola',
      },
      { id: '22.m3', tipo: 'missione', titolo: 'Dove sono sul sentiero?', durata: 15, coppia: true },
      { id: '22.p', tipo: 'prova', titolo: "Un'uscita vera: dal parcheggio al traguardo", durata: 30, coppia: true },
    ],
  },
];

export const TIPO = {
  allenamento: { nome: 'Allenamento', icona: '🎯' },
  missione: { nome: 'Missione', icona: '🧭' },
  prova: { nome: 'Prova finale', icona: '🏅' },
};

// Le sezioni a lezioni (Approfondimento): i livelli delle lezioni entrano nell'elenco dei livelli della sezione,
// con i requisiti della loro lezione e il campo «lezione».
for (const s of SEZIONI)
  if (s.lezioni)
    s.livelli = [
      ...s.lezioni.flatMap((lz) =>
        lz.livelli.map((l) => ({ ...l, lezione: lz.id, richiede: [...(lz.richiede || []), ...(l.richiede || [])] })),
      ),
      ...s.livelli,
    ];

export const sezione = (n) => SEZIONI.find((s) => s.n === Number(n));
export const lezione = (id) => SEZIONI.flatMap((s) => s.lezioni || []).find((lz) => lz.id === id);
