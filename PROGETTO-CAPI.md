# Progetto: «Per i capi» (ramo `capi`)

Triangola! oggi parla a chi gioca. I capi la trovano bella e utile, ma faticano a metterla in programma: non sanno
cosa farci in un'ora di attività, con quanti telefoni, e come si lega a quello che già fanno. Questa parte del sito
risponde a queste domande. **I capi sono i clienti** (scelgono e programmano), **i ragazzi gli utenti** (giocano).

## Regole

- **Aperta a tutti**, niente PIN né account. Un avviso gentile in alto dice che è la parte per i capi. Se un ragazzo la
  legge non succede niente: non ci sono soluzioni (domande, carte e missioni sono generate a caso), solo il come.
  Nel noviziato e nel clan può servire anche a loro, per preparare attività per il reparto.
- **Niente registro dei risultati.** I ragazzi mostrano al capo i loro distintivi (sono già nel gioco). Nessun dato
  esce dal telefono.
- Il gioco **non sostituisce** la bussola vera: ogni scheda ha una parte fuori, con bussola e carta.

## Cosa c'è

1. **La porta d'ingresso**: nella pagina iniziale un riquadro «🧭 Sei un capo?» che porta a `#/capi`.
2. **La pagina dei capi** (`#/capi`):
   - in due righe cos'è Triangola! per un capo, e le risposte ai dubbi (telefoni, rete, privacy, tempi);
   - **i percorsi**: un percorso suggerito per ogni branca (quanti incontri, quali schede, in che ordine);
   - **le schede attività**, filtrabili per età e per tema.
3. **La scheda attività** (`#/capi/scheda/<id>`), una pagina stampabile:
   - titolo, età, durata, quanti ragazzi, dove (sede, cortile, parco, uscita);
   - obiettivo (cosa sanno fare alla fine) e cosa serve sapere prima (sezioni);
   - materiali (bussole, telefoni: quanti per coppia, carte stampate);
   - **la scaletta**: fasi con i minuti, cosa fa il capo, cosa fanno i ragazzi, i livelli di Triangola! da aprire
     (con il link) e la parte fuori con la bussola vera;
   - **varianti**: se piove, senza telefoni, con pochi telefoni, con più tempo;
   - la **verifica**: quale prova dà il distintivo, e due domande per la chiacchierata finale;
   - i collegamenti con quello che il gruppo fa già (progressione personale, specialità, preparazione dell'hike),
     scritti in modo generale.
4. **«I miei distintivi»** per i ragazzi: una pagina chiara da mostrare al capo (c'è già l'elenco nella pagina
   iniziale; va resa più visibile e «da mostrare»).
5. Più avanti: un **volantino** di una pagina e un testo di presentazione per i reparti pilota.

## Dati

Le schede e i percorsi stanno in `js/capi.js`, come i livelli in `js/dati.js`:

```js
{
  id: 'reparto-azimut',
  titolo: 'La bussola e l'azimut',
  eta: 'reparto',                // lupetti | reparto | clan
  durata: 90,                    // minuti
  ragazzi: '8–32, a coppie',
  dove: ['sede', 'cortile o parco'],
  sezioni: [4, 5],               // cosa serve aver visto (o si vede qui)
  obiettivo: '…',
  materiali: ['…'],
  fasi: [{ minuti: 10, titolo: '…', capo: '…', ragazzi: '…', livelli: ['4.a1'], fuori: false }],
  varianti: [{ quando: 'Se piove', cosa: '…' }],
  verifica: { prova: '5.p', domande: ['…'] },
}
```

## Prime schede (da scrivere)

| Età     | Scheda                                   | Sezioni | Durata |
| ------- | ---------------------------------------- | ------- | ------ |
| Lupetti | Nord, sud, est, ovest (e dove sorge il sole) | 1   | 60′    |
| Lupetti | Conosci la bussola                       | 2       | 60′    |
| Reparto | La bussola e l'azimut                    | 4, 5    | 90′    |
| Reparto | La carta e la scala                      | 6, 7    | 90′    |
| Reparto | Dove sono? La triangolazione             | 10      | 90′    |
| Clan    | Prepariamo l'uscita sulla carta          | 23      | 90′ + uscita |

## Percorsi (bozza)

- **Branco** (3 incontri): sezione 1 · sezione 2 · grande gioco «Il castello è a est».
- **Reparto** (8 incontri): 3 · 4–5 · 6–7 · 8 · 9 · 10 · 11 · 12 come grande gioco o in uscita.
- **Noviziato e clan** (5 incontri + un'uscita): 14–15 · 16–17 · 18 · 19–20 · 23, poi l'uscita (26 con le carte vere).

## La mia attività (scheda personale del capo)

Il capo si costruisce la sua attività dentro l'app, partendo da zero o **copiando una scheda pronta**.

- **Intestazione**: titolo, età, ora di inizio, dove, obiettivo, materiali (testo libero).
- **Fasi**: titolo, minuti, dove (sede, cortile, uscita), cosa fa il capo, cosa fanno i ragazzi. I minuti si sommano
  da soli e si vedono gli orari (15:30–15:40…). Le fasi si spostano su e giù e si tolgono.
- **Contenuti di una fase** (si aggiungono da un elenco, niente da scrivere a mano):
  - 🎯 un **livello** (scelto per sezione: allenamenti, missioni, prove);
  - 📖 la **teoria di una sezione**: tutta, oppure solo i paragrafi scelti (l'elenco dei titoli dei paragrafi, con le
    spunte);
  - 🧭 **fuori, con la bussola vera**: un testo (cosa preparare, cosa fare);
  - 📝 un **testo** libero (una regola del gioco, una storia di ambientazione…).
- Si salva sul telefono (più attività), si **stampa** come le schede pronte, e si **condivide con un link**: il link
  contiene tutta l'attività (compressa), quindi niente server e niente account. Chi lo apre la vede, la può presentare
  e la può copiare tra le sue per cambiarla.

## Presenta (da mostrare ai ragazzi)

Da ogni attività (pronta o personale) il pulsante **«▶️ Presenta»** apre le diapositive a schermo intero, una alla
volta, grandi e leggibili da lontano (proiettore in sede, o il telefono girato verso il cerchio).

- **Si scorre** con le frecce ← → sullo schermo, con le frecce della tastiera, o trascinando il dito.
- Le diapositive **non sono la scheda del capo**: sono costruite per i ragazzi, in quest'ordine:
  1. la **copertina**: titolo, durata, che cosa impariamo oggi;
  2. per ogni fase, la **diapositiva della fase**: titolo, cosa fanno i ragazzi, e il **timer** dei minuti (si avvia e
     si ferma con un tocco; a fine tempo lampeggia);
  3. dopo la fase, i suoi contenuti:
     - **livello** → un grande **QR code** con il nome del livello: i ragazzi lo inquadrano con il telefono e giocano
       subito (nelle missioni scelgono il ruolo e il codice come sempre);
     - **teoria** → la teoria della sezione divisa in diapositive, **un paragrafo per diapositiva**, con le figure;
     - **fuori** e **testo** → una diapositiva con il testo, grande;
  4. la **chiusura**: la prova per il distintivo (con il suo QR) e le domande per la chiacchierata.
- In basso, piccolo: «3 / 14», la fase in cui si è, e il pulsante per uscire.
- Funziona offline: i QR si disegnano sul telefono (libreria piccola dentro il sito, licenza MIT).

## Stato (ramo `capi`)

- Fatto: pagina `#/capi` (avviso con il link al gioco, domande di tutti, le mie attività, percorsi, schede), la scheda
  pronta «La bussola e l'azimut», **Le mie attività** (`js/capi-attivita.js`: crea, copia da una scheda pronta,
  fasi con su/giù, contenuti scelti da elenco, teoria intera o a paragrafi, livello con o senza codice partita,
  verifica, condividi con link, vedi e stampa) e **Presenta** (`js/capi-presenta.js`: copertina, fasi con timer
  facoltativo che resta anche sulle diapositive della fase e lampeggia a fine tempo, QR dei livelli con il codice,
  teoria un paragrafo per diapositiva senza i riquadri per i capi, chiusura con la prova; frecce, tastiera,
  trascinamento, schermo intero). Il livello aperto da un QR con il codice (`#/gioca/<id>/<codice>`) ha già il
  codice scritto.
- Schede pronte: «La bussola e l'azimut» (reparto), «Nord, sud, est, ovest» (lupetti), «Prepariamo l'uscita sulla
  carta» (clan). Promemoria «📶 Prima della riunione…» sulle schede e sulle attività (si chiude, torna dopo un mese).
- Da fare: le altre tre schede pronte; «I miei distintivi» da mostrare; il volantino.
