# 🧭 Triangola!

Gioco cooperativo per imparare l'orientamento con carta e bussola, pensato per gli scout dai lupetti al clan.

Si gioca **in coppia**: un **navigatore** ha la carta con gli ostacoli e i punti di riferimento, un **esploratore** è sul terreno con la sola bussola. Comunicando azimut e distanze, devono trovare dove si trova l'esploratore, dov'è il traguardo e la strada per arrivarci.

Il percorso è diviso in **24 sezioni a difficoltà crescente**, più due sezioni speciali che si sbloccano giocando: l'Approfondimento e il passaggio alle carte vere. Ognuna si apre con una pagina di teoria e continua con allenamenti da soli, missioni in coppia e una prova finale che assegna il distintivo.

| Fascia                                   | Sezioni                                                                                                                                                                                                                                                                                                                                                                         |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dai lupetti in su                        | 1 · Nord, sud, est, ovest — 2 · Conosci la bussola (fermata consigliata per i lupetti)                                                                                                                                                                                                                                                                                          |
| Reparto                                  | 3 · Il nord senza bussola — 4 · Usare la bussola — 5 · L'azimut — 6 · La carta — 7 · Il reticolo — 8 · Orientare la carta — 9 · Marciare all'azimut — 10 · Dove sono? La triangolazione — 11 · Dov'è quella cosa? L'intersezione in avanti — 12 · Missione completa — 13 · Le conoscenze dell'escursionista saggio — 14 · L'altimetria: le basi — 15 · Bussola e carta: le basi |
| Reparto avanzato, noviziato e clan       | 16 · I tre nord: declinazione e convergenza — 17 · Tecniche con bussola e carta — 18 · Le coordinate — 19 · Altimetria — 20 · Pendenze e distanza reale — 21 · Sapere sempre dove sei — 22 · Tecniche da esperti — 23 · Preparare un'uscita — 24 · Ritrovare il sentiero                                                                                                        |
| Sezioni speciali (si sbloccano giocando) | 25 · Approfondimento: declinazione nel tempo, coordinate, UTM, datum, GPS, ostacoli avanzati, errori, «Mi sono perso» — 26 · Dal disegno alla carta reale: le carte topografiche vere, a partire dalla Marsica                                                                                                                                                                  |

## Principi

- Tutto aperto, tranne le sezioni speciali 23 (Approfondimento) e 20 (Dal disegno alla carta reale): se si salta avanti, il sito avvisa cosa conviene fare prima.
- Nessun account e nessun server: i progressi restano sul dispositivo di chi gioca.
- Funziona nel browser, anche offline (PWA installabile).
- Teoria breve e concreta: quanto basta per giocare e per uscire davvero con carta e bussola.

## Stato

Versione **0.24.5**.

- **Sezione capi**: Una sezione dedicata interamente ai capi, a programmare e verificare i percorsi di apprendimento dei ragazzi.

- **Sezione 1 giocabile**: teoria, due allenamenti da soli («Dov'è il nord?», «Da direzione a gradi»), una missione in coppia («Il castello è a est: trovalo») e la prova finale («Descrivi il paesaggio»). I risultati e le stelline si registrano da soli. Nei giochi in coppia il risultato si conferma con un **codice risultato** che uno dei due dice all'altro.
- **Sezione 2 giocabile** («La bussola»): teoria, quattro allenamenti da soli, due missioni in coppia («Il messaggio segreto», «Descrivi il paesaggio, con la bussola») e la prova finale («La patente della bussola»). Nel panorama non c'è il nastro delle direzioni: si usa la bussola disegnata, con la ghiera che gira.
- **Sezioni 3 e 4 giocabili** («L'azimut» e «La carta»): bussola con la ghiera in gradi e la lente, carte topografiche con simboli, scala e righello, i punti cardinali sulla carta; nella prova finale scale diverse per tutti e due e il righello solo in centimetri.
- **Sezione 5 giocabile** («Il reticolo»): carte a quadretti con lettere e numeri, battaglia topografica e percorso dettato.
- **Sezioni 6, 7 e 8 giocabili** («Orientare la carta», «Marciare all'azimut», «Dove sono?»): campo con ostacoli, goniometro e rette per il navigatore, marcia all'azimut per l'esploratore. Nella 6 anche i punti cardinali sulla carta girata e la missione «Orienta la carta con un azimut» (carta senza freccia del nord).
- **Sezioni 9 e 10 giocabili** («Dov'è quella cosa? L'intersezione in avanti», «Missione completa»): la caccia alla bandiera con due rilievi, e la missione con tutto insieme (partenza sconosciuta, freccia ruotata, carta con la scala, doppi passi, prova a tempo).
- **Sezione 11 giocabile** («Le conoscenze dell'escursionista saggio»): segnavia e cartelli, il pollice sulla carta, spuntare i punti di controllo, il punto di arresto e la simulazione «Cammina con la carta in mano» (si orienta la carta girando il polso, anche con il telefono vero; le righe blu sono le linee del nord magnetico, come sulle carte da orienteering); la missione in coppia «Carta in mano, voce al compagno» e la prova finale a quiz «La patente dell'escursionista saggio».
- **Sezioni 12 e 13 giocabili, le basi per il reparto** («L'altimetria: le basi», «Bussola e carta: le basi»): le curve di livello (salire e scendere, ripido, quote, cima, valle, cresta e colle, il profilo) con la missione «Su e giù»; al bivio con la carta, la bussola come goniometro, «Che cima è quella?», «Dalla carta al terreno» e la bussola lungo il sentiero, **senza declinazione né convergenza** (un nord solo, ma la cartina può essere disegnata con la freccia girata di X, come nelle sezioni 6–10), con la missione «Al bivio» e la prova «Una catena di bivi». Con queste il percorso del reparto è completo.
- **Sezioni 14 e 15 giocabili** («I tre nord: declinazione e convergenza», «Tecniche con bussola e carta»): nord della rete, nord vero e nord magnetico, la convergenza e lo **schemino del margine** con l'angolo rete–magnetico, e una carta con le righe da accendere e spegnere (reticolo, meridiani, linee magnetiche; anche un fuso intero visto da lontano); al bivio con l'azimut del sentiero o con la bussola lungo il sentiero; che sentiero sto facendo? La bussola come goniometro per tracciare un azimut sulla carta, «Che cima è quella?» (dal panorama alla carta) e «Dalla carta al terreno» (il contrario). Ogni esercizio va dal più facile (niente da correggere) all'angolo rete–magnetico scritto, fino allo schemino da leggere. Con queste il percorso del reparto è completo.
- **Carte disegnate e carte vere**: fino alla sezione 10 ci sono anche cartine disegnate con la freccia del nord girata di molto; dalla 11 le carte sono come quelle vere (nelle basi della 12 e della 13 senza correzioni), con il nord in alto e il reticolo girato di pochi gradi (la convergenza). Colori uguali in tutti i disegni: blu il reticolo, rosso ★ il nord vero, viola tratteggiato il nord magnetico.
- **Test d'ingresso** «Da dove parto?»: consiglia da quale sezione partire, senza mai dire le risposte giuste (così si può rifare).
- **Sezione 16 giocabile** («Le coordinate», per reparto avanzato, noviziato e clan): coordinate polari (azimut e distanza da un punto noto), chilometriche UTM (4 e 6 cifre, il romer) e geografiche (gradi, primi e secondi o decimali); due missioni in coppia («Tre punti a 6 cifre», «Sono qui: ti do le polari») e la prova finale a quiz «La patente delle coordinate».
- **Sezioni 17–22 giocabili** («Altimetria», «Pendenze e distanza reale», «Sapere sempre dove sei», «Tecniche da esperti», «Preparare un'uscita», «Ritrovare il sentiero»): curve di livello, forme del terreno e profilo altimetrico, pendenza e distanza reale, velocità media e un solo azimut su un sentiero, punto d'attacco e nebbia, tabella di marcia, corrimano e mira di lato. Tutto il percorso delle 22 sezioni è giocabile.
- **Sezione speciale 23 «Approfondimento»**, a lezioni: nove lezioni (declinazione nel tempo e bussola con la vite della declinazione, gradi e coordinate, proiezioni, UTM, datum, GPS, ostacoli avanzati, «Mi sono perso», errori e interferenze), ognuna con la sua teoria e i suoi livelli, che si sbloccano giocando; le missioni «Ti mando le coordinate», «Dal GPS alla bandiera», «Il lago in mezzo» e la prova finale «Dal GPS alla carta».
- **Sezione speciale 24 «Dal disegno alla carta reale»**: si sblocca con le prove finali delle sezioni 10 e 17. Le carte vere sono **immagini** (si parte dalla Marsica), descritte in `js/carte.js`, e **non si scaricano con il sito**: solo quando si apre un livello che le usa, e per ognuna si sceglie se tenerla offline. Come aggiungere una carta: [carte/LEGGIMI.md](carte/LEGGIMI.md). Ci sono gli allenamenti (legenda, dal disegno alla carta e dalla carta al disegno, scala, quote) e la missione «Triangolazione dal belvedere»; mancano ancora le carte vere per tutti i livelli, due missioni e la prova finale.
- **Strumenti 🧰** nell'intestazione:
  - in finestre flottanti: calcolatrice, scala, tempi di percorrenza, il mio passo, azimut (reciproco e declinazione), pendenza;
  - a pagina intera: la **Bussola da carta** per le carte di carta vere, con la fotocamera o appoggiando il telefono, anche con i TIFF ([guida](guide/bussola-da-carta.html)); la **tabella di marcia** e il **profilo altimetrico**, da stampare; il **Diario dei tratti** (cosa hai fatto davvero, dove sei, come tornare indietro); **Dove sono**, la posizione del GPS in coordinate UTM; l'**Altimetro**, la quota dal GPS con la taratura a una quota nota e la media di più letture; la **declinazione magnetica** per un posto e un giorno, con il World Magnetic Model 2025;
  - nei livelli c'è solo la calcolatrice. Nei livelli dove serve c'è il **righello a pezzi** (per misurare lungo un sentiero che curva).
- **Profilo ↔ simbolo** (sezione 17): montagne disegnate dal codice, viste di lato e dall'alto con le curve di livello; i **trattini di pendenza** compaiono da soli dove non è chiaro se si sale o si scende.
- Il primo **prototipo** del gioco (cartella `prototipo/`) è nella home come «Gioco libero».
- La **missione speciale «Sopravvivi!»** (cartella `speciale/`, con i lupi) è in lavorazione: nella home c'è ma per ora è chiusa.
- **Novità della versione**: la pastiglia «✨ Novità» nella pagina iniziale (con un pallino finché non la apri) apre la pagina con i livelli nuovi o rifatti (toccandoli si va alla sezione) e le altre novità.

### Novità della 0.24.5

- **In collaborazione con il Settore Competenze AGESCI**: in fondo a ogni pagina, la frase e il logo del Settore.
- **Curvimetro come il righello**: nei livelli che misurano i sentieri i punti si trascinano per correggerli e si aggiungono in mezzo trascinando la linea, come con il righello a pezzi. Nella sezione 20 lo strumento si chiama ancora «righello»; dalla 23 prende il nome di **curvimetro**, e la teoria spiega com'è fatto e perché, nella realtà, è più comodo del righello.
- Anche **«Misura il sentiero vero»** (sezione 26) ha i punti trascinabili; il limite del curvimetro (sentieri che tornano vicino a sé stessi) è spiegato.
- **Carte vere**: due sole scelte, mai fisse: **online** o **sul telefono**. Il livello lo chiede ogni volta che la carta non è sul telefono, e in ℹ️ Info si passa dall'una all'altra quando si vuole; una carta tolta si riscarica sempre.
- **Missione e prova finale della sezione 23**: nella tabella di marcia **salita e discesa separate**, come dice la teoria, e una scheda per tappa che sul telefono sta tutta nello schermo.
- **«Segui con il pollice»**: si dice chiaramente che il punto si stima a occhio; quando si cammina «per minuti» la frase dice se si sale o si scende e c'è il riquadro con la regola dei tempi.

### Novità della 0.24.4

- **Nuovo logo nella testata**: la bussola e il nome «Triangola!», con la «i» fatta dall'ago. È un disegno unico (`assets/logo.svg`), uguale a quello dei volantini e dei post.

### Novità della 0.24.3

- **Logo nella testata**: la «i» di Triangola è l'ago della bussola (nord rosso in alto) e il «!» è arancione. Solo nella testata; altrove il nome resta scritto semplice.

### Novità della 0.24.1

- **Sullo sfondo**: una grande bussola di carta disegnata a mano, un po' storta, con il tratto marrone trasparente delle isoipse. L'ago rosso oscilla piano di continuo, e sotto due sentieri tratteggiati si disegnano da destra a sinistra, ogni volta con un percorso diverso, con le tappe che compaiono lungo la strada (rifugi, fonti, vette, e una X per la meta), qualche appunto a matita con i conti da carta e una freccia del nord che oscilla piano. Per ora c'è su tutte le pagine, anche nei livelli, per provarlo. Con «riduci movimento» resta ferma.

### Novità della 0.24.0

- **Un po' di movimento**:
  - il distintivo conquistato entra con un rimbalzo e un lampo di luce;
  - a fine livello le stelle si accendono una dopo l'altra;
  - una risposta giusta fa un piccolo lampo verde, una sbagliata uno scossone;
  - nella pagina iniziale i tre passi entrano uno dopo l'altro, la barra di «Continua» si riempie e il numero dei distintivi conta fino al totale;
  - tra una pagina e l'altra c'è una dissolvenza brevissima.
- **La bussola resta ferma come prima**, super reattiva, per imparare.
- **Chi ha attivato «riduci movimento»** nelle impostazioni del telefono vede tutto fermo.

### Novità della 0.23.3

- **I livelli hanno un nome che si capisce**: nella pagina della sezione, sotto il titolo, c'è «Allenamento 1», «Allenamento 2», «Missione 1», «Prova finale».
- **Presentazione dei capi**: accanto al QR, l'avviso per chi entra a mano dice «sezione 5 → Missione 1 «Cosa vedi a 120°?»», con il codice partita se c'è.
- **Ricerca**: scrivendo il codice di un livello (per esempio 4.a1) lo trovi per primo; funziona anche «5 missione 1».
- **Per i capi**: il promemoria «Prima della riunione» con la ✕ si riduce a un bottoncino accanto a «Presenta» e da lì si riapre.
- **🏅 I miei distintivi**: una pagina con i distintivi presi e quelli da prendere, da mostrare al capo.
- **«✓ pronta anche senza rete»** in fondo alla pagina quando Triangola! è salvata sul telefono.
- **Per i capi**: scritto chiaro che le attività restano solo sul telefono e si condividono solo con il link.

### Novità della 0.23.2

- Pagina iniziale: il terzo passo ora dice «Si parlano e trovano la strada» (prima «e la trovano» non diceva cosa).

### Novità della 0.23.1

- **«Continua» riparte dall'ultimo livello che hai giocato**: se non l'hai finito si riparte da quello, se l'hai finito dal prossimo della stessa sezione, se hai superato la prova finale dalla prima sezione non finita dopo.
- **Le sezioni lasciate indietro non si perdono**: se salti avanti (per esempio prendi i distintivi della 1 e della 4), sotto «Continua» compare «💡 Ti manca ancora la sezione 2», con il link.

### Novità della 0.21.1

- **La nostra regola dei tempi** (🧰 Strumenti → 🚶): ogni gruppo scrive la sua regola (minuti per km, per 100 m di salita, per 100 m di discesa), parte da un modello o la calcola dai tempi di un'uscita fatta (anche dal Diario dei tratti). La usano la tabella di marcia, il diario e il calcolo dei tempi; nei livelli resta la regola del gioco.

### Novità della 0.21.0

- **Preparare un'uscita sulla carta** (sezione 23): una carta escursionistica con i **sentieri numerati e con il nome**, i cartelli ai bivi, curve di livello ogni 25 m. Sei allenamenti nuovi: «Misura il sentiero» (curvimetro), «Salita e discesa», «Tappe e bivi», «Leggi il cartello», «Segui con il pollice» e «Pianifica l'uscita» (percorso, tabella di marcia e vincoli). Le carte si trascinano, si ingrandiscono e vanno a schermo intero.
- **Gli strumenti più visibili**: un riquadro nella pagina iniziale dice cosa c'è nella cassetta 🧰, e nei livelli con dei conti c'è un promemoria della calcolatrice.
- **Pendenze** (sezione 20): «Quanto è ripido questo tratto?» e la missione «Quanto è ripido qui?» (il navigatore con la carta, l'esploratore con l'altimetro). La calcolatrice ha **tan e tan⁻¹**.
- Corretto il panorama dell'esploratore che sbordava a destra sul telefono (dalla sezione 5): i pulsanti per girarsi ora stanno su due file.
- Sezione 26: «Misura il sentiero vero», pronto per quando una carta vera avrà i sentieri disegnati (nuovo strumento «🥾 Traccia un sentiero» nella pagina dei punti).

### Novità della 0.20.2

- «I punti cardinali sulla carta girata» (sezione 8): la rosa dei venti parte al centro con la N in alto (allinearla tocca a te), si trascina davvero con il dito, e si può nascondere. Nelle domande in cui si tocca la carta ci sono due modi: «✋ Sposta la rosa» e «👆 Tocca la carta».
- «⛶ schermo intero» anche nel piè di pagina. Nella missione «Il castello è a est» l'esploratore legge come girarsi: trascinando il panorama o con le frecce.

### Novità della 0.20.1

- **Schermo intero**: un pulsante discreto ⛶ nella testata mette tutta l'app a schermo intero (e la toglie). Serve anche sui telefoni dove la barra di stato copre la parte alta dell'app. La prima volta (e poi una volta al mese) un fumetto spiega a cosa serve, con «Sì» e «No, grazie».
- «Dov'è il nord? Il sole e l'ombra»: sia nelle domande con il sole sia in quelle con l'ombra ci sono sempre mattina, mezzogiorno e sera.

### Novità della 0.20.0

- **Le prime sezioni rivedute**: la 2 si divide in due. La **2 «Conosci la bussola»** (lupetti) resta sulle parti della bussola e su quando fidarsi, con tre missioni nuove in coppia («Indovina la parte», «Mi fido o no?», «Montiamo la bussola») e la prova «Il patentino della bussola». L'uso della bussola passa alla **4 «Usare la bussola»** (reparto): come funziona, come si tiene, il rosso nella casa, con gli allenamenti, le missioni e «La patente della bussola» che erano nella 2.
- **Sezione 3 nuova, «Il nord senza bussola»** (inizio del reparto): il sole e l'ombra (l'allenamento che era nella 1), il metodo del bastone, la stella polare, la missione «Il castello, con il sole» e la prova «Orientarsi senza bussola».
- **Sezione 1**: per i lupetti il primo allenamento è ora «Dove sorge il sole?», solo alba e tramonto.
- Dalla 3 in poi le sezioni hanno due numeri in più (l'azimut è la 5, i tre nord la 16, l'Approfondimento la 25, le carte vere la 26); i progressi salvati si spostano da soli (dati versione 10). Test d'ingresso aggiornato, con il pulsante «Azzera le risposte».

### Novità della 0.19.4

- **Solo tema chiaro**: il tema scuro del browser non ricolora più l'app da solo (un tema scuro vero arriverà più avanti).
- Sui telefoni che aprono l'app installata a **schermo intero** (alcuni Samsung) la barra di stato in alto non copre più la testata: l'app lascia libero lo spazio della barra di stato (e della barra in basso).

### Novità della 0.19.3

- «La bussola lungo il sentiero» nelle basi (13): la carta ha i **meridiani magnetici** (blu, come nell'orienteering e come i meridiani della 6; che cosa vuol dire «magnetici» si scopre nella 14), niente da correggere e niente X: nelle ultime domande le linee non vanno verso il lato alto del foglio, e si seguono le linee, non i bordi. Nella 15 resta con reticolo, declinazione e convergenza.

### Novità della 0.19.2

- **Aggiornamenti tutti insieme, anche offline**: quando il telefono dice che sei su una versione, tutte le pagine (teoria, livelli, strumenti) sono di quella versione. La versione nuova si scarica tutta in sottofondo; la pagina aperta si aggiorna da sola al primo cambio di pagina (mai a metà di un livello), oppure subito con «Aggiorna». Il numero della versione che gira è nel piè di pagina.
- Corretto: dalla 0.18.0 nell'elenco dei file da salvare sul telefono le teorie 1–9 avevano il nome sbagliato, e la versione nuova non si installava: le pagine si aggiornavano una alla volta, ricaricandole.

### Novità della 0.19.1

- **La bussola dritta si illumina**: negli esercizi con la bussola appoggiata sulla carta (orienta la carta con la bussola nella sezione 6; traccia l'azimut, che cima è quella?, dalla carta al terreno, la bussola lungo il sentiero nelle sezioni 13 e 15), quando le linee meridiane della capsula sono **esattamente** parallele alle righe della carta, con la N della ghiera verso l'alto, le linee diventano verdi, la lente rotonda si illumina e sotto compare in piccolo «✓ dritta». Non aggancia niente e non dice se l'azimut è giusto; si spegne con «💡 Illumina la bussola quando è dritta».

### Novità della 0.19.0

- Approfondimento, lezione nuova **23.9 «Errori e interferenze»**: teoria, cinque allenamenti (la macchia, gli errori che si sommano, l'ago impazzito, controlla la bussola, che errore è?) e la missione in coppia «Il triangolo d'errore».
- In programma: una modalità «sfida» con errori compresi, che si apre solo a percorso completato.
- **Due sezioni nuove per il reparto**: la **12 «L'altimetria: le basi»** e la **13 «Bussola e carta: le basi»**, senza correzioni. Le sezioni del clan hanno due numeri in più (I tre nord è la 14, l'Approfondimento la 23, le carte vere la 24); i progressi salvati si spostano da soli (dati versione 9).

### Novità della 0.18.0

- **Sezione 16 nuova, «Le coordinate»**: polari, chilometriche e geografiche, con teoria, tre allenamenti, due missioni in coppia e la prova finale. Le sezioni dalla 14 in poi hanno un numero in più (Altimetria è la 15, l'Approfondimento la 21, le carte vere la 22); i progressi salvati si spostano da soli (dati versione 8).
- Nei livelli, con «Avanti» la pagina torna su, all'inizio della domanda nuova.

### Novità della 0.17.0

- Sezione 14, allenamento nuovo **«Accendi e spegni le righe»**: reticolo, meridiani e linee magnetiche da accendere e spegnere su un foglio e su un fuso intero, per vedere dove nascono convergenza e declinazione.

### Novità della 0.16.0

- **Sezioni in un ordine nuovo**: «Le conoscenze dell'escursionista saggio» è la **11**, «I tre nord» la **12**, «Tecniche con bussola e carta» la **13**. I progressi salvati si spostano da soli (dati versione 7).
- **I tre nord delle carte vere**: nella 12 il reticolo, la convergenza, lo schemino del margine e l'angolo rete–magnetico, con l'allenamento nuovo «Lo schemino del margine» (12.a4); nella 13 tutti gli esercizi usano il reticolo, dal più facile al più difficile.
- Prova finale della 11 nuova: una patente a quiz su tutta la sezione.

### Novità della 0.15.0

- **Sezione nuova «Le conoscenze dell'escursionista saggio»** (allora era la 13, dalla 0.16.0 è la 11): gli allenamenti sui sentieri spostati dalla vecchia 12, con una missione in coppia e una prova finale nuove.
- **Le sezioni dalla 13 in poi hanno un numero in più**: la vecchia 13 «Altimetria» è la 14, …, «Ritrovare il sentiero» è la 19; l'Approfondimento è la sezione speciale 23 e le carte vere la 21. I progressi salvati si spostano da soli (dati versione 6).
- Il test d'ingresso è aggiornato; nella teoria i riferimenti alle sezioni sono link.

### Novità della 0.14.0

- Approfondimento, lezione 23.1 (dalla 0.15.0 è la 20.1): l'allenamento **«La bussola con la vite»**, con la vite della declinazione da regolare e la trappola della doppia correzione.

### Novità della 0.13.2

- Il righello della sezione 4 si sistema con calma: i due punti si trascinano, si tolgono toccandoli, e c'è il tasto «Cancella».

### Novità della 0.13.1

- Sezione 4, prova finale «Dettato con scala variabile»: la scala cambia per tutti e due (tra 1:10.000 e 1:25.000) e il righello dice solo i centimetri; i metri si calcolano con la scala.

### Novità della 0.13.0

- **Pagina «Novità»** (`#/novita`) e riquadro nella pagina iniziale. Le novità **si scrivono a mano** in `js/novita.js`.
- **Livelli nuovi**: i punti cardinali sulla carta (4) e sulla carta girata (6); la missione «Orienta la carta con un azimut» (6); quattro allenamenti sui sentieri e «Cammina con la carta in mano» (12); «Dalla carta al disegno» (20).
- **Strumenti nuovi**: il Diario dei tratti e l'Altimetro.
- Teoria della sezione 14 (oggi la 11): l'animazione della bussola da pollice.

Tutte le versioni, una per una: [CHANGELOG.md](CHANGELOG.md).

## Provarlo sul computer

Il sito usa moduli JavaScript, che i browser non caricano aprendo `index.html` con doppio clic. Serve un piccolo server locale:

- **VS Code**: installa l'estensione _Live Server_, poi tasto destro su `index.html` → _Open with Live Server_.
- **Oppure da terminale**, nella cartella del progetto: `python -m http.server 8000` e apri `http://localhost:8000`.

## Struttura

```
index.html              pagina unica del sito
versione.js             numero di versione (si cambia solo qui)
CHANGELOG.md            cosa è cambiato in ogni versione
css/stile.css           stile comune
js/app.js               navigazione e pagine (percorso, sezione, teoria, info)
js/dati.js              le sezioni, i livelli e i prerequisiti: si modifica qui
js/novita.js            le novità di ogni versione (pagina «Novità»): si scrive a mano
js/pagina-novita.js     la pagina «Novità» e il riquadro nella pagina iniziale
js/progressi.js         progressi salvati sul dispositivo, sblocchi, esporta/importa
js/feedback.js          collegamento al modulo di feedback anonimo
js/installa.js          finestra e pulsante «Installa»
js/gioco.js             pagina di gioco: ruolo, codice a 3 cifre, stelline
js/test.js              test d'ingresso «Da dove parto?»
js/motore/              pezzi comuni: numeri casuali ripetibili, direzioni, panorama, rosa dei venti,
                        bussola, serie di domande (quiz.js), carte (carta.js, reticolo.js), il campo delle
                        missioni (campo.js, missione.js), bivi e sentieri (sentieri.js), rilievo e curve
                        di livello e trattini di pendenza (rilievo.js), sentieri e torrenti sul campo
                        (scene.js), righello a pezzi (righello.js), montagne viste di lato e dall'alto
                        (montagne.js)
js/strumenti.js         il menu 🧰 Strumenti e la calcolatrice flottante
js/strumento-bussola.js la Bussola da carta (fotocamera, appoggiato, conti)
js/strumenti-piccoli.js gli strumenti in finestra: scala, tempi, il mio passo, azimut, pendenza
js/strumenti-pagine.js  tabella di marcia, profilo altimetrico, dove sono (GPS → UTM), declinazione magnetica
js/strumento-diario.js  diario dei tratti (navigazione stimata, ritorno, tabella in trasparenza)
js/strumento-altimetro.js  altimetro dal GPS (taratura a una quota nota, media delle letture)
js/motore/dipingi.js    dipingere una carta vera a quadretti («Dalla carta al disegno»)
speciale/               missione speciale «Sopravvivi!» (pagina a parte): speciale.js, lupi.js, messaggio.js, briefing.js
js/autore-disegno.js    pagina per preparare le soluzioni dei disegni (#/calibra/<id>/disegno)
js/csv.js               tabella di marcia in CSV (scrivere, leggere, scaricare)
js/motore/wmm.js        World Magnetic Model 2025 (coefficienti di pubblico dominio, NOAA e BGS)
guide/                  le guide scritte degli strumenti
js/ricerca.js           la ricerca nella pagina iniziale
js/carte.js             le carte vere della sezione 24: immagine, scala, nord, punti
carte/                  le immagini delle carte vere (con la guida LEGGIMI.md)
js/livelli/             un file per ogni livello giocabile (es. 1-sole.js)
teoria/NN.html          testo della teoria di ogni sezione (19-N.html: le lezioni dell'Approfondimento)
prototipo/index.html    il gioco del prototipo (v0.9)
manifest.webmanifest    e sw.js: funzionamento come app e offline
assets/                 icone e disegni della teoria (assets/teoria/)
```

Per aggiungere la teoria di una sezione: crea `teoria/NN.html` e scrivi il nome del file nel campo `teoria` della sezione in `js/dati.js`. Ricordati di aggiungerlo anche all'elenco `FILE` in `sw.js`, così funziona offline.

## Versioni e pubblicazione

Il sito usa il versionamento semantico **MAGGIORE.MINORE.CORREZIONE**:

- **correzione** (0.2.1 → 0.2.2): errori corretti, piccoli ritocchi;
- **minore** (0.2 → 0.3): qualcosa di nuovo, come una sezione o un livello;
- **maggiore** (0.x → 1.0): prima versione ufficiale o cambiamenti importanti. Finché è 0, il sito è in costruzione.

Per pubblicare una nuova versione:

1. cambia il numero in **`versione.js`** (è l'unico punto);
2. aggiungi in cima a **`CHANGELOG.md`** cosa è cambiato;
3. se ci sono livelli nuovi o novità da far vedere, aggiungi un blocco in cima a **`js/novita.js`** (con la stessa versione di `versione.js`) e aggiorna lo «Stato» di questo README;
4. su `develop`: commit e push; poi pull request da `develop` a `main` e merge;
5. su GitHub: **Releases → Draft a new release**, tag `vX.Y.Z` su `main`, descrizione presa dal CHANGELOG, **Publish release**.

GitHub Pages pubblica da `main`. Chi ha già il sito vedrà l'avviso «È disponibile una nuova versione».

## Commenti e idee

Dal sito, pulsante **💬 Dicci la tua**: apre un modulo anonimo.

Vuoi correggere un testo o aggiungere qualcosa? Leggi [CONTRIBUTING.md](CONTRIBUTING.md): fork, pull request verso `develop` e le poche regole del progetto.

## Licenze

- **Codice**: [MIT](LICENSE).
- **Teoria, testi e disegni**: [Creative Commons Attribuzione – Condividi allo stesso modo 4.0](LICENSE-CONTENUTI.md) (CC BY-SA 4.0).

Puoi riusare e adattare tutto citando Triangola! e, per i testi, condividendo con la stessa licenza.

Nella cartella `js/vendor/` ci sono librerie di altri, ognuna con la sua licenza (vedi `js/vendor/LEGGIMI.md`): UTIF.js e pako, tutte e due MIT, per leggere i file TIFF nella Bussola da carta.

Le **carte vere** della sezione 24 hanno ognuna la sua fonte e la sua licenza: sono scritte in `js/carte.js` (campo `fonte`) e si vedono sotto ogni carta nel sito. Si aggiungono solo carte con licenza aperta o con il permesso scritto di chi le ha fatte.
