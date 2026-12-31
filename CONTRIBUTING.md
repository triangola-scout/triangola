# Contribuire a Triangola!

Grazie se vuoi dare una mano! Triangola! è un progetto aperto, fatto da capi scout volontari: ogni correzione, idea o livello nuovo è benvenuto.

## Il modo più semplice: dirci la tua

Non serve saper programmare né avere un account. Sul sito c'è il pulsante **💬 Dicci la tua**, che apre un modulo **anonimo**: segnalazioni di errori, idee, cose che non si capiscono.

**Ragazzi e ragazze:** usate il modulo. Per iscriversi a GitHub bisogna avere almeno 13 anni, e su GitHub il proprio nome utente resta visibile a tutti. Le vostre idee le portano dentro i capi.

## Correggere un testo (senza installare niente)

Hai trovato un errore in una teoria?

1. Apri il file su GitHub, per esempio [`teoria/01.html`](teoria/01.html).
2. Premi la **matita ✏️** in alto a destra.
3. Correggi e premi **Commit changes… → Propose changes**.
4. Nella pagina della pull request, **cambia la base in `develop`** (vedi sotto) e premi **Create pull request**.

GitHub crea da solo la tua copia del progetto (il *fork*).

## Contribuire con il codice

### 1. Fork e ramo

1. Premi **Fork** in alto a destra: avrai una copia del progetto sul tuo account.
2. Clona il tuo fork in VS Code.
3. Crea un ramo per il tuo lavoro partendo da `develop`, con un nome che dica cosa fai:

   ```
   git switch develop
   git switch -c teoria-sezione-3
   ```

### 2. Provare sul computer

Serve un piccolo server locale (aprire `index.html` con doppio clic non funziona):

- **VS Code**: estensione *Live Server* → tasto destro su `index.html` → *Open with Live Server*;
- **oppure** da terminale: `python -m http.server 8000` e apri `http://localhost:8000`.

In locale il service worker è spento: vedi sempre i file appena salvati.

### 3. La pull request va verso `develop`, non `main`

Questo è importante. `main` è il sito pubblicato: ci si arriva solo da `develop`, quando esce una nuova versione.

Quando apri la pull request, GitHub propone **`base: main`**: cambialo in **`base: develop`** dal menu a tendina. Puoi anche partire da questo link, che ha già `develop` come base:

**https://github.com/triangola-scout/triangola/compare/develop...**

poi premi *compare across forks* e scegli il tuo fork e il tuo ramo.

Lascia spuntata la casella **«Allow edits by maintainers»**: così, se serve un piccolo ritocco, possiamo farlo direttamente senza disturbarti.

Se hai sbagliato base, niente paura: la sistemiamo noi.

## Prima di aprire la pull request

- [ ] Il sito funziona con Live Server e la console del browser (F12) non mostra errori.
- [ ] Ogni **file nuovo** (teoria, livello, immagine, suono) è nell'elenco `FILE` di **`sw.js`**, altrimenti offline non funziona.
- [ ] Una **teoria nuova** è collegata in **`js/dati.js`** (campo `teoria` della sezione).
- [ ] Un **livello nuovo** è in `js/livelli/` ed è elencato nella sezione giusta di `js/dati.js` (se è in lavorazione: nella sezione 90 «Laboratorio» del tuo ramo, vedi sotto).
- [ ] Se nel livello si **allineano le linee meridiane della bussola alle righe della carta** (meridiani, reticolo o griglia), c'è la **luce «dritta»** di `js/motore/bussola.js`: linee verdi e «✓ dritta» solo con l'allineamento esatto (nessuna tolleranza), niente aggancio, e la casella per spegnerla. Vedi la sezione qui sotto.
- [ ] Non hai cambiato `versione.js` e `CHANGELOG.md`: li aggiorniamo noi quando esce la versione.

## Come scriviamo

- **Tutto in italiano**: testi, nomi di file, variabili, funzioni e classi CSS (`ricorda`, `larga`, `paginaTeoria`…).
- **Niente build e niente librerie** senza parlarne prima: il sito è HTML, CSS e JavaScript (moduli ES) che il browser legge così come sono.
- **Riusa quello che c'è**: le classi di `css/stile.css`, i colori in `:root`, i pezzi comuni in `js/motore/`.
- **Teoria**: breve e concreta, termini standard, adatta alla fascia d'età della sezione. Il file contiene solo il testo (niente `<html>`, `<head>`, `<script>`): la cornice la mette il sito.
- **Niente servizi esterni** (font, librerie da CDN, statistiche, pubblicità): il sito è usato da minori e deve funzionare offline. Se serve davvero qualcosa online (per esempio un video), parliamone prima.

## La luce «dritta» sulla bussola appoggiata sulla carta

In **ogni livello** in cui il giocatore deve mettere le linee meridiane della bussola parallele alle righe della carta
(i meridiani, il reticolo o la griglia) c'è la luce «dritta». La bussola non si aggancia mai, come nella realtà:
la luce dice solo, a vista, che l'allineamento è **esatto** (nessuna tolleranza, gli angoli sono in gradi interi) e
con la N della ghiera dalla parte giusta. Non dice se l'azimut è giusto. Il punteggio può restare più tollerante.

In `js/motore/bussola.js`:

- `dritta(nordGhiera, nordCarta)`: vero se la N della ghiera punta esattamente dove va il nord (o l'alto) della carta,
  e la luce non è stata spenta;
- `VERDE_DRITTA`: il colore delle linee meridiane della capsula quando è dritta (`colori: { meridiane: … }`);
- `lenteConScritta()`: la lente rotonda con sotto la scritta piccola; senza lente basta un
  `<p class="scritta-dritta" aria-live="polite"></p>` sotto la carta;
- `segnaDritta(corpo, ok)`: alone sulla lente e «✓ dritta»;
- `rigaLuce()` e `collegaLuce(corpo, ridisegna)`: la casella «💡 Illumina la bussola quando è dritta», salvata sul telefono.

Esempi: `js/livelli/8-orienta.js` (senza lente), `17-perno.js`, `17-lungo.js`, `17-terreno.js`.

## Lavorare a livelli nuovi: il laboratorio

Per lavorare a livelli nuovi c'è la **sezione 90 «Laboratorio»** in `js/dati.js`. Ha il campo `laboratorio: true`,
quindi si vede **solo in modalità sviluppatore**: per tutti gli altri non esiste (niente elenco, niente ricerca, niente
link diretto ai suoi livelli).

**Su `develop` il laboratorio è sempre vuoto.** Ognuno lo riempie **nel ramo del proprio lavoro**: un ramo per ogni
livello o gruppo di livelli, nel proprio fork. Così ogni ramo ha il suo laboratorio, nessuno vede quello degli altri e
non c'è niente da scegliere: si usa sempre la sezione 90.

### Come si lavora

1. **Un ramo per ogni lavoro**, partendo da `develop` e con un nome che dica cosa fai (vedi «Fork e ramo» qui sopra):

   ```
   git switch develop
   git pull
   git switch -c livello-ombra-mezzogiorno
   ```

2. **Il file del livello** va in `js/livelli/`, con un nome che dica cosa fa: per esempio `js/livelli/sole-ombra.js`.
   Il nome del file è il **`gioco`** del livello e **non cambierà mai più** (le attività dei capi lo usano per
   ritrovare il livello, vedi sotto): sceglilo bene fin dall'inizio, senza «prova», «lab» o numeri di sezione.
3. **Il livello nel laboratorio**: in `js/dati.js`, nell'elenco `livelli` della sezione 90 (che sul tuo ramo è tutto
   tuo), numerando da 1:

   ```js
   livelli: [
     { id: '90.a1', tipo: 'allenamento', titolo: "L'ombra a mezzogiorno", durata: 10, gioco: 'sole-ombra' },
   ],
   ```

   `id` è `90.`, poi `a` (allenamento), `m` (missione) o `p` (prova) e un numero. `coppia: true` per un livello che si
   gioca in due. L'`id` cambierà quando il livello andrà al suo posto nel percorso: il `gioco` no.
4. **Il file nuovo in `sw.js`**, nell'elenco `FILE` (altrimenti offline non funziona).
5. **Come è fatto un livello**: il modulo esporta `avvia(el, api)`. `el` è il contenitore in cui disegnare; con
   `api.fine({stelle, superato, messaggio})` il livello finisce e registra il risultato (vedi il commento in cima a
   `js/gioco.js`, anche per i livelli in coppia). Per un livello a domande c'è `eseguiQuiz` di `js/motore/quiz.js`.
   Esempi da copiare: `js/livelli/1-gradi.js` (semplice, disegna da sé), `js/livelli/23-pollice.js` (a domande, su una
   carta), `js/livelli/12-missione.js` (missione in coppia). Riusa quello che c'è in `js/motore/` (bussola, carte,
   tastierino, zoom…) prima di scriverne uno nuovo.
6. **Provarlo**: con il server locale, apri la console del browser (F12) e scrivi

   ```js
   sessionStorage.setItem('triangola.sviluppo', '1'); location.reload();
   ```

   Nella pagina iniziale compare il gruppo **🧪 Laboratorio** con i tuoi livelli. Vale finché non chiudi la scheda.
   (Sul sito pubblicato la modalità sviluppatore si apre da Info con un PIN, che ha chi cura il progetto.)
7. **La pull request** verso `develop`, come sempre, con **«Allow edits by maintainers»** spuntato: serve per il passo
   qui sotto. Puoi aprirla anche presto, come bozza (*draft*), per farti dare un parere mentre lavori.

### Quando la pull request è pronta (per chi cura il progetto)

Prima di unirla, **nel ramo della pull request** (o in locale, con `gh pr checkout <numero>`):

1. sposta ogni livello dalla sezione 90 alla sezione giusta del percorso, nel punto giusto dell'elenco;
2. cambia l'`id` (per esempio da `90.a1` a `3.a3`, il primo numero libero di quel tipo), **non** il `gioco`;
3. controlla i requisiti (`richiede`) e, se serve, aggiungi la teoria;
4. lascia la sezione 90 con `livelli: []`.

Così su `develop` arriva il livello già al suo posto, e il laboratorio resta vuoto. Due pull request aperte insieme non
si scontrano: alla fine nessuna delle due cambia la sezione 90.

## Spostare o rinumerare livelli e sezioni

Le attività dei capi (salvate sul telefono o mandate con un link) ritrovano i livelli dal campo **`gioco`** in
`js/dati.js`, la teoria dal **titolo della sezione** e i paragrafi dal **titolo del paragrafo** (`<h3>`). Così, se
un livello cambia numero (`5.m1` → `7.m1`), le attività vecchie continuano a funzionare.

- Il campo `gioco` di un livello **non si cambia mai**, anche se il livello cambia sezione o numero.
- Un livello nuovo ha un `gioco` nuovo, mai quello di un livello tolto.
- Se cambi il titolo di una sezione o di un paragrafo della teoria, le attività che lo usavano lo segnano
  «⚠️ non c'è più nel gioco» e il capo lo rimette: meglio farlo solo quando serve davvero.
- Le schede pronte di `js/capi.js` usano i numeri di oggi: se rinumeri, aggiornale.

## Immagini, suoni e altri materiali

- Usa **solo materiale tuo** o con una **licenza compatibile** con CC BY-SA 4.0 (per esempio CC0, CC BY, CC BY-SA). Niente immagini trovate su internet senza licenza, né foto di archivio a pagamento.
- Indica sempre **autore e licenza** nella pull request.
- **Niente foto di persone**, soprattutto di ragazzi, e niente dati personali.
- Preferisci disegni **SVG**; immagini e suoni devono essere leggeri (vanno nella memoria del telefono).
- Loghi di associazioni (per esempio AGESCI) solo con permesso scritto.

## Licenze

Contribuendo accetti che il tuo lavoro sia rilasciato con le licenze del progetto:

- **codice** con licenza [MIT](LICENSE);
- **teoria, testi e disegni** con licenza [CC BY-SA 4.0](LICENSE-CONTENUTI.md).

## Privacy nei commit

Ogni commit mostra pubblicamente nome ed email impostati in git. Se preferisci non mostrare i tuoi:

```
git config user.name "il tuo nome utente GitHub"
git config user.email "ID+utente@users.noreply.github.com"
```

L'indirizzo *noreply* lo trovi su GitHub in **Settings → Emails**, attivando «Keep my email addresses private».

## Dopo la pull request

Leggiamo ogni proposta. Potremmo chiederti qualche modifica oppure sistemarla noi. Quando è pronta la uniamo a `develop`, e uscirà con la versione successiva del sito.
