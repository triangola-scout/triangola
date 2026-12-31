# Novità di Triangola!

Qui c'è cosa cambia in ogni versione, dalla più recente.
Formato delle versioni: **MAGGIORE.MINORE.CORREZIONE** (vedi il README).

## 0.24.5 — 31 dicembre 2026

- **Curvimetro uguale al righello a pezzi** (`js/livelli/23-misura.js`, `js/motore/escursione.js`): `curvimetro()` ora fa quello che fa il righello della sezione 21: toccare la carta aggiunge un punto in fondo, trascinare un punto lo sposta, trascinare la linea a metà di un pezzo aggiunge un punto in mezzo; il primo punto (🅰️) resta fermo. Un dito che cade su un punto o sulla linea è del curvimetro (non sposta la carta e non conta come tocco): `vistaCarta` passa a `zoomPan` un `lasciaUnDito` che chiede a `vista.lascia(e)`. Fuori dalla linea si trascina la carta come prima. Mentre si trascina si ridisegna solo la linea (`<g class="curvi">`). Nuova `vista.pxPerMetro()`, per prese e dito della stessa misura a ogni zoom. Sotto la carta, in tutti i livelli che lo usano, una riga uguale su come si usa (`comeSiUsa()`).
- **Il trascinamento, in un posto solo** (`js/motore/apezzi.js`, nuovo, in `sw.js`): `aPezzi()` decide cosa fa un dito sulle carte con lo zoom (prende un punto, lo inserisce sulla linea, oppure lascia il dito alla carta). La usano il curvimetro della sezione 23 e quello di **«Misura il sentiero vero» (sezione 26)**, che ora ha anche lui i punti trascinabili (`js/motore/cartareale.js`: `vistaCarta` passa `lasciaUnDito` e dà `punto(e)`, `box`, `unitaPerPixel()`; il punto A resta fermo).
- **Il limite del curvimetro, detto chiaro**: nella riga «come si usa» e nella teoria 23. Se il sentiero torna vicino a un pezzo già misurato, un tocco sulla linea aggiunge un punto lì in mezzo e non in fondo: si tocca un po' di lato, oppure si toglie l'ultimo punto o si ricomincia.
- **Missione e prova finale della sezione 23: salita e discesa separate** (`js/livelli/23-tabella.js`, `css/stile.css`, `teoria/23.html`): la tabella di marcia aveva una colonna «Dislivello» e il tempo giusto si calcolava dalla sola differenza di quota tra le tappe; ma una tappa dritta passa spesso sopra un dosso (circa 1 su 6 sale e scende di almeno una curva, fino a 70 m) e allora chi contava salita e discesa come dice la teoria si vedeva segnare il tempo sbagliato. Ora ci sono **Salita** e **Discesa**, contate sulle curve di livello lungo la linea (`suGiuTappa()`, una curva ogni 10 m), e il tempo giusto viene da quelle; tolleranza una curva o il 15%. La domanda dice di misurare azimut e metri con il goniometro (le tappe sono dritte) e mostra il riquadro della regola dei tempi. La tabella diventa una scheda per tappa (`.riga-marcia.cinque`), come in «Pianifica l'uscita»: sul telefono sta senza scorrere di lato. La teoria (la tabella di marcia, «Nel gioco») dice salita e discesa separate.
- **In collaborazione con il Settore Competenze AGESCI** (`index.html`, `css/stile.css`, `js/app.js`, `assets/logo-settore-competenze.png`, `sw.js`): in fondo a ogni pagina, sopra il piè di pagina, la frase «Questo progetto è realizzato e supportato in collaborazione con il Settore Competenze AGESCI» e il logo del Settore. La frase compare parola per parola la prima volta che arriva sullo schermo (un `IntersectionObserver` le dà la classe `vista`, dopo che la pagina è disegnata); chi ha chiesto meno movimento la vede subito, ferma. Il logo è ridotto a 240 × 383 pixel e 15 KB (l'originale era 1036 × 1640 e 722 KB), senza il bordo bianco che si vedeva sullo sfondo crema, ed è in `FILE` di `sw.js`; ha la descrizione per il lettore di schermo.
- **`.vscode/settings.json`**: in VS Code il formattatore automatico al salvataggio è spento per questo progetto, così l'editor non riscrive file interi e le pull request restano leggibili.
- **Le parti della bussola: la parte da indovinare è «colorata di giallo», evidenziata e pulsa** (`js/motore/bussola.js`, `js/livelli/2-parti.js`, `2-indovina.js`, `2-monta.js`, `css/stile.css`): le domande dicevano solo «la parte colorata», ma la bussola ha già parti colorate (la freccia arancione, l'ago rosso), e non era chiaro quale. Ora dicono «colorata di giallo (quella evidenziata)», e la parte ha tre segni: il giallo, un **contorno scuro sempre visibile** e una **pulsazione** lenta. Il colore da solo non bastava a chi è daltonico: in una simulazione, con il daltonismo rosso-verde il giallo e l'arancione della freccia sembrano due gialli simili, con quello blu-giallo il giallo diventa rosa come la freccia; il contorno e il movimento si vedono in tutti i casi. Chi ha chiesto meno movimento (`prefers-reduced-motion`) tiene il contorno senza pulsazione. Nuova opzione `pulsa` di `bussolaSvg()`, classe `.pulsa`, animazione `pulsa-parte` fatta solo di luce e trasparenza (l'ago è già girato con l'attributo transform dell'SVG). Nei suggerimenti «di che colore è» diventa «di che colore è sulla bussola vera», perché sul disegno la parte è dipinta di giallo.
- **«Dicci la tua»: il campo «Risultato della partita» ora si compila** (`js/gioco.js`, `js/app.js`, `js/feedback.js`): `apriFeedback()` sapeva compilarlo, ma i due pulsanti 💬 gli passavano solo il posto, mai il risultato, quindi nel modulo restava sempre vuoto. Ora, se apri il modulo dalla pagina di un livello appena finito, il campo riceve livello, stelle, esito e ruolo (per esempio «12.m1 · 2 stelle su 3 · superato · navigatore»); altrove resta vuoto, come prima.
- **Frecce della ghiera giuste** (`js/motore/bussola.js`, `js/strumento-bussola.js`, `js/livelli/8-orienta.js`, `17-lungo.js`, `17-perno.js`, `17-terreno.js`, `teoria/04.html`, `guide/bussola-da-carta.html`): il pulsante che fa salire i gradi aveva ⟳, ma la ghiera disegnata gira in senso antiorario (come una bussola vera, dove per portare all'indice un numero più alto si gira la ghiera a sinistra). Ora le frecce dicono come gira la ghiera che si vede: ⟲ per salire, ⟳ per scendere; i pulsanti restano dove erano (quelli che fanno salire a destra). Corrette anche le descrizioni per il lettore di schermo («a sinistra / a destra»), invertite allo stesso modo. I pulsanti che girano la carta o la bussola sul perno erano già giusti.
- **La sezione 90 «Laboratorio»** in `js/dati.js`. Su `develop` resta vuota: chi collabora la riempie nel ramo del proprio lavoro, e prima di unire la pull request chi cura il progetto sposta i livelli al loro posto nel percorso. Così ogni ramo ha il suo laboratorio, nessuno deve scegliere un numero libero e due pull request non si scontrano. CONTRIBUTING lo spiega passo per passo, anche per chi unisce.
- **Sezioni «laboratorio», per lavorare a livelli nuovi** (`js/dati.js`, `js/app.js`, `js/sviluppo.js`, `CONTRIBUTING.md`): una sezione con `laboratorio: true` si vede solo in modalità sviluppatore. Per tutti gli altri non esiste: `SEZIONI` la toglie all'avvio (resta in `TUTTE_LE_SEZIONI`), quindi niente elenco, ricerca, novità o link diretto ai suoi livelli. In modalità sviluppatore compare nella pagina iniziale nel gruppo «🧪 Laboratorio», e il pannello sviluppatore la elenca; entrando o uscendo dalla modalità la pagina si ricarica, se ci sono sezioni laboratorio. Così chi collabora può portare in `develop` livelli a metà, con pull request piccole. CONTRIBUTING spiega come si prepara la sezione, come si aggiunge un livello (file, `gioco` che non cambia più, `sw.js`, come è fatto un modulo di livello), come provarlo in locale e come lo si sposta nel percorso quando è pronto.
- **Carte vere: due scelte, mai fisse** (`js/motore/cartareale.js`, `js/app.js`, `css/stile.css`): prima la scelta «Usala online» restava ricordata e il livello non la richiedeva più, e in Info c'era solo «Togli dal telefono» per le carte salvate: chi aveva scelto «online» non poteva più salvarla. Ora lo stato di una carta è solo «sul telefono» (è nella cache) oppure no, e non si ricorda nessuna scelta (la vecchia chiave `triangola.carte` in localStorage viene tolta). Nel livello, se la carta non è sul telefono, la domanda torna ogni volta, con due sole risposte: **🌐 Usala online** (si scarica solo per adesso) o **💾 Scaricala sul telefono**; sotto, che si può cambiare in qualsiasi momento in Info. In ℹ️ Info, per ogni carta, le stesse due scelte (**🌐 Online** / **💾 Sul telefono**, quella attiva evidenziata, `aria-pressed`), da cambiare quando si vuole, con un messaggio quando è salvata, tolta o non si riesce a scaricarla.
- **Righello nella sezione 20, curvimetro dalla 23** (`js/livelli/20-tratto.js`, `js/livelli/20-ripido.js`, `teoria/20.html`): nella sezione 20 lo strumento si chiama «righello» (opzione `nome: "righello"`), come nella 21; il nome «curvimetro» arriva con la sezione 23. `23-pianifica.js` spiega che i punti si trascinano.
- **Teoria 23, il curvimetro**: com'è fatto (manico, rotellina, quadrante con le scale delle carte), come si usa, e perché nella realtà è più comodo del righello (una passata sola che segue le curve, invece di tanti pezzi da sommare); nel gioco è lo stesso righello a pezzi con il suo nome.
- **«Segui con il pollice»** (`js/livelli/23-pollice.js`, `teoria/23.html`): la domanda dice di stimare a occhio, e sotto la carta si spiega che qui non c'è righello né curvimetro, che aiuta la barra della scala e che va bene entro 200 m. Nei passi a tempo la frase dice se il pezzo è in salita, in discesa, quasi in piano o su e giù, e sopra la carta c'è il riquadro con la regola dei tempi (anche al contrario: in piano 15 minuti ≈ 1 km). La teoria del pollice dice lo stesso. `.quiz .ricorda` ha lo stile dei riquadri della teoria.

## 0.24.4 — 24 dicembre 2026

- **Nuovo logo nella testata** (`index.html`, `speciale/index.html`, `css/stile.css`, `assets/logo.svg`, `sw.js`): al posto del nome scritto in Georgia con l'ago in linea, un'immagine SVG con la bussola inclinata e il nome in Bitter Bold con la «i» fatta dall'ago (nord `#c8531f`, sud `#2b211b`). Le lettere sono tracciati, quindi il logo è uguale su ogni dispositivo anche senza il font. L'immagine ha `alt="Triangola!"`, alta `1.9rem`; `assets/logo.svg` è nella lista `FILE` del service worker. Tolte le classi `.logo-ago*` e `.logo-esc`, non più usate.

## 0.24.3 — 24 dicembre 2026

- **Logo nella testata** (`index.html`, `speciale/index.html`, `css/stile.css`): al posto di «🧭 Triangola!» il nome con la «i» fatta dall'ago della bussola, un piccolo SVG in linea (`.logo-ago`: nord `--accento`, sud `--inchiostro`, perno `--scheda`) e il «!» arancione (`.logo-esc`). Il link ha `aria-label="Triangola!"`, così i lettori di schermo leggono il nome intero. Solo nella testata: schede stampate, presentazione e piè di pagina restano col nome semplice.

## 0.24.2 — 23 dicembre 2026

- **Lo sfondo sta dentro la pagina**: il riquadro va dalla testata al fondo del piè di pagina (se la pagina è più corta dello schermo, come la prima schermata sul computer) e il disegno ci sta intero (`meet`). Sentieri, tappe e appunti restano in una fascia sopra il piè di pagina; la freccia del nord è sul bordo sinistro del contenitore della pagina (un piccolo SVG a parte, `.sf-nord-box`, messo a posto da `misura()`).

## 0.24.1 — 23 dicembre 2026

- **Sfondo con la bussola di carta** (`js/sfondo.js`, aggiunto a `sw.js`):
  - un SVG fisso sotto la pagina (`.sfondo-bussola`, senza clic e nascosto ai lettori di schermo), con bussola ruotata di −13°, tacche, rosa e lettere generate dal codice;
  - tratto marrone `#5a3d22` all'opacità delle isoipse, «a mano» con un filtro `feTurbulence` + `feDisplacementMap` solo sulla parte ferma;
  - ago rosso che oscilla di continuo (7 s) e due sentieri tratteggiati che camminano (`stroke-dashoffset`);
  - tutto fermo con «riduci movimento»; su schermi larghi resta della misura di un telefono, centrato.
- **Sentieri «snake»**: due sentieri tratteggiati entrano da destra e si disegnano un passo alla volta, con un puntino rosso sulla testa; fanno qualche curva ed escono a sinistra. Dietro non si cancellano: quando la testa è uscita, il sentiero intero sfuma e ne parte uno nuovo, con un percorso diverso, scelto a caso ogni volta (Catmull-Rom → Bézier). Rivelati con una `mask` e `stroke-dashoffset` (Web Animations), il puntino segue con `getPointAtLength`. Con «riduci movimento»: due sentieri interi, fermi.
- **Tappe lungo i sentieri**: 2–3 per viaggio, con un segno da carta (rifugio, fonte, vetta, bivio) e un nome inventato (Rifugio Aquila, Fonte Fredda, Passo del Lupo…); una è la meta, con la X rossa. Compaiono quando la testa del sentiero ci passa e spariscono con lui.
- **Appunti a matita** sparsi nello sfondo, solo numeri da carta (100 m, Az 245°, 1:25 000, +120 m, 90°, 15′ + 15′ = 30′, D 3° E…), e una **freccia del nord** come sulle carte, che oscilla piano (±4°, 9 s).
- **Appunti che si scrivono**: compaiono una lettera alla volta in posti diversi (quattro alla volta), restano qualche secondo, sfumano e ne compare un altro altrove, scelto fra una ventina (Δh 75 m, 1 h 20′, Az 112°…). Con «riduci movimento»: sei appunti fermi.
- **«✓ pronta anche senza rete»** solo nel piè di pagina (tolta la riga nella pagina iniziale).
- Lo sfondo si rimisura quando la pagina cambia altezza (`ResizeObserver` su `#pagina`): prima, aprendo un livello o una teoria, restava piccolo come la pagina vuota durante il caricamento.
- **Pagina iniziale**: la frase sotto i tre passi e «Vedi tutte le sezioni» più scure e con un velo chiaro discreto dietro, per leggerle bene sopra lo sfondo.
- **Per ora su tutte le pagine**, anche nei livelli, per provarlo: in `app.js` la lista `SENZA_SFONDO` dice dove toglierlo (per esempio `['gioca']`).

## 0.24.0 — 23 dicembre 2026

- **Animazioni** (solo CSS, 150–900 ms, tutte dentro `@media (prefers-reduced-motion: no-preference)`):
  - distintivo conquistato (`.fine-distintivo`, rimbalzo e lampo di luce);
  - stelle di fine livello una alla volta (ogni stella è uno `<span class="stella">` con `--i`);
  - lampo verde e scossone sulle risposte: in `gioco.js` un `MutationObserver` sull'area del gioco aggiunge `lampo` ai `.msg.bene` o ✅ e `scuoti` ai messaggi che cominciano con ❌; anche i pulsanti `.giusta` e `.sbagliata` dei quiz;
  - pagina iniziale: tre passi in sequenza, barra di «Continua» che si riempie, numero dei distintivi che conta (anche nella pagina «I miei distintivi», dove i distintivi presi arrivano uno dopo l'altro);
  - dissolvenza tra le pagine (`#pagina.entra`, solo opacità, per non toccare gli elementi a schermo intero).
- **Nessuna animazione sulla bussola** né durante l'azione: resta super reattiva.

## 0.23.3 — 23 dicembre 2026

- **Nome dei livelli per i ragazzi**: nella pagina della sezione l'etichetta sotto il titolo diventa «Allenamento 1», «Missione 2»… (contati per tipo, nell'ordine della sezione); la prova resta «Prova finale». Nuova `nomeOrdinale(id)` in `dati.js`.
- **Presentazione dei capi**: l'avviso accanto al QR non chiede più di cercare «4.a1» (i ragazzi non conoscono i codici), ma dice «sezione 4 → Allenamento 1 «Girati verso…»», con il codice partita se c'è, e in fondo «oppure scrivi 4.a1 nella ricerca».
- **Ricerca**: trova i livelli anche dal codice (4.a1, messo per primo se è esatto) e da «allenamento 3» / «missione 1».
- **Per i capi, promemoria «Prima della riunione»**: non sparisce più. All'inizio è grande; con la ✕ diventa il bottoncino «📶 Prima della riunione» accanto a «Presenta», che lo riapre. La scelta resta sul telefono.
- **🏅 I miei distintivi** (`#/distintivi`): una pagina con i distintivi presi (con stelle e data della prova) e quelli da prendere, per età. Ci si arriva dalla card «Continua» e dalla pastiglia «🏅 Distintivi» nella pagina iniziale. È la verifica per i capi: i ragazzi la mostrano dal loro telefono.
- **«✓ pronta anche senza rete»**: quando il service worker ha salvato tutto il sito, compare nel piè di pagina e, piccolo, in fondo alla pagina iniziale. Il promemoria e le domande dei capi spiegano di controllarlo.
- **Le attività dei capi sono private**: scritto chiaro in «Le mie attività», nell'editor, nelle domande dei capi e in Info → Privacy: restano solo sul telefono, nessuno le può leggere, si mandano solo con il link «Condividi» (che contiene l'attività).

## 0.23.2 — 23 dicembre 2026

- Pagina iniziale, i tre passi del gioco: il terzo diventa «Si parlano e trovano la strada» (prima «Si parlano e la trovano» non diceva cosa trovare).

## 0.23.1 — 23 dicembre 2026

- **«Continua» nella pagina iniziale riparte dall'ultimo livello aperto** (salvato nei progressi come `ultimo`, anche se il livello non è finito): se non è finito si riparte da quello; se è finito, dal prossimo da fare nella stessa sezione; se la sezione è finita (prova superata), dalla prima sezione non finita dopo. Senza un ultimo livello (prima volta o progressi vecchi) si parte dal primo «buco» del percorso, dopo la sezione indicata dal test d'ingresso.
- **Sezioni lasciate indietro**: se prima della sezione di «Continua» ce n'è una non finita, sotto compare «💡 Ti manca ancora la sezione N», con il link. Prima, con i distintivi della 1 e della 4, la pagina proponeva la 3 o la 5 e dimenticava la 2.
- Riprendendo un livello già aperto, «Continua» non chiede più di leggere prima la teoria.

## 0.23.0 — 23 dicembre 2026

- Cambiata la struttura e il layout della **Home page** rendendola più simile ad una landing page comoda, chiara e semplice.-

## 0.22.0 — 23 dicembre 2026

- Aggiunta la **sezione per i capi**, tre schede gia pronte e un editor per la presentazione dell'attività ai ragazzi.

## 0.21.1 — 23 dicembre 2026

- **La nostra regola dei tempi** (`js/regola.js`, pagina `#/strumenti/regola`, nel menu 🧰 «🚶 La nostra regola dei tempi»): tre numeri (minuti ogni km, ogni 100 m di salita, ogni 100 m di discesa) e un nome, salvati sul telefono (`triangola.regola`). Modelli da cui partire (escursionista medio come i cartelli 15 · 15 · 5, lupetti 20 · 20 · 8, reparto con lo zaino 18 · 20 · 6, clan allenato 12 · 12 · 4) e un esempio che si aggiorna mentre scrivi. **«Calcolala dalla vostra uscita»**: si scrivono i tratti fatti davvero (km, salita, discesa, minuti veri; anche presi dal **Diario dei tratti**, dagli orari di arrivo segnati) e l'app trova di quanto il gruppo è più lento o più veloce della regola del gioco (×1,20 → 18 · 18 · 6), poi «Usa questa regola». La usano ⏱️ Tempi, 📋 Tabella di marcia (anche sulla stampa) e 🧭 Diario dei tratti. **Nei livelli** (allenamenti, missioni, prove) resta sempre la regola del gioco, uguale per tutti. Teoria 23 e riquadro degli strumenti aggiornati.
- Corretto: nella tabella di marcia e nella pagina della regola i campi uscivano dalla loro colonna sul telefono (la regola generale dei campi, larghi almeno 180 px).

## 0.21.0 — 23 dicembre 2026

Prima parte di «pianificare un'uscita come nella realtà» (sezione 23). La missione «Pianifica e percorri» e la prova
nuova (in coppia) arrivano nella versione successiva.

- **Motore nuovo `motore/escursione.js`**: un territorio di 3 × 3 km (1:25.000, curve ogni 25 m) con creste e valli, sei luoghi con il nome (paese, cima, rifugio, fonte, piano, colle, con la quota) e una **rete di sentieri** tracciati sul terreno con un cammino di costo minimo: evitano le pendenze forti, girano intorno ai pendii, fanno i tornanti; non si incrociano e non si corrono accanto. Ogni sentiero ha **numero** (come il CAI), **nome** («Sentiero dei Pastori», «Via della Fonte Fredda»…) e **tipo** (mulattiera, sentiero, traccia, dalla pendenza media), e si percorre nei due sensi. Funzioni per tratte, percorso più veloce, salita e discesa (vere e «contando le curve»), tempi con la regola del gioco.
- **La carta** si trascina con un dito anche senza schermo intero, si ingrandisce (due dita, + −, doppio tocco), parte ingrandita sui punti che contano e va **a schermo intero** con ⛶ (con le scritte e i pulsanti sopra la carta). `zoomPan` ha `inquadra()` e la classe `zp-libero` per i pulsanti sopra la carta.
- **Allenamenti nuovi** (da soli):
  - 23.a2 **«Misura il sentiero»**: il curvimetro segna i cm mentre si tocca il sentiero punto per punto; si scrivono i metri (va bene il 10%).
  - 23.a3 **«Salita e discesa»**: quanti metri si salgono e si scendono contando le curve (una curva o il 15%).
  - 23.a4 **«Tappe e bivi»**: si toccano le tappe del percorso, poi a ogni bivio si sceglie il sentiero.
  - 23.a5 **«Leggi il cartello»**: cartelli bianchi e rossi con numeri, mete e tempi; quale sentiero, a che ora si arriva, verso dove parte sulla carta, quanto ci mette un gruppo lento.
  - 23.a6 **«Segui con il pollice»**: un racconto del cammino (minuti, metri, quota, bivi) e si sposta il pollice sulla carta (entro 200 m).
  - 23.a7 **«Pianifica l'uscita»**: percorso scelto sentiero per sentiero, tabella di marcia (metri, salita, discesa, minuti) con il curvimetro sulla carta, vincolo sull'ora di arrivo e a volte la fonte per l'acqua; il gioco corregge casella per casella.
- **Carte vere** (sezione 26): 26.a6 **«Misura il sentiero vero»**, che usa le carte con `sentieri` (in `js/carte.js`); finché non ce n'è una dice «in attesa della carta». Nella pagina dei punti (`#/calibra/<id>`) c'è **«🥾 Traccia un sentiero»** (numero, nome, punti) che scrive la riga da copiare. I segni delle carte vere accettano le spezzate.
- **Gli strumenti più visibili**: nella pagina iniziale un riquadro «🧰 Gli strumenti di Triangola!» dice cosa c'è (calcolatrice e conti pronti, bussola da carta, tabella di marcia, diario, profilo, GPS → UTM, altimetro, declinazione), che servono anche in uscita, e ha il pulsante «Apri gli strumenti». Nei livelli in cui si fanno dei conti (`calcoli: true` in `dati.js`: scala, angoli, passi, coordinate, pendenze, tempi, tabella di marcia…) sotto il titolo c'è «🧮 Puoi usare la calcolatrice: è in 🧰 Strumenti, in alto».
- **Calcolatrice 🧮 con tan e tan⁻¹**, in gradi: tan(19) ≈ 0,34, tan⁻¹(0,35) ≈ 19°. Premuti subito dopo «=» si applicano al risultato; ⌫ toglie «tan(» tutto insieme; tan(90) dà «Impossibile». Tasti: una riga nuova (tan, tan⁻¹, √, x²) e «=» largo in fondo.
- **Pendenze (sezione 20)**, sulla carta escursionistica della 23:
  - 20.a4 **«Quanto è ripido questo tratto?»** (allenamento): un pezzo di sentiero da A a B, con A e B su due curve di livello; dislivello contando le curve, lunghezza con il curvimetro, pendenza in % e angolo con tan⁻¹ (pendenza con il 15% o 4 punti; angolo entro 2°, o giusto rispetto alla tua pendenza).
  - 20.m2 **«Quanto è ripido qui?»** (missione in coppia): ognuno ha metà dei dati. Il navigatore ha la carta **senza curve di livello** (nuova opzione `curve: false`) e misura il tratto con il curvimetro; l'esploratore ha l'altimetro (±2 m) in A e in B; l'esploratore calcola la pendenza. Tre tratti su sentieri diversi.
  - Teoria 20: «Con la calcolatrice: tan e tan⁻¹» e «La pendenza di un sentiero» (perché i tornanti).
- **Corretto: il panorama dell'esploratore che sbordava a destra sul telefono** (dalla sezione 5 in poi, con la bussola e i gradi). Erano i pulsanti per girarsi: da lì sono sei (±45°, ±10°, ±1°) e su un telefono in verticale non ci stavano in una riga, quindi allargavano tutto. Ora sul telefono (fino a 480 px) stanno su **due file**: sopra si gira a sinistra, sotto a destra, in colonna a coppie (⟲ sopra ⟳, ◀ sopra ▶, ‹1° sopra 1°›); sugli schermi larghi restano in una riga. Anche la griglia panorama + bussola non si allarga più oltre lo schermo. Controllato su tutte le missioni e prove, lato esploratore, a 360 px.
- Teoria 23: sentieri, numeri e cartelli; il curvimetro; salita e discesa; tappe e punti di controllo; il pollice; un esempio di pianificazione. Test d'ingresso: una domanda sul curvimetro (65 domande).

## 0.20.2 — 22 dicembre 2026

- **8.a3 «I punti cardinali sulla carta girata»**, la rosa dei venti:
  - parte sempre **al centro** della carta e **con la N in alto** (prima, nelle prime tre domande, partiva già allineata alla freccia del nord e sopra 🅰️): ad allinearla ci pensa il giocatore;
  - **si trascina davvero**: prima si muoveva di pochi passi e poi si fermava, perché sul telefono la pagina «rubava» il gesto per scorrere. Ora nel modo «✋ Sposta la rosa» tutta la carta tiene il dito (la pagina non scorre) e la rosa va dove lo appoggi, e lo segue;
  - nelle domande in cui si risponde toccando la carta ci sono **due modi**: «✋ Sposta la rosa» (si parte sempre da qui, così un trascinamento non diventa una risposta) e «👆 Tocca la carta», in cui la rosa (e i pulsanti per girarla) si nasconde, per ricomparire dov'era tornando a «Sposta la rosa»; un suggerimento ricorda di passare al secondo per rispondere;
  - **«🙈 Nascondi la rosa» / «🧭 Mostra la rosa»**: la scelta resta per le domande dopo; con la rosa nascosta un tocco sulla carta è una risposta.
- **Piè di pagina**: c'è anche «⛶ schermo intero» (diventa «esci dallo schermo intero»), dove il browser lo permette.
- **1.m1 «Il castello è a est: trovalo»**, esploratore: «girati (trascinando il panorama o usando le frecce) e tocca…».

## 0.20.1 — 22 dicembre 2026

- **Pulsante «schermo intero»** ⛶, discreto (trasparente, senza scritta), nella testata: mette tutta l'app a schermo intero con la Fullscreen API (`navigationUI: 'hide'`) e la toglie al secondo tocco; si esce anche con il gesto «indietro». Resta attivo cambiando pagina; non c'è dove il browser non lo permette (iPhone). Rimedio per i telefoni che disegnano l'app sotto la barra di stato senza dire quanto è alta (segnalato con Samsung Internet): a schermo intero la barra sparisce. Siccome lassù, piccolo, non si capirebbe a cosa serve, sotto il pulsante compare un **fumetto**: «La pagina si vede tagliata in alto? Mettila a schermo intero», con «⛶ Sì» e «No, grazie». Con l'uno o l'altro si chiude e resta solo l'icona; ricompare dopo un mese (`triangola.schermo.avviso`). Solo sugli schermi che si toccano.
- **3.a1 «Dov'è il nord? Il sole e l'ombra»**: le ore non sono più del tutto a caso (capitavano spesso tre mezzogiorni nelle domande con l'ombra). In ognuna delle due metà, sole e ombra, ci sono mattina, mezzogiorno e sera, più una quarta tra mattina e sera, in ordine mescolato.

## 0.20.0 — 22 dicembre 2026

- **Sezione 2 divisa in due.**
  - **2 «Conosci la bussola»** (lupetti, fermata consigliata): restano «Le parti della bussola» e «Ti fidi della bussola?». Missioni nuove in coppia: «Indovina la parte» (il navigatore descrive una parte senza dirne il nome, l'esploratore la tocca), «Mi fido o no?» (l'esploratore racconta la situazione, il navigatore decide con la lista di quello che inganna la bussola), «Montiamo la bussola» (al contrario: l'esploratore descrive i pezzi, il navigatore li riconosce dalle istruzioni; il risultato è sul telefono del navigatore). Prova nuova «Il patentino della bussola» (parti e fiducia, 7 su 9). Teoria ridotta a parti, a cosa servono e cosa inganna la bussola.
  - **4 «Usare la bussola»** (reparto): «Girati verso…», «Che direzione è?», «Il messaggio segreto», «Descrivi il paesaggio, con la bussola» e «La patente della bussola», spostati dalla 2. Teoria: come funziona (la Terra calamita, l'ago), come si tiene, il rosso nella casa.
- **Sezione 3 nuova «Il nord senza bussola»** (inizio del reparto, dopo la 1): «Dov'è il nord? Il sole e l'ombra» (spostato dalla 1, uguale), «L'ombra del bastone» (il metodo del bastone, disegni girati a caso e domande a parole), «Trova la stella polare» (il cielo con il Grande Carro girato e spostato a caso: si tocca la polare tra cinque stelle uguali), missione «Il castello, con il sole» (come quella della 1 ma senza lettere né bussola: l'esploratore ha solo l'ora e il sole in cielo), prova «Orientarsi senza bussola» (6 su 8). Teoria nuova. Il panorama ha gli oggetti `cielo` (il sole), che non si toccano.
- **Sezione 1**: il primo allenamento diventa «Dove sorge il sole?» (`1-sole.js`): solo dove sorge e dove tramonta il sole, 5 domande (2 a parole, più tra il disegno dell'alba o del tramonto e il cerchio con il nord in alto dove toccare il punto). Teoria: solo alba a est e tramonto a ovest, il resto è nella 3.
- **Numerazione**: dalla 3 alla 24 due numeri in più (5 «L'azimut» … 24 «Ritrovare il sentiero», 25 Approfondimento con le lezioni 25.k, 26 carte vere). Progressi: `VERSIONE_DATI = 10` (1.a1 → 3.a1, 2.a3/a4/m1/m2/p → 4.a1/a2/m1/m2/p, il resto +2; chi aveva letto la teoria della 2 ha letta anche la 4). Script `sposta3.py` (fuori dal repository) per file, id e link.
- **Test d'ingresso**: domande nuove per le sezioni 2, 3 e 4 (64 domande); risultati `v: 6` (quelli della 0.19 si spostano: la 1 vale anche per la 3, la 2 anche per la 4). Reparto fino alla 15. Nella pagina di lancio, se ci sono risultati salvati, il pulsante **«🗑️ Azzera le risposte»** (due tocchi) cancella i test fatti e si riparte da capo, come la prima volta: la pagina iniziale ripropone «🧪 Prima volta qui? Da dove parto?» anche a chi ha già fatto dei livelli, finché non fa il test o sceglie «Salta» (`triangola.test.azzerato`); i progressi dei livelli restano.
- L'avviso di aggiornamento torna a dire solo «✨ È disponibile una nuova versione di Triangola!». Corretto il «parti dalla fine» del pulsante del test, che contava ancora 18 sezioni.
- In programma per la **0.20.1**: il panorama dell'esploratore che sborda a destra sui telefoni in verticale; la calcolatrice con tan e tan⁻¹; missioni, teoria e un allenamento sulla pendenza.

## 0.19.4 — 22 dicembre 2026

- **Solo tema chiaro**: `<meta name="color-scheme" content="only light">` e `color-scheme: only light` in `:root`, così il «tema scuro per i siti» del browser non ricolora da solo l'app (Chrome lo rispetta; Samsung Internet non sempre: lì si può spegnere nelle impostazioni del browser). Un tema scuro vero, con le carte che restano chiare, è per più avanti.

- **Barra di stato sopra l'app** (segnalato su un Samsung, app installata): alcuni telefoni aprono l'app a schermo intero, disegnandola anche sotto la barra di stato (edge-to-edge), che copriva la testata. Ora `index.html` ha `viewport-fit=cover` e il CSS lascia liberi i margini sicuri `env(safe-area-inset-*)`: sopra la testata, ai lati, sotto il piè di pagina, sotto l'avviso «Aggiorna», nelle finestre a tutto schermo (installazione, sviluppo). Dove la barra di stato è fuori dall'app i margini valgono 0 e non cambia niente.

## 0.19.3 — 22 dicembre 2026

- **13.a5 «La bussola lungo il sentiero» (basi)**: sulla carta ci sono i **meridiani magnetici** (righe blu, come sulle carte da orienteering e come i meridiani blu di 6.a2), con la legenda «righe blu: meridiani magnetici». Non si spiega ancora che c'è un altro nord: la nota li chiama «i meridiani di questa carta» e rimanda alla sezione 14 per il «magnetici». Si mette la ghiera parallela a loro e **non c'è niente da correggere**: niente X. Le prime due domande hanno le linee verso il lato alto del foglio, le altre tre le hanno girate (con la freccia del nord): si seguono le linee, non i bordi. La luce «dritta» segue i meridiani. Teoria 13 aggiornata («Secondo modo»). La 15.a2 resta com'era (reticolo, angolo rete–magnetico).

## 0.19.2 — 22 dicembre 2026

- **Corretto (dalla 0.18.0)**: in `sw.js` le teorie 1–9 erano `teoria/1.html`… invece di `teoria/01.html`…; un file che manca fa fallire tutta l'installazione del service worker, quindi i telefoni restavano con il service worker vecchio, che aggiornava i file uno alla volta in sottofondo (si vedeva il numero nuovo con pagine vecchie, e una pagina diventava nuova solo ricaricandola).
- **Una versione è tutta insieme**: il service worker dà sempre e solo i file salvati della sua versione (niente più aggiornamenti in sottofondo file per file). All'installazione ogni file si scarica con `?v=versione`, così anche subito dopo la pubblicazione la rete di GitHub non può dare file vecchi.
- Quando arriva la versione nuova la pagina aperta (che ha in memoria il codice vecchio) si ricarica da sola al **primo cambio di pagina**, restando dove va; dentro un livello mai. L'avviso dice quale versione è arrivata e quale è ancora la pagina, con «Aggiorna» per farlo subito. Funziona anche offline.
- Il numero della versione che gira davvero è nel piè di pagina.

## 0.19.1 — 22 dicembre 2026

- **La luce «dritta»** sulla bussola appoggiata sulla carta (6.a2, 13.a2–a5, 15.a2, 15.a7–a9): quando le linee meridiane della capsula sono parallele alle righe della carta **esattamente** (nessuna tolleranza: basta 1° di scarto e si spegne; il punteggio invece accetta ancora fino a 3°), con la N della ghiera verso l'alto della carta, le linee della capsula diventano verdi, la lente rotonda ha un alone verde e sotto la lente compare in piccolo «✓ dritta». Niente aggancio, come con una bussola vera: il gesto resta del giocatore. Con la N in basso (l'errore dei 180°) non si accende, e non dice se l'azimut all'indice è giusto. In «Orienta la carta con la bussola» (6.a2), che non ha la lente rotonda, la scritta è sotto la carta e contano i meridiani blu della carta, anche con la freccia del nord girata. Nelle basi conta la griglia (anche con la freccia del nord girata di X), dalla 15 il reticolo. Si spegne con la casella «💡 Illumina la bussola quando è dritta» (salvata sul telefono, `triangola.luceDritta`). Il codice è in `motore/bussola.js` (`dritta`, `segnaDritta`, `collegaLuce`).
- In programma: un suono (e su Android una vibrazione) quando la bussola diventa dritta, spento di base.

## 0.19.0 — 22 dicembre 2026

- **Pendenze (18): un po' di trigonometria.** Nella teoria il pendio visto di lato è un triangolo rettangolo: la pendenza è la **tangente** dell'angolo, l'angolo si ricava con l'**arcotangente** (tan⁻¹); 100% = 45°, a 60° si è già al 173%, e una parete verticale non ha una pendenza in percentuale (sarebbe infinita). Il riquadro sulla **pendenza costante** riprende la quota di un punto tra due curve della 17. Nell'allenamento «Percentuale o gradi?» ci sono domande nuove: dai gradi alla percentuale, la parete verticale, la tangente (7 domande, 5 giuste).
- Nella 17 l'ipotesi tra due curve si chiama «il terreno sale in modo regolare», con il rimando alla 18 dove si scopre il nome preciso.
- **Test d'ingresso**: domanda nuova nella 17 (si può sapere la quota di ogni punto, anche tra due curve?); la durata indicata ora è «una ventina di minuti» (59 domande).

- **Altimetria (17) senza doppioni con le basi (12)**:
  - teoria: le basi diventano un ripasso con il link alla 12; in più c'è **la quota di un punto tra due curve** (si suppone la pendenza costante tra le due curve: proporzione, triangoli simili), con un disegno di esempio;
  - allenamento nuovo **«La quota di un punto tra due curve»** (17.a7): con il righello che si sposta si misurano la distanza tra le curve e quella dalla curva bassa a P, lungo la linea più ripida, e si scrive la quota (curve ogni 10 m e ogni 25 m, e una domanda con tre curve; tolleranza ±2 m o ±4 m); nella risposta la linea giusta è disegnata in verde;
  - «Sali o scendi?» insiste su ripido e quote; «Quale è il profilo giusto?» è più difficile: l'altro profilo è di un percorso parallelo e vicino. Nella 12 resta la versione facile (`12-profilo.js`).
- **Tecniche con bussola e carta (15)**: la teoria non ripete più tutte le tecniche (sono nella 13): le ripassa in breve dicendo **dove** va fatta la correzione in ognuna (carta → bussola o bussola → carta), con gli errori tipici.

- **Due sezioni nuove per il reparto**, perché anche chi è piccolo possa capire che cos'è l'altimetria e lavorare con bussola e carta senza le correzioni del clan:
  - **sezione 12 «L'altimetria: le basi»** (dopo le sezioni 4 e 7): teoria (curve di livello, forme del terreno, sali o scendi, il profilo); allenamenti «Le curve di livello» (che cosa sono, equidistanza, ripido, quote, sali o scendi), «Le forme del terreno» (cima, valle, cresta, colle) e «Quale è il profilo giusto?»; missione in coppia **«Su e giù»** (il navigatore guarda le curve e dice prima all'esploratore se salirà o scenderà; l'esploratore controlla con l'altimetro); prova finale «La patente dell'altimetria» (8 domande, 6 giuste);
  - **sezione 13 «Bussola e carta: le basi»** (dopo la sezione 6): teoria e gli stessi allenamenti della sezione 15 (l'azimut del sentiero, traccia l'azimut sulla carta, che cima è quella?, dalla carta al terreno, la bussola lungo il sentiero), **senza declinazione né convergenza**: c'è un nord solo, quello della freccia (N), e niente reticolo (le righe sono quelle grigie della griglia). Come nelle sezioni 6–10 la cartina può essere **disegnata con la freccia del nord ruotata di X**: le prime domande hanno il nord in alto, le altre X da 10° a 350° (dalla carta alla bussola si toglie X, dalla bussola alla carta si aggiunge). Missione «Al bivio» (il primo bivio con il nord in alto, gli altri con X) e prova «Una catena di bivi» (tutti con X). I livelli della sezione 15 hanno un'opzione `base`, e i loro testi si adattano (`perBase` in `motore/nord.js`).
  - anche la missione «Su e giù» della 12 è su una cartina disegnata, con la freccia del nord che può essere ruotata.
- **Le sezioni dalla 12 in poi hanno due numeri in più**: «I tre nord» 12 → **14**, «Tecniche con bussola e carta» 13 → 15, «Le coordinate» 14 → 16, «Altimetria» 15 → 17, …, «Ritrovare il sentiero» 20 → 22; l'Approfondimento 21 → **23** (lezioni 21.k → 23.k, anche la nuova 23.9) e «Dal disegno alla carta reale» 22 → **24**. Aggiornati id, file, requisiti, testi, README, novità e la home («Ventiquattro sezioni»). I progressi salvati si spostano da soli (dati versione 9), e anche l'ultimo risultato del test d'ingresso (risultati versione 5: chi partiva dalla 12 o dopo ora parte dalla 12 nuova).
- **Test d'ingresso**: tre domande sulle basi dell'altimetria e due su bussola e carta; il reparto ora arriva alla 13. Corretto anche lo spostamento dei risultati salvati nella 0.15 (chi partiva dalla 12 o dalla 13 di allora riparte dalla 11).

- **Approfondimento, lezione nuova 23.9 «Errori e interferenze: quanto sbagli e come te ne accorgi»** (si sblocca con la prova finale della sezione 13 e la lezione 21.1):
  - **teoria**: da dove vengono gli errori (bussola, carta, passo, sbagli), il cono dell'errore e la «macchia», gli errori che si sommano e i punti di controllo, come si arriva lo stesso (punto d'attacco, corrimano, mira di lato, punto di arresto), le **interferenze magnetiche** (cose che hai con te e cose ferme sul terreno), la **bussola guasta** (bolla, polarità invertita, ago storto), come accorgersene (azimut noto, controllo del reciproco, **triangolo d'errore**) e gli errori di testa;
  - allenamento **«Quanto è grande la macchia?»** (21.9.a1): errore di lato e in avanti, la macchia disegnata, quale errore pesa di più, perché i controlli;
  - allenamento **«Errori che si sommano»** (21.9.a2): un giro di quattro tratti con piccoli errori a caso; di quanto si finisce lontano, e con un controllo al ponte;
  - allenamento **«L'ago impazzito»** (21.9.a3): prendere un azimut noto accanto a una macchina, sotto un traliccio, appoggiati a una recinzione, con il telefono o il coltellino in mano (o senza disturbi); se non torna con la carta si rimedia: ci si allontana (la deviazione cala in fretta) o si mette via quello che si ha in mano;
  - allenamento **«Controlla la bussola»** (21.9.a4): provare una bussola su un azimut noto nel panorama (buona, polarità invertita, sbaglia di parecchi gradi), la bolla d'aria, le calamite;
  - allenamento **«Che errore è?»** (21.9.a5): dal disegno di dove è finito l'esploratore, capire l'errore (reciproco, correzione dimenticata o al contrario, passi, interferenza);
  - missione in coppia **«Il triangolo d'errore»** (21.9.m1): l'esploratore è vicino a un traliccio senza saperlo e tutti i suoi azimut sono sbagliati; il navigatore vede un triangolo grande, lo fa allontanare e lo ritrova.
- Nel percorso le missioni restano senza errori nascosti. In programma per il futuro: una **modalità «sfida»** con un po' di tutto, errori compresi, che si apre solo dopo aver completato tutto il percorso.

## 0.18.2 — 21 dicembre 2026

- **Segna qui l'esploratore, dal goniometro.** Quando il navigatore ha misurato con il goniometro (dal punto di riferimento, con l'angolo e la distanza giusti), sotto la lettura compare «🧒 Segna qui l'esploratore»: il segno va proprio dove arriva il goniometro, senza doverlo centrare a mano. Dove si segna anche la bandiera c'è «🚩 Segna qui la bandiera». Con il reticolato UTM si vedono subito anche le coordinate del segno.

## 0.18.1 — 21 dicembre 2026

- **Fine missione: il cammino dell'esploratore.** Nelle missioni sul campo, quando l'esploratore arriva, sul suo telefono c'è la carta con il **cammino fatto davvero** (arancione, con il numero di ogni tratto; rosso dove ha sbattuto) e la **strada più corta** (verde, tratteggiata), più la tabella dei tratti: azimut, metri (e doppi passi), urti. Il navigatore non ce l'ha sul suo telefono: la si guarda insieme.
- **Aggancio ai simboli**, per il navigatore: sotto la carta c'è «🧲 Aggancia al centro dei simboli». Acceso (come prima), un tocco vicino a un simbolo (entro 40 m) mette il goniometro o la retta proprio al centro; ora vale anche per le tappe. Si può spegnere, e resta come lo lasci.
- **Correzione: ostacoli invisibili sulla carta.** Nelle missioni sul campo (dalla sezione 6 in poi) tra gli ostacoli messi a caso poteva capitare anche il «pendio troppo ripido» (⛰️), che sulla carta non si colora perché si deve capire dalle curve di livello. Così l'esploratore vedeva ostacoli che sul foglio del navigatore non c'erano, anche nelle carte senza curve (per esempio nella sezione 10). Ora gli ostacoli a caso sono solo laghi, rocce e rovi; i pendii ripidi nascono solo dalle curve di livello, nelle sezioni che le hanno. C'era dalla 0.9.0.

## 0.18.0 — 21 dicembre 2026

- **Sezione 14 nuova, «Le coordinate»** (reparto avanzato, noviziato e clan), con un motore nuovo (`js/motore/coordinate.js`: carta con il reticolo chilometrico numerato ai bordi, carta con meridiani e paralleli ogni primo e tacche ogni 30"):
  - **teoria**: coordinate polari (dal punto noto, azimut e distanza; il reciproco), chilometriche UTM (prima la Est, poi la Nord; 4, 6 e 8 cifre; il romer; dalle coordinate del GPS alle 6 cifre), geografiche (latitudine e longitudine, gradi, primi e secondi o decimali, 1' ≈ 1,85 km), quale usare e quando (anche per chiamare il 112);
  - allenamento **«Le coordinate polari»** (14.a1): dove arrivi, da lì a qui (il reciproco), misura con il goniometro le polari di un punto;
  - allenamento **«Le coordinate chilometriche»** (14.a2): il quadretto a 4 cifre, le 6 cifre di un punto, tocca il punto delle 6 cifre, il quadretto diviso in 100 m come il romer, dalle coordinate complete alle 6 cifre;
  - allenamento **«Le coordinate geografiche»** (14.a3): da gradi e primi a decimali e ritorno, leggi le coordinate di un punto, tocca il punto, latitudine e longitudine, quanto è lungo un primo;
  - missione **«Tre punti a 6 cifre»** (14.m1, in coppia): il navigatore detta le coordinate di tre stelle, l'esploratore le segna su una carta senza stelle;
  - missione **«Sono qui: ti do le polari»** (14.m2, in coppia): l'esploratore misura le sue polari da un punto noto, il navigatore lo ritrova sulla carta;
  - prova finale **«La patente delle coordinate»** (14.p, da soli): 10 domande su polari, chilometriche e geografiche, 8 giuste.
- **Le sezioni dalla 14 in poi hanno un numero in più**: Altimetria 14 → 15, …, «Ritrovare il sentiero» 19 → 20; l'Approfondimento 20 → **21** (lezioni 20.k → 21.k), «Dal disegno alla carta reale» 21 → **22**. Aggiornati id, file, requisiti, testi, test d'ingresso, README e novità. Nell'Approfondimento le lezioni sulle coordinate rimandano alla sezione 14 per le basi.
- **I progressi salvati si spostano da soli** (dati versione 8), e anche l'ultimo risultato del test d'ingresso (risultati versione 4: chi partiva dalla 14 o dopo ora parte dalla 14 nuova).
- **Test d'ingresso aggiornato** (53 domande): le sezioni nell'ordine nuovo (11, 12, 13, 14); nella 6 si parla di «cartina disegnata»; nella 11 una domanda sulla carta in mano (si gira il polso); nella 12 la declinazione misurata sui meridiani e una domanda sulle righe accese (convergenza, declinazione o angolo rete–magnetico); nella 14 quattro domande: polari, prima la Est, dalle coordinate del GPS alle 6 cifre, gradi e primi.
- **Dalla sezione 14 in poi le carte sono tutte vere, con il reticolo e le coordinate**:
  - tutte le missioni e le prove delle sezioni 14–21 usano carte vere (reticolo girato per la convergenza, angolo rete–magnetico sotto la carta e schemino del margine); anche quelle che prima avevano il nord in alto senza correzioni (Marcia in salita, Scegli il passaggio, La strada breve, Tabella di marcia, Il corrimano, Mira di lato, e le missioni con il GPS dell'Approfondimento) e «Dove sono?» della 17;
  - sulle carte ci sono il **reticolato UTM con le coordinate** ai bordi (al posto di lettere e numeri), anche in «Dove sono?», nella tabella di marcia, in «Sono qui: ti do le polari» e nell'allenamento sulla strada percorsa (17); segnando l'esploratore o la bandiera, sotto la carta compaiono le sue coordinate (a 6 cifre e complete);
  - gli allenamenti che usano ancora un **disegno semplificato** (curve di livello e profili della 15, la pendenza della 16) lo dicono sotto il titolo: «Qui la carta è un disegno semplificato, senza reticolo e coordinate».
- Teoria 17 e 19 aggiornate (carte vere, azimut corretto per l'angolo rete–magnetico); 21.6 e la prova dell'Approfondimento parlano di angolo rete–magnetico.
- **Nei livelli si torna su**: con «Avanti →», «Bivio successivo ▶», «Prossimo sentiero ▶» e simili la pagina torna in alto, all'inizio della domanda nuova.

## 0.17.0 — 21 dicembre 2026

- **Le righe si accendono e si spengono**: un motore nuovo (`js/motore/strati.js`) disegna una carta con tre famiglie di righe, da accendere e spegnere con tre tasti: il **reticolo** (blu), i **meridiani e i paralleli** (rosso) e le **linee magnetiche** (viola tratteggiato). Due viste: un **foglio** di carta topografica (angoli ingranditi per vederli) e un **fuso intero** visto da lontano, con i meridiani che si stringono verso il Polo e il reticolo dritto, parallelo al meridiano centrale.
- **Sezione 12**, allenamento nuovo **«Accendi e spegni le righe»** (12.a5, da soli, dopo «Quale nord?»): accendere solo le righe su cui si misura, quelle che vanno al Polo, quelle che segue l'ago; accendere le due famiglie il cui angolo è la convergenza, la declinazione o l'angolo rete–magnetico; nel fuso, toccare dove la convergenza è zero, scegliere il foglio dove è più grande e dire se il nord vero è a est o a ovest della rete. 8 domande, 6 giuste.
- Teoria della sezione 12: la figura del fuso (convergenza zero sul meridiano centrale, verso est e verso ovest il nord vero gira dalle due parti) e il paragrafo sulle righe da accendere.

## 0.16.0 — 21 dicembre 2026

- **Le sezioni 11, 12 e 13 cambiano ordine**: «Le conoscenze dell'escursionista saggio» passa dalla 13 alla **11**, «I tre nord» dalla 11 alla **12**, «Tecniche con bussola e carta» dalla 12 alla **13**. Così la sezione dei sentieri viene prima di quella dei tre nord, e non ha bisogno di spiegarli. Aggiornati id dei livelli, file della teoria e dei livelli, requisiti, testi che citano le sezioni, test d'ingresso, README e novità.
- **I progressi salvati si spostano da soli** (dati versione 7), e anche l'ultimo risultato del test d'ingresso (risultati versione 3; chi partiva dalla 11, 12 o 13 ora parte dalla 11).
- **Cartine disegnate e carte vere**. Teoria della sezione 6: la freccia indica il **nord vero**; sulle carte topografiche vere il nord è in alto, le carte girate sono le **cartine disegnate** (schizzi, mappe turistiche, pannelli dei sentieri). Lo stesso nella teoria della 10, e nelle missioni delle sezioni 6–10 la carta con la freccia girata si chiama «cartina disegnata».
- **Dalla sezione 11 in poi carte vere**: nord in alto e reticolo girato di 1°–3° (la convergenza), con la declinazione (2°–4° est come in Italia, o più grande dove serve). Nelle missioni delle sezioni 12 e 14–20 sotto la carta c'è l'**angolo rete–magnetico** (e il pannello con lo schemino del margine); nella prova finale della 12 lo schemino va letto da soli. Nella tabella di marcia (18) l'azimut è quello da mettere sulla bussola.
- **Colori uguali in tutti i disegni**: blu il reticolo (nord della rete), rosso ★ il nord vero, viola tratteggiato il nord magnetico (prima era blu). Legende sotto le carte delle sezioni 11–13.
- **Sezione 12 «I tre nord: declinazione e convergenza»**:
  - teoria riscritta: nord della rete, le carte vere, la **convergenza** (perché le righe del reticolo non sono meridiani), la declinazione, lo **schemino del margine** e l'**angolo rete–magnetico** (dalla stessa parte si sommano, da parti opposte si sottraggono), come si corregge;
  - allenamento nuovo **«Lo schemino del margine»** (12.a4, da soli): riconoscere le frecce, trovare l'angolo rete–magnetico, usarlo dalla carta alla bussola e ritorno (6 domande, 5 giuste);
  - «Quale nord?» con le domande su nord della rete, convergenza e carte vere; «Aggiungi o togli» con la convergenza al posto della freccia ruotata;
  - prova finale su una carta vera, con lo schemino da leggere.
- **Sezione 13 «Tecniche con bussola e carta»**: le righe blu sono il **reticolo** (non più meridiani girati) e ogni esercizio va dal più facile al più difficile: angolo rete–magnetico 0°, poi scritto, poi lo schemino del margine con convergenza e declinazione separate. Vale per «L'azimut del sentiero», «Traccia l'azimut sulla carta», «Che cima è quella?», «Dalla carta al terreno», «La bussola lungo il sentiero», le missioni dei bivi e la prova finale. Teoria aggiornata.
- **Sezione 11**: in «Cammina con la carta in mano» le righe blu sono le linee del **nord magnetico**, come sulle carte da orienteering (niente correzioni), con la legenda e un riquadro nella teoria. **Prova finale nuova**: «La patente dell'escursionista saggio», un quiz su tutta la sezione (10 domande, 8 giuste), al posto di «Dal parcheggio alla meta senza sbagliare».
- **Approfondimento, lezione 20.1**: la teoria su convergenza e angolo rete–magnetico è ora nella sezione 12; qui resta un ripasso, e la vite si regola sull'angolo rete–magnetico se si misura sul reticolo.
- **Test d'ingresso**: due domande nuove sulla 12 (schemino, convergenza); nella 13 le domande parlano di reticolo e angolo rete–magnetico.

## 0.15.0 — 21 dicembre 2026

- **Sezione 13 nuova, «Le conoscenze dell'escursionista saggio»**. La 12 era troppo piena: ora la **12 «Tecniche con bussola e carta»** ha solo quello che si fa con carta e bussola insieme (l'azimut del sentiero, traccia l'azimut sulla carta, che cima è quella, dalla carta al terreno, la bussola lungo il sentiero, le missioni dei bivi e la prova), e la **13** le abitudini di chi cammina con la testa:
  - gli allenamenti spostati dalla 12: «Segnavia e cartelli» (13.a1), «Il pollice sulla carta» (13.a2), «Spuntare i punti di controllo» (13.a3), «Il punto di arresto» (13.a4), «Cammina con la carta in mano» (13.a5);
  - la missione nuova in coppia **«Carta in mano, voce al compagno»** (13.m1): il navigatore ha la carta con la meta e segue l'esploratore con il pollice; l'esploratore non ha la carta, cammina, dice dove si trova e ai bivi legge i **numeri dei segnavia**; il navigatore gli dice quale prendere. Se si arriva alla meta sbagliata si torna al bivio (un errore); si supera con al massimo due errori;
  - la prova finale nuova **«Dal parcheggio alla meta senza sbagliare»** (13.p, da soli): «Cammina con la carta in mano» con almeno l'85% dei controlli giusti e nessun bivio sbagliato;
  - la teoria nuova della sezione 13 (le parti spostate dalla 12, più «Cammina con la carta in mano»).
- **Le sezioni dalla 13 in poi hanno un numero in più**: 13 «Altimetria» → 14, 14 → 15, 15 → 16, 16 → 17, 17 → 18, 18 «Ritrovare il sentiero» → 19; le speciali: l'Approfondimento 19 → **20** (lezioni 19.1 → 20.1…), «Dal disegno alla carta reale» 20 → **21**. Aggiornati gli id dei livelli, i file della teoria e dei livelli, i requisiti (sezioni consigliate, lezioni, sblocco delle speciali), i testi che citano le sezioni, il test d'ingresso, il README e le novità.
- **I progressi salvati si spostano da soli** (dati versione 6): i livelli presi dalla 12 vanno ai loro nuovi id, quelli dalla 13 in poi scalano di uno, anche teoria letta e lezioni. Anche l'ultimo risultato del test d'ingresso viene riletto con i numeri nuovi.
- **Test d'ingresso**: le domande su segnavia, pollice e punto di arresto sono nella sezione 13; nella 12 c'è la correzione della declinazione sulla ghiera, la bussola come goniometro e l'azimut dalla bussola alla carta (46 domande).
- **Teoria**: i riferimenti alle altre sezioni («sezione 6», «sezione 16»…) sono **link** alla sezione.

## 0.14.2 — 21 dicembre 2026

- **Sezione 12**, allenamento nuovo **«Dalla carta al terreno»** (12.a9, da soli, dopo «Che cima è quella?»), il contrario: prima navigatore, poi esploratore. Sulla carta (non orientata: l'ago non serve) appoggi la bussola sul 📌 e la giri sul perno finché la freccia di direzione passa sulla meta (una lettera); poi giri la ghiera finché le linee sono parallele ai meridiani con la N in alto: all'indice c'è l'azimut della carta. Poi **🏞️ Vai sul posto**: con la stessa bussola correggi la declinazione (**dalla carta alla bussola: est si toglie, ovest si aggiunge**), ti giri finché il rosso è nella casa e tocchi la bandierina 🚩 che hai davanti (sul posto le bandierine sono tutte uguali). Domande 1–2 senza declinazione, 3–5 con (promemoria solo nella 3ª); si supera con 4 su 5. La risposta dice dove si è sbagliato: bussola non sulla meta, N in basso, linee storte, declinazione dimenticata o al contrario, bandierina.
- Teoria della sezione 12: il paragrafo «Dalla carta al terreno».

## 0.14.1 — 21 dicembre 2026

- **Sezione 12**, «Cammina con la carta in mano» (12.m3): **l'ago si muove mentre cammini**. Prima girava solo ai punti di riferimento e ai bivi; ora segue le curve del sentiero (la direzione degli ultimi 30 m, senza anticipare le svolte), come la bussola da pollice vera mentre il sentiero gira un po' a destra e a sinistra. Ai punti di riferimento e ai bivi si ferma sulla direzione del tratto, quella su cui si controlla la carta.

## 0.14.0 — 21 dicembre 2026

- **Approfondimento, lezione 19.1** («La declinazione nel tempo e il nord del reticolo»): allenamento nuovo **«La bussola con la vite»** (19.1.a3, da soli). Una bussola con la **vite della declinazione**: la vite gira la casa rispetto alle linee meridiane, con una scala viola in fondo alla capsula (E da una parte, O dall'altra). Cinque domande: regolare la vite sulla declinazione del posto; prendere l'azimut nel panorama con la vite regolata e scrivere quello da tracciare sulla carta (è lo stesso dell'indice: **niente conti**); la trappola della doppia correzione; cosa fare cambiando zona; di nuovo il panorama con la declinazione dall'altra parte. Si supera con 4 su 5; se si corregge anche a mano, la risposta spiega che si sbaglia del doppio.
- La bussola del gioco sa disegnare la vite della declinazione (la casa girata e la sua scala), e con la vite regolata «rosso nella casa» tiene conto della vite.
- Teoria della lezione 19.1: il paragrafo «La bussola con la vite della declinazione».
- **Sezione 12**, «Cammina con la carta in mano» (12.m3):
  - **sentieri in tutte le direzioni**: prima il sentiero partiva sempre dal basso della carta e andava più o meno verso nord; ora parte da un punto qualsiasi e in una direzione qualsiasi (almeno 40° lontana dal nord). Controllato su 2000 sentieri: le partenze sono sparse su tutta la carta e le prime direzioni in tutti gli ottanti;
  - **alla partenza si orienta la carta**: guardi l'inizio del sentiero (nella vista) e la carta ce l'hai con il nord in alto, non orientata. Prima la orienti, poi premi ▶ Cammina: è il primo controllo («la partenza»); se premi con la carta storta il gioco lo dice e non si parte finché non è orientata. Prima la carta partiva già orientata su una direzione diversa da quella della vista.
- **Novità** (`js/novita.js`): resta solo il blocco della 0.14.0.

## 0.13.12 — 21 dicembre 2026

- **La bussola è trasparente**, in tutti i livelli e nello strumento Bussola: la basetta e il fondo della capsula si vedono attraverso, come una bussola vera. Restano il bordo, la ghiera (ora un anello), le linee meridiane, la casa e l'ago. Quando la bussola è appoggiata sulla carta (orientare la carta, la bussola lungo il sentiero, tracciare l'azimut, «Che cima è quella?») si vedono sotto la carta e i meridiani.

## 0.13.11 — 21 dicembre 2026

- **Sezione 12**, allenamento nuovo **«Che cima è quella?»** (12.a8, da soli, dopo «Traccia l'azimut sulla carta»): tutta la catena dal panorama alla carta. Come esploratore, nel punto 📌, prendi l'azimut di una cosa lontana segnata con il ❓ (rosso nella casa, lente sull'indice; se vuoi lo scrivi nel 📒 taccuino). Poi **🗺️ Porta l'azimut sulla carta**: la stessa bussola, con la ghiera com'era, va sulla carta: correggi l'indice per la declinazione (**dalla bussola alla carta: est si aggiunge, ovest si toglie**), la appoggi sul perno, la giri con la N della ghiera in alto e tocchi la lettera dove arriva la freccia. Domande 1–2 senza declinazione, 3–5 con (il promemoria solo nella 3ª); si supera con 4 su 5. Se si sbaglia, la risposta dice dove: declinazione dimenticata, corretta al contrario, rilevamento sbagliato, bussola sulla carta.
- **Sezione 12**, «La bussola lungo il sentiero» (12.a2): la declinazione ora **si corregge sulla ghiera**, non più a occhio con l'ago fuori dalla casa. Con le linee parallele ai meridiani all'indice c'è l'azimut della carta; lo si corregge come nella sezione 11 (**dalla carta alla bussola: est si toglie, ovest si aggiunge**) e poi il rosso va nella casa, come sempre. Tolta la tacca blu della 0.13.4. Il gioco controlla l'indice (entro 3°) e, se si dimentica la correzione o la si fa al contrario, mostra il conto giusto.
- In tutte e due, e in «Traccia l'azimut sulla carta», c'è la **lente sull'indice** per leggere il grado esatto della ghiera.
- Teoria della sezione 12: «E la declinazione?» rifatto (prima la ghiera, poi la vite o la tacca come alternative) e il paragrafo nuovo «Che cima è quella?».

## 0.13.10 — 21 dicembre 2026

- **Sezione 12**, «Traccia l'azimut sulla carta» (12.a7): l'ago ora **non serve davvero**. La carta è appoggiata come capita, **non orientata**: il nord vero, dove punta l'ago, è girato di almeno 40° rispetto al nord della carta, così con la bussola messa bene l'ago non è mai nella casa. Nella prima domanda c'è scritto chiaro: **non mettere l'ago nella casa**, conta solo la N della ghiera verso il nord della carta (l'ago finisce nella casa da solo solo se prima si è orientata la carta). Se lo si mette nella casa, la risposta spiega l'errore. Anche la teoria della sezione 12 lo dice.

## 0.13.9 — 21 dicembre 2026

- **Sezione 12**, «Traccia l'azimut sulla carta» (12.a7):
  - all'inizio la bussola **non è sulla carta**: si vede tutta la carta, e la bussola ce l'hai in mano (nella 🔍 lente) per impostare l'azimut all'indice. Con **📌 Appoggia la bussola** si mette sul punto, con il fondo della linea di direzione **fermato dal perno**, e solo allora si gira sul perno; con **↩︎ Togli la bussola** la si toglie di nuovo. Se si risponde senza averla appoggiata, la risposta lo dice;
  - oltre alla lente rotonda sulla capsula c'è la **lente sull'indice**, come nelle bussole della sezione 3, per leggere il grado esatto della ghiera;
  - nella 4ª e nella 5ª domanda c'è la **declinazione**: l'azimut l'hai misurato sul posto con la bussola (magnetico) e sulla carta si traccia quello vero: con la declinazione est si aggiunge, con quella ovest si toglie (il promemoria c'è solo nella 4ª). Se all'indice resta l'azimut magnetico, la risposta mostra il conto giusto.

## 0.13.8 — 21 dicembre 2026

- **Test d'ingresso** («🧪 Da dove parto?») allineato ai livelli nuovi: cinque domande in più (da 38 a 43).
  - Sezione 4: i punti cardinali sulla carta con il nord in alto («la fontana è proprio a destra del rifugio: è a…»).
  - Sezione 6: i punti cardinali sulla carta girata («la freccia del nord punta verso destra: cosa sta in alto?»).
  - Sezione 12: il segnavia bianco e rosso con il numero; la declinazione quando orienti la carta con la bussola (l'ago resta a destra o a sinistra della casa); il punto di arresto.
    Controllato su 3000 test: domande in ordine di sezione, una sola risposta giusta, nessuna risposta doppia.
- **Sezione 12**, allenamento nuovo **«Traccia l'azimut sulla carta»** (12.a7, da soli, prima della «Bussola lungo il sentiero»): la bussola come goniometro sulla carta. Ti danno un azimut e un punto di partenza (📌): imposti l'azimut all'indice girando la ghiera, poi giri **tutta la bussola intorno al perno** (il fondo della linea di direzione sul punto) finché le linee della capsula sono parallele ai meridiani blu, con la **N della ghiera in alto**; la freccia di direzione, con il bordo che continua a matita sulla carta, arriva su uno dei luoghi segnati con una lettera: tocchi quale. C'è la 🔍 lente sulla capsula. 5 domande, si supera con 4; la risposta dice cosa non andava (ghiera, linee storte, N in basso, luogo). Teoria della sezione 12: «Tracciare un azimut sulla carta, con la bussola».

## 0.13.7 — 21 dicembre 2026

- **Sezione 12**, «Cammina con la carta in mano» (12.m3), con **📱 il telefono vero**: prima, girando il telefono, la carta girava anche sullo schermo (quindi il doppio, rispetto alla stanza) e la vista del sentiero girava con il telefono: i bivi non tornavano. Ora **il telefono è la carta**: la carta resta ferma sullo schermo e gira con la mano; la **vista del sentiero**, in un **oblò rotondo**, e l'ago della bussola da pollice girano al contrario e **restano fermi rispetto alla stanza**, come il sentiero vero davanti a te. Con la carta orientata i sentieri sulla carta vanno come quelli nella vista. Se il telefono è **inclinato** (il sensore misura bene solo in piano) compare un avviso. Con i tasti ↺ ↻ non cambia niente.

## 0.13.6 — 21 dicembre 2026

- **Sezione 12**, «La bussola lungo il sentiero» (12.a2): prima la bussola era già appoggiata e copriva la meta. Ora:
  - all'inizio la bussola **non è sulla carta**: si vedono bene i sentieri e le mete;
  - **si tocca sulla carta il sentiero che porta alla meta** e la bussola ci si appoggia **con il bordo lungo il sentiero**, di fianco, così il sentiero e la meta restano visibili (le mete sono disegnate sopra la bussola). Se si sbaglia, si tocca un altro sentiero della carta oppure **↩︎ Togli la bussola**; se si va avanti con la bussola sul sentiero sbagliato, la risposta lo dice;
  - il **bordo della bussola continua sull'erba** come una riga tratteggiata arancione: con la carta orientata cade proprio sul sentiero vero, così si sceglie con precisione anche sul telefono, dove i sentieri sono piccoli.

## 0.13.5 — 21 dicembre 2026

- **Sezione 12**, «La bussola lungo il sentiero» (12.a2): la 🔍 lente stava sopra la scena, in alto a sinistra, e a volte copriva la freccia del nord della carta (che gira con la carta). Ora sta **sotto la scena, accanto ai tasti** della ghiera e della carta: non copre più niente.

## 0.13.4 — 21 dicembre 2026

- **Sezione 12**, «La bussola lungo il sentiero» (12.a2): con la declinazione era difficile vedere di quanti gradi l'ago doveva restare fuori dalla casa, con la bussola così piccola. Ora:
  - c'è la **🔍 lente** in alto a sinistra: ingrandisce tre volte la bussola, girata dritta, con la carta e i meridiani sotto. Si vede bene se le linee della bussola sono parallele ai meridiani e dove sta l'ago;
  - nella **prima domanda con la declinazione** (la 3ª), sulla capsula c'è la **tacca della declinazione** (tratteggio blu), girata dalla casa dei gradi della declinazione, a destra se est e a sinistra se ovest: con la carta orientata l'ago entra nella tacca. È il trucco della tacca segnata a pennarello sulla capsula, o della vite della declinazione. Nella 4ª e nella 5ª la tacca non c'è: i gradi si stimano da soli, con la lente.
- Teoria della sezione 12, «E la declinazione?»: il trucco della tacca della declinazione.

## 0.13.3 — 21 dicembre 2026

- **Punti cardinali sulla carta** (4.a3) e **sulla carta girata** (6.a3): le etichette dei luoghi (🅰️, 🅱️, 1️⃣, 2️⃣…) a volte finivano fuori dal foglio e non si vedevano bene, quando il luogo era vicino al bordo. Ora l'etichetta va sopra il luogo e, se lì non c'è posto, sotto, di lato o in diagonale: resta sempre tutta sul foglio, anche con la carta girata. Controllato su 300 serie di domande: prima 300 etichette su 6594 uscivano dal foglio, ora nessuna.
- **Numeri e nomi dei sentieri leggibili** in tutte le carte dei sentieri (sezione 12: «Il pollice sulla carta», «Spuntare i punti di controllo», «Cammina con la carta in mano», «Che sentiero sto facendo?»). Prima il cartellino stava sempre a metà del tratto (o vicino a un capo) e spesso ci finivano sopra icone (ponte, fontana, croce…), mete o lettere. Ora si sceglie il posto lungo il sentiero (o appena di fianco, se lì è tutto pieno) più lontano da icone, mete, bivi, lettere, frecce del nord, incroci e dagli altri cartellini, sempre dentro la carta, e i cartellini si disegnano sopra le icone. Controllato su 4200 cartellini: prima ne erano coperti più di 2900, ora 9 (e solo di poco, con il numero sempre sopra).

## 0.13.2 — 20 dicembre 2026

- **Righello della sezione 4** («Misura con la scala», «Dettato di carta» e la prova finale «Dettato con scala variabile»): ora si sistema con calma. Due tocchi mettono i due punti, poi si **trascinano** e la misura cambia mentre li sposti; **toccare un punto** senza spostarlo lo toglie; il tasto **🗑️ Cancella** li toglie tutti e due. Con la misura fatta, toccare la carta non la cancella più per sbaglio. I punti sono più grandi da prendere con il dito. (Il «righello a pezzi» della sezione 15 è un altro strumento e non cambia.)
- **Calcolatrice**: se il risultato era negativo (per esempio 100 − 340 = −240), continuare il conto con «+ 360» dava «Errore», perché il risultato veniva riscritto con un altro segno meno. Ora si continua senza problemi, e i risultati negativi si vedono con lo stesso «−» dei tasti.

## 0.13.1 — 20 dicembre 2026

- **Sezione 4**, la prova finale «Dettato con scala variabile» (4.p) ora è diversa dalla missione «Dettato di carta» (che resta com'è): **la scala cambia per tutti e due**, a caso tra 1:10.000, 1:12.500, 1:15.000, 1:20.000 e 1:25.000 (le due carte sono sempre in scale diverse), e il **righello dice solo i centimetri** sulla carta: i metri si calcolano con la scala. Teoria della sezione 4, «Nel gioco», aggiornata.

## 0.13.0 — 20 dicembre 2026

- **Novità della versione** nella pagina iniziale: un riquadro «✨ Versione …» (con «Nuovo!» finché non lo apri) porta alla pagina **Novità** (`#/novita`), con due righe su cosa c'è di nuovo, le schede dei **livelli nuovi o rifatti** (toccandole si va alla loro sezione, con il livello evidenziato) e le altre novità. Le versioni precedenti restano in fondo, chiuse. Le novità **si scrivono a mano** in `js/novita.js`: c'è spiegato come in cima al file.

## 0.12.14 — 20 dicembre 2026

- **Sezione 12**, «Cammina con la carta in mano» (12.m3): ora la carta orientata è **girata come quello che vedi**. Lo schermo è come la carta in mano, con «davanti a te» in alto come nella vista (come nell'animazione della teoria): quando prendi la nuova direzione la carta resta com'era e l'ago della bussola da pollice non è più parallelo ai meridiani; sei tu a girare la carta finché lo è, e allora il sentiero che fai va in alto. **Al bivio** si orienta la carta _prima_ di scegliere: con la carta orientata, i sentieri sulla carta vanno come quelli nella vista. Nessuna carta che si sistema da sola dopo la scelta. Anche con il **telefono vero** ora gira la carta sullo schermo (prima girava l'ago).

## 0.12.13 — 20 dicembre 2026

- **Sezione 12**, «Cammina con la carta in mano» (12.m3) rifatta di nuovo, al posto della carta che girava da sola nella 0.12.12:
  - un **sentiero suo**, dal parcheggio alla meta, con due bivi e tre punti di riferimento. Tra un punto e l'altro curva un po', ma a ogni punto di riferimento e a ogni bivio cambia direzione di molto (55°–120°);
  - **mentre cammini la carta resta ferma** in mano. L'ago della bussola da pollice resta fermo; quando a un punto o a un bivio prendi la nuova direzione, giri tu e **la carta gira con te**, e si vede girare: la sua N non è più verso l'ago;
  - così **a ogni punto di riferimento e a ogni bivio** la carta va riorientata (tasti ↺ ↻ o telefono vero) e al punto si mette il pollice dove si è, con la risposta subito.

## 0.12.12 — 20 dicembre 2026

- **Sezione 12**, «Cammina con la carta in mano» (12.m3): la carta va **riorientata a ogni punto di riferimento**. Prima i sentieri giravano poco e bastava orientarla una volta. Ora, mentre si cammina, la carta **gira in mano** (si guarda il sentiero, non la carta) e si vede girare sullo schermo; il giro tiene conto delle curve del sentiero, così a ogni punto di riferimento e a ogni bivio la carta arriva sempre storta, tra 50° e 140°. L'ago della bussola da pollice resta fermo verso il nord: si gira il polso finché è parallelo ai meridiani.

## 0.12.11 — 20 dicembre 2026

- **Sezione 12**, «Cammina con la carta in mano» (12.m3) si rifà e diventa un **allenamento** (si gioca da soli; l'id resta lo stesso, quindi chi l'aveva già fatta non perde niente). Il cammino va da solo e si ferma solo **ai punti di riferimento** (ponte, guado, fontana, uscita dal bosco…) e **ai bivi**. Sulla carta in mano c'è la **bussola da pollice** e ci sono i meridiani blu: quando il sentiero gira, l'ago non è più parallelo ai meridiani e si orienta la carta **girando il polso**, con i tasti ↺ ↻ oppure con **📱 il telefono vero** (sensore di rotazione: si gira il telefono tenuto in piano, come una carta; su iPhone chiede il permesso). Al punto di riferimento si tocca la carta dove si è (il pollice) e la risposta arriva subito: pollice entro 70 m, carta entro 30°, con il cerchio verde dove si era davvero. Al bivio si tocca il sentiero nella vista. Si supera con il 60% dei controlli giusti.
- **Teoria della sezione 12**, «Il pollice sulla carta»: un'**animazione** della carta piegata in mano con il pollice e la bussola da pollice; quando il sentiero gira, si gira il polso finché l'ago è parallelo ai meridiani.

## 0.12.10 — 20 dicembre 2026

- **Sezione 6**, la missione 6.m3 cambia ancora e diventa **«Orienta la carta con un azimut»**: l'esploratore è nel bosco e vede un solo punto di riferimento; con la bussola ne legge l'azimut e lo dice. Il navigatore ha una carta senza freccia del nord, girata a caso, dentro un goniometro fermo con il nord in alto: finché non la orienta non sa nessun azimut. La gira finché il punto di riferimento sta sui gradi detti dall'esploratore, poi legge l'azimut della cosa nascosta (la tenda, la fonte…) e glielo dice. L'esploratore si gira a quell'azimut con la bussola e preme «È di qua»: il suo telefono controlla (entro 15°). 4 giri, ne servono 3. Teoria della sezione 6: «Orientare la carta con un azimut».

## 0.12.9 — 20 dicembre 2026

- **Sezione 6**, la missione 6.m3 cambia e diventa **«Orienta la carta con quello che vedi»**: niente bussola e niente freccia del nord. L'esploratore racconta cosa vede davanti, a destra, a sinistra e dietro; il navigatore gira la carta finché quello che lui ha davanti è in alto (la carta è orientata con il terreno) e gli dice da che parte è una cosa nascosta nel bosco, solo con davanti / destra / sinistra / dietro. L'esploratore si gira e preme «È di qua»: il suo telefono controlla (entro 30°). 4 giri, ne servono 3. Teoria della sezione 6: «Orientare la carta senza bussola».

## 0.12.8 — 20 dicembre 2026

- **Sezione 6**, nuova missione in coppia **«La carta in mano: cosa ho a destra?»** (6.m3): l'esploratore, fermo alla partenza, si gira verso un punto di riferimento, legge l'azimut e lo dice; il navigatore gira la carta (↺ ↻) finché quella direzione è in alto e risponde a «cosa ho a destra / a sinistra / alle spalle?». L'esploratore tocca la risposta e il suo telefono la controlla: 5 giri, ne servono 3. Paragrafo nuovo nella teoria della sezione 6.
- **Sezione 12**, nuova missione da soli **«Cammina con la carta in mano»** (12.m3), una simulazione: si cammina su una rete di sentieri verso una meta, sopra si vede il sentiero davanti e sotto c'è la carta tenuta in mano, che gira con chi cammina. Bisogna riorientarla (↺ ↻) finché il sentiero punta in avanti, tenere il pollice 👍 dove si è (si trascina sulla carta) e ai bivi scegliere il sentiero toccandolo nella vista. A ogni cosa passata e a ogni bivio si controllano di nascosto pollice (entro 70 m) e carta (entro 30°); alla fine la carta con ✅ e ❌ e l'elenco dei controlli. Si supera con il 60%.
- **Sezione 12, cose più vere lungo i sentieri**: al posto di masso, quercia, catasta e panchina (che sulle carte non ci sono) ora ci sono sorgente, guado, stazzo, uscita dal bosco e linea elettrica, disegnati anche sulla carta (torrente sotto ponte e guado, bosco prima dell'uscita, linea elettrica con i tralicci). Il racconto usa frasi vere («Attraversi il torrente al guado», «Esci dal bosco»). In «Spuntare i punti di controllo» c'è la domanda sul **tempo**: il punto doveva arrivare dopo 15 minuti, ne sono passati 30: cosa fai?

## 0.12.7 — 20 dicembre 2026

- **Modalità sviluppatore** (pagina Info, con il PIN): nuova parte «🗺️ Carte: punti e disegni», con l'elenco delle carte di `js/carte.js` e per ognuna i pulsanti 📍 Punti e ✏️ Disegno. Così alle pagine Calibra si arriva senza scrivere l'indirizzo; ai ragazzi restano nascoste.
- **Missione speciale «Sopravvivi!»** (`speciale/`), rifatta da capo sulle regole nuove:
  - **fascicolo** iniziale «da missione militare» (situazione, obiettivo, ruoli, regole), scritto a macchina, da rileggere durante la partita con 📁;
  - un **branco di lupi** che esiste solo sul telefono dell'esploratore: li vede entro 100 m (nel paesaggio e in «👀 Intorno a me», con la distanza a occhio) e li sente ululare fino a 250 m (solo la direzione). I lupi fiutano entro 300 m e inseguono: uno punta dritto, gli altri tagliano la strada; non attraversano gli ostacoli. Un lupo a meno di 20 m: missione fallita;
  - il navigatore non li vede: li segna sulla carta con **🐺 Segna lupo** (azimut e distanza dall'esploratore); i segni dei turni passati diventano 🐾;
  - tratti al massimo di 100 m; dopo 10 turni arriva il **📻 messaggio radio** con l'indovinello del rifugio (per ora: distanza e rilevamento da un punto di riferimento); al rifugio, missione compiuta;
  - stessa intestazione e stile dei livelli. Il codice è diviso in `speciale.js`, `lupi.js`, `messaggio.js` e `briefing.js`, con i TODO per chi continua (altri indovinelli, difficoltà, altre strategie dei lupi).
- **Sezione 12**, quattro allenamenti nuovi sui sentieri (con un paragrafo ciascuno nella teoria):
  - **«Segnavia e cartelli»** (12.a3): riconoscere segnavia, bandierina con il numero, tabella segnavia e tabella località; leggere un palo con le frecce (quale sentiero, quanto tempo, destra o sinistra, la meta più vicina; un tempo non è una distanza); sei sul sentiero giusto se il numero non torna?; cosa fai se non vedi segni da 20 minuti, se il cartello è girato, se al bivio non c'è il cartello;
  - **«Il pollice sulla carta»** (12.a4): su una piccola rete di sentieri, un racconto di cammino («parti dal parcheggio sul 204, passi il ponte, al bivio giri a destra sul 211…») e la domanda «dove metti il pollice?» tra quattro punti; «sei accanto alla croce: su che sentiero sei?»;
  - **«Spuntare i punti di controllo»** (12.a5): in che ordine incontri le cose verso la meta, «hai passato il ponte e trovi la croce: sei sul sentiero giusto?», quale cosa dopo il bivio ti conferma la strada;
  - **«Il punto di arresto»** (12.a6): su una carta con quattro cose numerate, scegliere quella che ti ferma se passi la meta (grande, poco dopo, di traverso), e le domande sul perché.
- Motore delle missioni: tratto massimo (`maxMetri`), altre cose da vedere nel paesaggio (`oggettiExtra`), segni della carta del navigatore aggiornabili (`fissi(lista)`).

## 0.12.6 — 19 dicembre 2026

- **Sezione 20**, nuovo allenamento **«Dalla carta al disegno»**: trasformare la carta vera in un disegno semplice, come quelli del gioco. Sulla carta c'è un reticolo (di solito 10 × 10) e si dipingono i quadretti con i pennelli (bosco, lago, fiume, strada, sentiero, rocce, case, gomma), con i modi 👁️ Guarda e ✏️ Dipingi e lo zoom con le dita. Contano i quadretti coperti tutti da una cosa (vanno dipinti) e quelli vuoti; quelli coperti in parte possono restare vuoti; le linee vincono sulle aree. Alla fine ✓ e ❌ sulla carta, con i consigli; si supera con l'80%.
- **Pagina per preparare le soluzioni**: `#/calibra/<id>/disegno` (pulsante nella pagina dei punti). Si scelgono righe, colonne e zona, si dipinge la soluzione (anche «può essere» e «va bene tutto») e si copia il codice da incollare in `js/carte.js`. Istruzioni in `carte/LEGGIMI.md`.
- **Carta di prova** inventata (`carte/prova-semplifica.svg`), con la sua soluzione, per provare l'allenamento finché non ci sono le carte vere della Marsica. Gli altri livelli della sezione 20 non la usano.
- Teoria della sezione 20: paragrafo «Dalla carta al disegno: semplificare».

## 0.12.5 — 19 dicembre 2026

- Nuovo strumento **📏 Altimetro**: la quota dal GPS del telefono (il browser non fa leggere il barometro).
  - **Quota adesso**, **Segui** (si aggiorna mentre cammini) e **Misura bene**: 15 secondi di letture e la media, con quanto ballavano.
  - **Taratura a una quota nota** (cartello, rifugio, punto quotato): ricorda la differenza con il GPS e la toglie dalle letture dopo, come con un altimetro vero; toglie anche i 45–50 m che alcuni telefoni aggiungono (quota sull'ellissoide). Avvisa quando la taratura ha più di un giorno o è stata fatta a più di 20 km.
  - Se il telefono non dà la quota (succede spesso con Chrome su Android) lo dice chiaramente.
  - La quota si manda nella nota dell'ultimo tratto del Diario o come punto nuovo del Profilo altimetrico. Tutto resta sul telefono.

## 0.12.4 — 19 dicembre 2026

- **Gioco libero (prototipo)**: nella carta del navigatore la spunta «aggancia al centro della casella» parte **spenta**; chi la vuole la accende.

## 0.12.3 — 19 dicembre 2026

- **Sezione 4**, nuovo allenamento **«I punti cardinali sulla carta»**, con il nord sempre in alto: toccare un lato o un angolo della carta (est, nord-ovest…), dire dove si trova un luogo rispetto a un altro (8 direzioni), trovare il luogo che sta in una direzione, scegliere il più a nord, sud, est o ovest. Nella teoria della sezione 4 c'è il paragrafo che lo spiega.
- **Sezione 6**, nuovo allenamento **«I punti cardinali sulla carta girata»**: le stesse domande, ma la carta è girata ogni volta in un altro modo e il nord lo dice solo la freccia. Per aiutarsi c'è la **🧭 rosa dei venti trasparente** (solo dentro questo allenamento): si trascina sulla carta e si gira finché la sua N è parallela alla freccia del nord. Nelle prime tre domande parte già allineata, poi tocca a chi gioca. Paragrafo nuovo anche nella teoria della sezione 6.

## 0.12.2 — 19 dicembre 2026

- **Gioco libero (prototipo)**, vista dell'esploratore: dopo «🚶 Cammina» azimut e distanza si svuotano, pronti per il tratto dopo. Con i campi vuoti non si cammina più: compare un avviso che chiede di scriverli (per il nord si scrive 0). La distanza deve essere almeno 1 m.

## 0.12.1 — 18 dicembre 2026

- Nuovo strumento a pagina intera **🧲 Declinazione magnetica**: la declinazione di oggi (o di un altro giorno) e la sua variazione annua, nel posto scelto: posizione del telefono, nome di un luogo (cercato online con OpenStreetMap) o coordinate in gradi o UTM. Si calcola sul telefono con il **World Magnetic Model 2025** (NOAA e BGS, valido fino al 2029). «Usala negli strumenti» la mette nella Bussola da carta e nell'Azimut. Avverte delle anomalie locali e rimanda alla Carta magnetica d'Italia per il valore ufficiale.
- **Sezione 19 completa**: le ultime due missioni in coppia e la prova, sul campo con il **reticolato UTM** (una riga ogni 100 m, con le coordinate ai bordi):
  - **19.4 · Ti mando le coordinate**: la bandiera non è sulla carta del navigatore; l'esploratore gli detta le coordinate e lui la trova sul reticolato;
  - **19.6 · Dal GPS alla bandiera**: il navigatore non sa dove sia l'esploratore, che ha un **📡 GPS** (sbaglia di qualche metro, come quelli veri) e detta dove si trova;
  - **Prova · Dal GPS alla carta**: tre tappe date solo con le coordinate, GPS, declinazione e doppi passi; al massimo 3 urti e 40 minuti.
- Nuovo strumento **🧭 Diario dei tratti**: per ogni tratto azimut e doppi passi, oppure il tempo (cronometro che continua anche se chiudi l'app, oppure scritto a mano). Si corregge tutto: inserire, spostare e togliere tratti, riscrivere i tempi. Somma i tratti e stima **dove sei** rispetto alla partenza; **↩️ Torna indietro** dà azimut e metri in linea retta, oppure i tratti al contrario con gli azimut reciproci. Si può camminare senza tabella, oppure caricarne una (dall'app o da un CSV): si vede accanto, in trasparenza, con gli orari previsti in avanti e il ritardo o l'anticipo. La tabella caricata è una copia che si può cambiare sul momento, e il diario mostra cosa è stato cambiato. Un solo diario alla volta, solo sul telefono; alla fine si stampa o si salva in PDF, e si scarica in CSV.
- **📋 Tabella di marcia** in **CSV**: «⬇️ Scarica in CSV» e «📄 Apri un CSV» (punto e virgola, si apre con Excel, LibreOffice o Google Fogli).
- **👣 Il mio passo** ha anche il passo **in discesa**; la Tabella di marcia lo usa per le tappe che scendono (prima usava quello in piano). Il testo spiega meglio che i passi restano salvati sul telefono.

## 0.12.0 — 18 dicembre 2026

Gli strumenti: tutto quello che serve per preparare un'uscita e per lavorare sulla carta.

- **Strumenti piccoli**, in finestre che si spostano, si riducono a icona e si chiudono (come la calcolatrice):
  - **📐 Scala**: cm sulla carta ↔ metri sul terreno, per qualsiasi scala;
  - **⏱️ Tempi**: tempo di percorrenza con la regola del gioco (15 min/km, + 15 min ogni 100 m di salita, + 5 min ogni 100 m di discesa), e velocità × minuti = metri;
  - **👣 Il mio passo**: quanti doppi passi fai in 100 m, in piano e in salita; il telefono se li ricorda e trasforma metri ↔ doppi passi;
  - **🧭 Azimut**: reciproco, e da carta a bussola (e ritorno) con la declinazione;
  - **⛰️ Pendenza**: dislivello e distanza → percentuale, gradi e distanza reale.
- **Strumenti a pagina intera**:
  - **📋 Tabella di marcia**: le tappe (da, a, azimut, distanza, salita, discesa, sosta, note), con tempi, doppi passi (dal tuo passo) e orari calcolati da soli; resta salvata sul telefono e si **stampa** o si salva in PDF;
  - **⛰️ Profilo altimetrico**: i punti del percorso (distanza e quota), anche presi dalla tabella di marcia; disegna il profilo e dice salita e discesa totali e il tratto più ripido; si stampa;
  - **📍 Dove sono (GPS → UTM)**: la posizione del telefono in gradi e in coordinate UTM (fuso, Est, Nord), con la precisione; converte anche latitudine e longitudine scritte a mano. La posizione resta sul telefono.
- **Nei livelli** il menu 🧰 mostra solo la calcolatrice: gli altri strumenti farebbero da soli i conti che gli allenamenti chiedono di saper fare. Entrando in un livello le loro finestre si chiudono.
- Gli strumenti si trovano anche con la ricerca.
- **Zoom con le dita** sulle carte della sezione 20 e nella Bussola da carta: due dita per ingrandire e spostare, doppio tocco per ingrandire lì, pulsanti + − ⤢. Sulle carte della sezione 20 un dito sposta la carta e un tocco senza muoversi è la risposta. Nella Bussola da carta ci sono due modi: **👁️ Guarda** (un dito sposta la carta) e **✏️ Lavora** (un dito sposta bussola e segni e tocca i punti; il bordo diventa arancione); gli attrezzi passano a «Lavora» da soli. Segni e bussola stanno «appoggiati» sulla carta: lo zoom non cambia le misure. Nuovo pulsante **📍 Porta qui** per la bussola.
- La Bussola da carta apre anche i file **TIFF** (in tutti i browser, non solo Safari). Con un **GeoTIFF** in metri legge da sola i metri per pixel: le distanze sono già tarate. La libreria che legge i TIFF (UTIF.js, licenza MIT) si scarica solo la prima volta che si apre un TIFF.

## 0.11.1 — 18 dicembre 2026

Una bussola da carta per le carte di carta vere, con la sua guida.

- **Strumenti 🧰 → Bussola da carta**, per lavorare su una carta di carta vera, qualsiasi:
  - **con la fotocamera** (o con una foto): si inquadra la carta e sopra l'immagine c'è una bussola da orientamento trasparente che si sposta e si gira con le dita, con la ghiera, la lente e le linee meridiane; si può **nascondere**, rimostrare e **rimettere a posto**. «Fissa l'immagine» blocca la foto (resta solo sullo schermo, non si salva). Attrezzi: segnare il nord della carta, tarare la scala su una distanza nota, misurare azimut e distanza da A a B, riportare un azimut da un punto (la linea da ricopiare a matita);
  - **i segni** sono uno per uno: si scelgono toccandoli (o dall'elenco), si **spostano** trascinandoli, si **cambiano** trascinando i loro estremi (le misure si aggiornano) si **cancellano** singolarmente o tutti insieme, e si **nascondono** e riaccendono uno per uno o tutti insieme;
  - **appoggiato**: il lato del telefono su una linea nord–sud, poi sulla linea da A a B; misura la rotazione con il sensore di rotazione, non con la bussola del telefono;
  - **i conti**: declinazione (carta ↔ bussola), reciproco, scala (cm ↔ m).
- **Guida scritta** della Bussola da carta, dal link «📖 Guida» nello strumento (si trova anche con la ricerca).

## 0.11.0 — 17 dicembre 2026

Ricerca, un Approfondimento a lezioni e la nuova sezione speciale 20 «Dal disegno alla carta reale».

- **Ricerca** nella pagina iniziale: si scrive una parola («declinazione», «reciproco», «triang») e compaiono sezioni, livelli e pagine di teoria giusti, con la loro sezione. Senza accenti né maiuscole, anche con parole a metà. Le sezioni speciali bloccate non compaiono; le lezioni ancora chiuse compaiono con il lucchetto.
- **Approfondimento (sezione 19) a lezioni**: otto lezioni, ognuna con la sua pagina di teoria e i suoi livelli, che si sbloccano giocando.
  - 19.1 La declinazione nel tempo e il nord del reticolo: allenamenti «La declinazione di oggi» e «Tre nord sulla carta».
  - 19.2 Coordinate geografiche: «Gradi, primi e secondi», «Latitudine e longitudine».
  - 19.3 Proiezioni cartografiche: «Dalla Terra al foglio».
  - 19.4 Il reticolato chilometrico e le coordinate UTM: «Leggi le coordinate UTM» (la missione è in preparazione).
  - 19.5 Datum e sistemi di riferimento: «Che datum ha la mia carta?».
  - 19.6 GPS e carta: «Il GPS dice, la carta mostra» (la missione è in preparazione).
  - 19.7 Aggirare gli ostacoli: «I conti per aggirare» e la missione in coppia «Il lago in mezzo».
  - 19.8 Mi sono perso: «Cosa fai adesso?», con il 112 e il Soccorso Alpino.
  - La prova finale «Dal GPS alla carta» è in preparazione.
- **Sezione speciale 20 «Dal disegno alla carta reale»**: si sblocca con le prove finali delle sezioni 10 e 13. Teoria (legenda, scala, equidistanza, punti quotati, i tre nord sulla carta vera); allenamenti «La legenda della carta reale», «Dal disegno alla carta», «La scala vera» (con il righello in centimetri sulla carta stampata), «Le quote vere»; missione in coppia «Triangolazione dal belvedere» (azimut alla bussola, correzione con la declinazione, rette sulla carta vera). Le altre missioni e la prova finale sono in preparazione.
  - Le carte vere sono **immagini** (si parte dalla Marsica), descritte in `js/carte.js` con scala, nord, declinazione e i punti riconoscibili. **Non si scaricano con il sito**: si scaricano solo quando si apre un livello che le usa, e si sceglie se tenerle sul telefono (offline) o usarle solo online. Le carte salvate si tolgono dalla pagina Info.
  - Finché non c'è una carta adatta, i livelli che la usano mostrano «In attesa della carta».
  - Per chi aggiunge le carte: la guida `carte/LEGGIMI.md` e la pagina `#/calibra/<id>` per prendere i punti e i metri per pixel.
- Il sito ora gestisce più sezioni speciali bloccate (prima ce n'era una sola).

## 0.10.1 — 17 dicembre 2026

Altimetria: abbinare il profilo di una montagna al suo simbolo, e i trattini di pendenza.

- **Sezione 13, due allenamenti nuovi** per abbinare il profilo di una montagna (vista di lato) al suo simbolo con le curve di livello (vista dall'alto):
  - «Abbina profilo e montagna»: si vede un profilo e si sceglie tra tre simboli;
  - «Trascina e abbina»: quattro profili e quattro simboli, da trascinare al posto giusto (o da toccare: prima il simbolo, poi il posto); tre manche.
- **Trattini di pendenza**: nuova parte nella teoria della sezione 13 (si mettono solo dove non è chiaro se si sale o si scende, partono dalla curva e puntano verso il basso, ne basta uno). Nel gioco compaiono da soli in tutti i disegni con le curve di livello, solo dove servono: curve chiuse una dentro l'altra con meno di due quote diverse intorno; nei disegni senza nessuna quota ce n'è sempre uno.
- **Carte più leggibili**: la quota delle curve maestre è scritta su ogni tratto lungo di curva, non più una volta sola per tutta la carta. Curve di livello più leggere e trasparenti.
- **Test d'ingresso**: domande nuove su forme del terreno, profilo altimetrico, gradi di un pendio, scala lungo il sentiero e tempi di una tappa.
- Per chi programma: `js/motore/montagne.js` disegna montagne pronte (cono, cupola, altopiano, vulcano, ripida da un lato, due e tre vette, cresta, terrazze, valle) come profilo e come simbolo, dalla stessa formula; con i mattoncini `gobba`, `cono`, `piatta`, `terrazze`, `pendio` e `solcoV` se ne creano di nuove.

## 0.10.0 — 17 dicembre 2026

**Nuova sezione 14 «Pendenze e distanza reale»** e un'Altimetria più ricca. Le sezioni dalla 14 in poi scalano di uno: ora sono 18 più l'Approfondimento (sezione 19). I progressi salvati vengono spostati da soli.

- **Sezione 14 «Pendenze e distanza reale»**: teoria (pendenza in percentuale, percentuale e gradi, il 100% è 45° e non una parete, quanto è ripido un pendio, distanza planimetrica e distanza reale con Pitagora, e perché in salita conta di più il passo che si accorcia); allenamenti «Calcola la pendenza» (con i numeri e leggendo le curve), «Percentuale o gradi?» e «Quanto è più lunga?»; missione «Scegli il passaggio»: ogni tratto su un pendio più ripido del 40% conta come un urto, quindi bisogna cercare un passaggio più dolce; prova finale «Mai sopra il 30%», in 7 tratti.
- **Sezione 13 «Altimetria»**: teoria con le forme del terreno (cima, conca, colle, cresta, valle, versante) e il profilo altimetrico spiegato passo per passo; nuovi allenamenti «Le forme del terreno» e «Costruisci il profilo, punto per punto» (si tocca il grafico sopra ogni incrocio con una curva); nuova missione «In cima!», con la bandiera sulla vetta della collina più alta.
- Test d'ingresso: due domande nuove sulla sezione 14.
- Nelle missioni con le colline l'esploratore vede, dopo ogni tratto, la pendenza più ripida che ha incontrato.
- **Strumenti 🧰** nell'intestazione: per ora c'è la **calcolatrice**, in una finestra flottante che si sposta trascinandola, si riduce a icona (con l'ultimo risultato) e si chiude. Ha parentesi, √ e quadrato (per la distanza reale) e la virgola decimale; resta aperta anche cambiando pagina. Su telefono Info e «Dicci la tua» diventano icone, per fare spazio.
- Sezione 15, allenamento «Quanta strada ho fatto?»: la carta ha una scala scritta (1:5 000, 1:10 000 o 1:20 000) e c'è un righello che misura a pezzi, curva per curva, con i pezzi e il totale in centimetri. I punti già messi si trascinano per correggerli, trascinando un pezzo a metà si aggiunge un punto in mezzo, e c'è «Togli l'ultimo punto». Si passa al segno con «📍 Segna dove sei».

## 0.9.1 - 16 dicembre 2026

- Piccolo fix per predisposizione a missione speciale.

## 0.9.0 — 16 dicembre 2026

**Tutto il percorso è giocabile**, dalla sezione 1 alla 17. Manca solo l'Approfondimento (sezione 18). Ancora tutto disegnato, niente carte vere.

- **Sezione 13 «Altimetria»**: teoria (curve di livello, equidistanza, curve maestre, profilo, in salita il passo si accorcia); allenamenti «Sali o scendi?» (sali, scendi, colle; dove è più ripido; che quota ha un punto) e «Disegna il profilo» (quale profilo è quello giusto); missione «Marcia in salita» con l'altimetro, in cui il doppio passo si accorcia in salita; prova finale con pendii troppo ripidi per passare, che sulla carta non sono colorati e si capiscono solo dalle curve fittissime.
- **Sezione 14 «Sapere sempre dove sei»**: teoria (velocità media, cronometro fermo nelle soste, tempo × velocità, una retta e un sentiero, quota e curve di livello); allenamenti «La mia velocità» e «Quanta strada ho fatto?» (si tocca la carta lungo il sentiero); missioni «Una retta e un sentiero» (basta un azimut) e «Quota e curve di livello» (con l'altimetro); prova finale con carta ruotata e declinazione, errore sotto i 35 m.
- **Sezione 15 «Tecniche da esperti»**: teoria (la strada breve non è la più sicura, punto d'attacco e punto di mira, nebbia); missioni «La strada breve non è la più sicura» e «Nebbia» (si vede solo a pochi metri e la bussola sbaglia di qualche grado); prova finale «Il traguardo nascosto», una lanterna che si vede solo da 15 m, da raggiungere con il punto d'attacco.
- **Sezione 16 «Preparare un'uscita»**: teoria (tabella di marcia, regola dei tempi del gioco, alternative); allenamento «Calcola i tempi»; missione e prova in cui il navigatore compila e controlla la tabella di marcia (azimut, metri, dislivello, minuti) e poi guida l'esploratore di tappa in tappa.
- **Sezione 17 «Ritrovare il sentiero»**: teoria (fermarsi, restare insieme, tornare all'ultimo punto sicuro, corrimano, mira di lato, quando chiamare il 112 secondo CAI e Soccorso Alpino); allenamenti «Prima di tutto fermati» e «Torna all'ultimo punto sicuro»; missioni «Il corrimano» (perso nella nebbia, trovare il torrente e poi il ponte) e «Mira di lato verso il sentiero»; prova finale «Ritrova il sentiero e arriva al rifugio».
- Il campo delle missioni ha ora colline e curve di livello, l'altimetro, sentieri e torrenti che fermano il cammino quando li incontri, la nebbia, l'errore della bussola e le tappe una dopo l'altra.

## 0.8.1 — 16 dicembre 2026

- Riquadro «La freccia del nord di questa carta, sul goniometro»: la scritta sul lato alto della griglia copriva la N quando la freccia era quasi verticale. Ora sotto la griglia c'è la didascalia «0° = lato alto della griglia», che non copre mai la freccia.
- Teoria della sezione 7: nuovo riquadro sul doppio passo, da misurare su terreni e pendenze diversi per usare il valore adatto a dove si cammina.

## 0.8.0 — 16 dicembre 2026

Il percorso del **reparto è completo**: si gioca fino alla sezione 12. Per ora tutto è disegnato; le carte vere arriveranno più avanti.

- **Sezione 9 «Dov'è quella cosa? L'intersezione in avanti»**: teoria; allenamento «Quanto spostarsi?» (da quale punto conviene il secondo rilievo); missione «Caccia alla bandiera»: l'esploratore vede la bandiera da lontano e ne rileva l'azimut, il navigatore traccia le rette dai punti noti e segna 🚩 dove si incrociano; prova finale con due soli azimut ed errore sotto i 25 m.
- **Sezione 10 «Missione completa»**: teoria con una missione raccontata passo per passo e la scala della carta; tre missioni con tutto insieme (partenza sconosciuta, freccia ruotata, doppi passi e carta con la scala scritta: il goniometro misura in centimetri); la prova finale si fa entro 30 minuti, con il tempo che scorre sul telefono dell'esploratore.
- **Sezione 11 «I tre nord: la declinazione magnetica»**: teoria con i tre nord; allenamenti «Quale nord?», «Aggiungi o togli» e «Quando si può trascurare?» (1° su 1 km ≈ 17 m); missione e prova con la declinazione: la bussola dell'esploratore segna il nord magnetico e sotto la carta del navigatore ci sono la freccia NM e il valore della declinazione (nel gioco più grande che in Italia, apposta).
- **Sezione 12 «Tecniche con bussola e carta»**: teoria con i due metodi del bivio (l'azimut del sentiero, la bussola lungo il sentiero) e la loro correzione per la declinazione; allenamenti «L'azimut del sentiero» e «La bussola lungo il sentiero» (vista dall'alto: si orienta la carta e si tocca il sentiero vero); missioni «Al bivio» (l'esploratore vede i sentieri nel paesaggio e tocca quello giusto) e «Che sentiero sto facendo?»; prova finale con quattro bivi di fila.
- **🧪 Test d'ingresso «Da dove parto?»**: 31 domande su tutto il percorso (sezioni 1–17), sempre con «Non lo so». Non dice mai quali risposte sono giuste, così si può rifare per vedere i progressi; i numeri cambiano a ogni volta. Alla fine consiglia da quale sezione partire, cosa ripassare e confronta con il test precedente. Si propone al primo avvio, si può saltare (anche dalla pagina del test) e resta sempre disponibile dalla home. Ci si può fermare quando si vuole; se due sezioni di fila vanno a vuoto, propone di fermarsi.
- Ovunque il nord non coincide con il lato alto della griglia, il goniometro mostra la freccia rossa del nord (e quella blu tratteggiata del nord magnetico): sulle carte dei bivi e dei sentieri, sul goniometro del campo (sezioni 6–11) e nel riquadro «La freccia del nord di questa carta», che ora è aperto da subito. X si legge, non si indovina.
- Nel paesaggio compaiono i sentieri, che si possono toccare; la bussola può segnare il nord magnetico.
- Riferimenti alle sezioni sistemati dopo la nuova numerazione (l'Approfondimento è la sezione 18).

## 0.7.0 — 16 dicembre 2026

- **Il percorso passa da 14 a 18 sezioni.** Le sezioni 1–10 restano dove sono. Nuove sezioni (per ora con i livelli «in preparazione»):
  - **11 · I tre nord: la declinazione magnetica** (reparto): nord geografico, magnetico e della carta, quando la declinazione conta e come si corregge.
  - **12 · Tecniche con bussola e carta** (reparto): al bivio con l'azimut del sentiero oppure con la bussola lungo il sentiero, ognuno con la sua correzione della declinazione; che sentiero sto facendo?
  - **14 · Sapere sempre dove sei**: velocità media con i doppi passi e il cronometro, strada fatta lungo il sentiero, una retta e un sentiero, quota e curve di livello.
  - **17 · Ritrovare il sentiero**: fermarsi, tornare all'ultimo punto sicuro, il corrimano, la mira di lato.
- Le vecchie sezioni cambiano numero: Altimetria 11 → 13, Tecniche da esperti 12 → 15 (corrimano e mira di lato passano alla 17), Preparare un'uscita 13 → 16 (userà anche la velocità media), Approfondimento 14 → 18.
- Approfondimento: la declinazione diventa «la declinazione nel tempo e il nord del reticolo»; nuova lezione **«Mi sono perso»**, un caso completo con la sicurezza.
- I progressi salvati vengono spostati da soli sui nuovi numeri (dati versione 4).
- La teoria della sezione 6 rimanda alla sezione 11 per i nord veri.

## 0.6.4 — 16 dicembre 2026

- **📋 I tuoi tratti**: nelle missioni sul campo l'esploratore vede l'elenco dei tratti fatti, uno per uno, con azimut e distanza (in doppi passi e metri nella sezione 7). Se si è fermato contro un ostacolo, il tratto lo dice, insieme a quanti ne aveva scritti.
- Approfondimento: in programma una lezione sull'aggiramento avanzato degli ostacoli (punto di mira oltre l'ostacolo, triangolo dei 60°, ostacoli presi di sbieco).

## 0.6.3 — 16 dicembre 2026

- **Aggiornamenti più affidabili**: quando esce una versione nuova, l'app scarica i file sempre dalla rete e non dalla cache del browser (GitHub Pages la tiene 10 minuti). Prima poteva succedere che la versione nuova partisse con qualche file vecchio, per esempio senza i livelli nuovi, fino alla visita successiva.

## 0.6.2 — 16 dicembre 2026

- **Nuovo allenamento nella sezione 6: «Orienta la carta con la bussola»**. La carta è sul tavolo, vista dall'alto, con la bussola appoggiata sopra. Si gira la ghiera finché le linee meridiane della bussola sono parallele ai meridiani blu della carta (con la N verso il nord della carta), poi si gira tutta la carta finché l'ago rosso entra nella casa. Cinque carte: la prima con il nord in alto, le altre con la freccia del nord ruotata. Gli errori sono spiegati: ghiera al contrario, linee non parallele, bianco nella casa, ago non ancora nella casa.
- Teoria della sezione 6: nuovo paragrafo «Orientare la carta con la bussola».

## 0.6.1 — 16 dicembre 2026

- **👀 Davanti a te**: nelle missioni sul campo, sotto la bussola dell'esploratore, una riga dice che cosa c'è nella direzione in cui guarda, a parole e senza metri: un ostacolo _proprio davanti_, _vicino_, _più avanti_, oppure _libero, fin dove vedi bene_.
- Nel paesaggio gli ostacoli si vedono solo **entro 100 m**, disegnati come **fasce larghe**: si capisce dove cominciano e dove finiscono. I punti di riferimento alti si vedono sempre.
- **Aggirare l'ostacolo** (sezione 7): il metodo dei 90° si fa **dalla parte dove c'è spazio**, a destra o a sinistra, e poi dalla parte opposta (istruzioni e teoria aggiornate). Il gioco tiene solo campi in cui almeno da una parte il giro si può fare senza altri ostacoli. Dopo il secondo tratto di lato l'esploratore sa se è tornato sulla linea dritta (_quasi esatto_, _un po' fuori_, _lontano_).
- **Prova finale della sezione 6**: campo con circa il 30% di ostacoli, senza linea dritta libera (servono 2 o 3 tratti), al massimo **5 tratti** e 1 urto.

## 0.6.0 — 16 dicembre 2026

- **Sezioni 6, 7 e 8 giocabili**, con giochi nuovi al posto del prototipo. Il campo delle missioni (1 km × 1 km, quadretti da 100 m con lettere e numeri) ha ostacoli (laghi, pareti di roccia, rovi), punti di riferimento alti e bassi, la partenza e la bandiera; il navigatore ha la carta con 📐 goniometro, 🧒 «segna l'esploratore» e ✏️ «traccia una retta»; l'esploratore cammina nel paesaggio con la bussola in gradi e si ferma se sbatte contro un ostacolo.
- **Sezione 6 «Orientare la carta»**: teoria (la freccia del nord, X, angolo sulla griglia = azimut + X e azimut = angolo − X, il controllo del nord); allenamento «Leggi la freccia e correggi l'angolo»; missioni «Il nord in alto» e «La freccia ruotata»; prova finale in 4 tratti al massimo.
- **Sezione 7 «Marciare all'azimut»**: teoria (doppio passo, punto di mira, metodo dei 90°, tornare indietro con il bianco nella casa); allenamenti «Passi e metri» e «Torna indietro: il bianco nella casa»; missioni «Percorso tra gli ostacoli» e «Aggirare l'ostacolo», contando i doppi passi; prova finale in 4 tratti senza urti.
- **Sezione 8 «Dove sono? La triangolazione»**: teoria (il reciproco come «bianco nella casa» detto con i numeri, l'intersezione inversa, il triangolo d'errore); allenamenti «Il reciproco» e «Traccia le rette»; missioni in cui il navigatore non sa da dove parte l'esploratore (nord in alto e freccia ruotata); prova finale «Dove sono? Errore sotto i 35 m».
- Nessun livello rimanda più al prototipo. Il prototipo resta nella home come **🎲 Gioco libero**.
- In Info c'è il pulsante **🐙 Il progetto su GitHub**.

## 0.5.0 — 16 dicembre 2026

- **Sezione 3 «L'azimut», giocabile.**
  - Teoria: che cos'è l'azimut, la ghiera con i gradi e la lente, come si rileva, gli errori più comuni (il bianco nella casa, leggere nel posto sbagliato, cifre scambiate) e perché serve la precisione.
  - Allenamento «Leggi la ghiera»: leggere l'azimut sull'indice, con e senza lente, e scriverlo con tre cifre.
  - Allenamento «Dalle lettere ai gradi»: da NE a 045° e ritorno, e come si dice un azimut con tre cifre.
  - Allenamento «Punta e leggi»: rilevare 5 oggetti nel paesaggio, con l'errore in gradi.
  - Missione in coppia «Cosa vedi a 120°?»: il navigatore detta gli azimut, l'esploratore trova le cose.
  - Prova finale «Cinque rilevamenti precisi»: errore medio fino a 3°.
- **Sezione 4 «La carta», giocabile.**
  - Teoria: simboli e legenda, la scala («togli due zeri»), la scala grafica, misurare una distanza in linea d'aria, descrivere un punto.
  - Carte topografiche generate dal codice: fiume con ponte, strade, sentiero, ferrovia, paese con la chiesa, cascina, rifugio, vetta con la quota, sorgente, lago e boschi, a 1:25.000 e a 1:10.000, con la scala grafica.
  - Righello: due tocchi sulla carta e si legge la distanza in centimetri.
  - Allenamenti «Riconosci i simboli» e «Misura con la scala».
  - Missione in coppia «Dettato di carta» e prova finale «Dettato con scala variabile» (il navigatore a 1:25.000, l'esploratore a 1:10.000).
- Bussola con la ghiera in gradi, pulsanti da 1° e 10° e la lente sull'indice; tastierino per scrivere azimut e distanze; nel paesaggio pulsanti da 1°.
- Sezione 7: previsto l'allenamento «Torna indietro: il bianco nella casa»; il reciproco con i numeri è nella sezione 8.

## 0.4.0 — 16 dicembre 2026

- **Nuova sezione 5 «Il reticolo», giocabile.** I quadretti della carta hanno un nome fatto da una lettera e un numero (C3): lettere da ovest a est, numeri dal basso verso l'alto, come sulle carte topografiche («prima entri in casa, poi sali le scale»). Il percorso passa da 13 a 14 sezioni: dalla vecchia sezione 5 in poi le sezioni scalano di uno e l'Approfondimento è ora la sezione 14. «La carta» non parla più di coordinate: sono tutte qui.
  - Teoria: come si legge il reticolo, come ci si muove, la tabella che collega reticolo, direzioni e azimut.
  - Allenamento «Leggi il quadretto»: in che quadretto è un luogo, cosa c'è in un quadretto, tocca un quadretto.
  - Allenamento «Cammina e di' dove sei»: dopo ogni passo bisogna dire il quadretto in cui si è arrivati; fiume, lago e rocce non si attraversano.
  - Allenamento «Da qui a là»: spostamenti sul reticolo, direzione e azimut tra due quadretti, dove si arriva camminando con un azimut.
  - Missione in coppia «Battaglia topografica»: come la battaglia navale, con le tende della pattuglia su una carta vera; «acqua» dice anche in che direzione è la tenda più vicina.
  - Missione in coppia «Il percorso dettato»: il navigatore guida l'esploratore al tesoro solo con coordinate e azimut.
  - Prova finale «La patente del cartografo».
- I progressi già salvati sul telefono vengono spostati da soli alla nuova numerazione.
- Carte del reticolo: ai due capi di ogni ponte c'è sempre terreno libero (mai lago o roccia), così si capisce che il ponte si attraversa.
- Dopo aver disinstallato l'app, il sito propone di nuovo «📲 Installa»: prima ricordava che era stata installata e non lo mostrava più.

## 0.3.2 — 15 dicembre 2026

- «Le parti della bussola»: l'ago è un po' girato, così la freccia di orientamento («casa») si vede e si può toccare.
- «Il messaggio segreto»: il navigatore vede a che lettera è arrivato e un avviso quando la direzione è la stessa di prima.

## 0.3.1 — 15 dicembre 2026

- Teoria della sezione 2 completa: a cosa serve ogni parte, come si tiene la bussola, cosa la inganna, «il rosso nella casa» con due disegni, come si gioca senza il nastro delle direzioni e un'attività per i capi con la bussola vera.

## 0.3.0 — 15 dicembre 2026

- **Nuova sezione 2 «La bussola», giocabile.** Il percorso passa da 12 a 13 sezioni: la vecchia «La bussola» diventa la sezione 3 «L'azimut» e le altre scalano di uno; l'Approfondimento è ora la sezione 13.
  - Teoria: com'è fatta la bussola, la Terra come una grande calamita, perché l'ago indica il nord.
  - Allenamento «Le parti della bussola»: tocca la parte giusta, riconosci il nome, a cosa serve.
  - Allenamento «Ti fidi della bussola?»: situazioni in cui l'ago è affidabile oppure no (ferro, telefono, alta tensione…).
  - Allenamento «Girati verso…»: nel panorama non c'è più il nastro con le direzioni; si gira la ghiera e ci si gira finché il rosso è nella casa.
  - Allenamento «Che direzione è?»: il gesto completo, con le lettere al posto dei gradi.
  - Missione in coppia «Il messaggio segreto»: il navigatore detta le direzioni, l'esploratore trova le cose e scopre una parola.
  - Missione in coppia «Descrivi il paesaggio, con la bussola».
  - Prova finale «La patente della bussola», che assegna il distintivo.
- La fermata consigliata per i lupetti è dopo la nuova sezione 2.
- I progressi già salvati sul telefono vengono spostati da soli alla nuova numerazione.
- Giochi in coppia: a fine partita il telefono che conosce il risultato mostra un **codice risultato** di 4 cifre; il compagno lo scrive sul suo telefono e ottiene le stesse stelle. Nessuno può più segnarsi il livello da solo.
- Aggiunta la guida per chi vuole contribuire (CONTRIBUTING.md).
- Sistemato il nome «Triangola!» nel progetto.

## 0.2.4 - 14 dicembre 2026

- Aggiunta missione di Triangola! nella home e nelle info

## 0.2.3 — 14 dicembre 2026

- In locale (Live Server, localhost) il sito non registra il service worker e cancella quello vecchio: mentre si sviluppa si vedono sempre i file appena salvati.
- Piccola aggiunta a pagina teoria sezione 2

## 0.2.2 — 10 dicembre 2026

- Il numero di versione si cambia in un solo punto: `versione.js`.
- Aggiunto questo registro delle novità.

## 0.2.1 — 10 dicembre 2026

- Modalità sviluppatore nascosta con PIN (pagina Info, 7 tocchi su «Versione del sito»): sblocca tutto, segna tutto come fatto, azzera i progressi.

## 0.2.0 — 10 dicembre 2026

- **Sezione 1 giocabile.**
  - Allenamento «Dov'è il nord? Il sole e l'ombra».
  - Allenamento «Da direzione a gradi».
  - Missione in coppia «Il castello è a est: trovalo».
  - Prova finale in coppia «Descrivi il paesaggio», che assegna il distintivo.
- Pagina di gioco con scelta del ruolo e codice partita a 3 cifre.
- Stelline e risultati registrati automaticamente.

## 0.1.4 — 10 dicembre 2026

- Avviso «È disponibile una nuova versione» con il pulsante Aggiorna.

## 0.1.3 — 10 dicembre 2026

- Il pulsante «Installa» non compare più se l'app è già installata.
- Su iPhone e iPad niente pulsante fisso: solo la finestra con le istruzioni.

## 0.1.2 — 10 dicembre 2026

- Le pagine si aprono subito usando la copia salvata; la versione nuova si scarica in sottofondo.
- Corretto: tornando indietro mentre la teoria si caricava, la pagina restava senza pulsanti funzionanti.

## 0.1.1 — 10 dicembre 2026

- Finestra «Installa Triangola!» all'avvio e pulsante «Installa» in alto.
- Pagina Info: istruzioni per installare l'app su Android, iPhone e computer.

## 0.1.0 — 10 dicembre 2026

- Prima versione del sito: percorso delle 12 sezioni, teoria della sezione 1, progressi salvati sul dispositivo, avvisi sulle sezioni consigliate, sezione 12 bloccata, modulo di feedback, funzionamento offline.
- Le missioni delle sezioni 4–8 usano il prototipo del gioco.
