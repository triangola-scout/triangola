# 🧭 Triangola!

Gioco cooperativo per imparare l'orientamento con carta e bussola, pensato per gli scout dai lupetti al clan.

Si gioca **in coppia**: un **navigatore** ha la carta con gli ostacoli e i punti di riferimento, un **esploratore** è sul terreno con la sola bussola. Comunicando azimut e distanze, devono trovare dove si trova l'esploratore, dov'è il traguardo e la strada per arrivarci.

Il percorso è diviso in **12 sezioni a difficoltà crescente**. Ognuna si apre con una pagina di teoria e continua con allenamenti da soli, missioni in coppia e una prova finale che assegna il distintivo.

| Fascia | Sezioni |
| --- | --- |
| Dai lupetti in su | 1 · Nord, sud, est, ovest — 2 · La bussola — 3 · La carta |
| Reparto | 4 · Orientare la carta — 5 · Marciare all'azimut — 6 · Triangolazione — 7 · Intersezione in avanti — 8 · Missione completa |
| Reparto avanzato, noviziato e clan | 9 · Altimetria — 10 · Tecniche da esperti — 11 · Preparare un'uscita |
| Sezione speciale (si sblocca giocando) | 12 · Approfondimento: declinazione, coordinate, UTM, datum, GPS |

## Principi

- Tutto aperto, tranne la sezione 12: se si salta avanti, il sito avvisa cosa conviene fare prima.
- Nessun account e nessun server: i progressi restano sul dispositivo di chi gioca.
- Funziona nel browser, anche offline (PWA installabile).
- Teoria breve e concreta: quanto basta per giocare e per uscire davvero con carta e bussola.

## Stato

Versione **0.2.0**.

- **Sezione 1 giocabile**: teoria, due allenamenti da soli («Dov'è il nord?», «Da direzione a gradi»), una missione in coppia («Il castello è a est: trovalo») e la prova finale («Descrivi il paesaggio»). I risultati e le stelline si registrano da soli.
- Le missioni delle sezioni 4–8 usano per ora il **prototipo** del gioco (cartella `prototipo/`).
- Gli altri livelli sono in preparazione.

## Provarlo sul computer

Il sito usa moduli JavaScript, che i browser non caricano aprendo `index.html` con doppio clic. Serve un piccolo server locale:

- **VS Code**: installa l'estensione *Live Server*, poi tasto destro su `index.html` → *Open with Live Server*.
- **Oppure da terminale**, nella cartella del progetto: `python -m http.server 8000` e apri `http://localhost:8000`.

## Struttura

```
index.html              pagina unica del sito
css/stile.css           stile comune
js/app.js               navigazione e pagine (percorso, sezione, teoria, info)
js/dati.js              le 12 sezioni, i livelli e i prerequisiti: si modifica qui
js/progressi.js         progressi salvati sul dispositivo, sblocchi, esporta/importa
js/feedback.js          collegamento al modulo di feedback anonimo
js/installa.js          finestra e pulsante «Installa»
js/gioco.js             pagina di gioco: ruolo, codice a 3 cifre, stelline
js/motore/              pezzi comuni: numeri casuali ripetibili, direzioni, panorama, rosa dei venti
js/livelli/             un file per ogni livello giocabile (es. 1-nord.js)
teoria/NN.html          testo della teoria di ogni sezione
prototipo/index.html    il gioco del prototipo (v0.9)
manifest.webmanifest    e sw.js: funzionamento come app e offline
assets/                 icone
```

Per aggiungere la teoria di una sezione: crea `teoria/NN.html` e scrivi il nome del file nel campo `teoria` della sezione in `js/dati.js`. Ricordati di aggiungerlo anche all'elenco `FILE` in `sw.js`, così funziona offline.

## Pubblicazione

Il sito è pubblicato con GitHub Pages dal ramo `main`. Ad ogni nuova versione aggiorna il numero in `js/feedback.js` e la costante `VERSIONE` in `sw.js`.

## Commenti e idee

Dal sito, pulsante **💬 Dicci la tua**: apre un modulo anonimo.

## Licenze

- **Codice**: [MIT](LICENSE).
- **Teoria, testi e disegni**: [Creative Commons Attribuzione – Condividi allo stesso modo 4.0](LICENSE-CONTENUTI.md) (CC BY-SA 4.0).

Puoi riusare e adattare tutto citando Triangola! e, per i testi, condividendo con la stessa licenza.
