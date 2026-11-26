# js-array-metodi

Esercizio da fare da soli sugli argomenti di giovedì 26/11: i metodi degli array `forEach`, `map`, `filter`, `find`, `some` ed `every`, con le arrow function di martedì come callback. Servono anche le condizioni, `length`, `indexOf` e `toFixed` delle lezioni prima.

## Cosa devi fare

Dieci tracce, ordinate dalla più facile alla più difficile, più due bonus. Ogni traccia parte da un array già pronto e fa una domanda legata a una situazione vera: i saldi, la bolletta, il libretto degli esami, le recensioni, le scadenze dei documenti…

Per ogni domanda la parte importante è **scegliere il metodo giusto**. Prima di scrivere codice chiediti: voglio fare qualcosa per ognuno? Un array trasformato? Solo alcuni? Il primo che…? Almeno uno? Tutti?

Ogni traccia ha la sua pagina HTML e il suo file JavaScript, già collegati. **Scrivi solo nel file `.js`** della traccia: le pagine HTML non si toccano. Fai le tracce in ordine: non devi finirle tutte in una sera.

## Prima di cominciare

- **Suggerimenti AI di Antigravity spenti**, come a lezione: l'autocompletamento ti scriverebbe la riga intera.
- Apri la pagina della traccia con **doppio clic** sul file `.html`, dalla cartella del progetto. Se si apre un browser diverso da Chrome: tasto destro sul file, **Apri con** e scegli Google Chrome.
- **Console sempre aperta**: F12, scheda Console. Su Mac Cmd+Opt+J.
- Dopo ogni modifica salva il file e premi **F5** nella pagina.
- Stavolta **niente ciclo `for`**: ogni traccia si risolve con i metodi di giovedì. Le callback scrivile come arrow function, con le tonde intorno ai parametri; quando la funzione restituisce solo un valore, usa il return implicito.
- Chrome scrive gli array con la lunghezza davanti: `(5) [8, 20, 3.6, 64, 9.6]`. Nelle prove qui sotto c'è solo la parte tra quadre.

## Cosa trovi qui

```
├── 01-sconto.html … 10-ore-lavorate.html   ← una pagina per traccia: si apre con doppio clic
├── bonus-1-citta.html, bonus-2-iva.html
├── js/
│   ├── 01-sconto.js                        ← qui scrivi il codice della traccia 1
│   ├── …
│   └── bonus-2-iva.js
├── README.md                               ← questo file
├── AGENTS.md                               ← le istruzioni per il tutor AI
└── TUTOR.md                                ← le note del docente sull'esercizio, per il tutor AI
```

## Come lavori su ogni traccia

Ogni file `.js` contiene già l'array (o gli array) della traccia e lo scheletro dei commenti. Dentro:

1. **Rispondi alle tre domande** per ogni richiesta della traccia: cosa voglio? Quale metodo? Che cosa restituisce: niente, un array, un elemento, `true`/`false`?
2. **Scrivi gli STEPS**: i passi in italiano, uno per riga, prima del codice.
3. **Scrivi il codice.** Salva il risultato del metodo in una costante con un nome parlante in italiano (`prezziScontati`, `primoEsameNonSuperato`). L'unica eccezione è `forEach`, che non restituisce niente.
4. **Scrivi le prove** sotto il codice: un `console.log` per ogni caso di "Come verifichi". Quando la prova usa un array diverso, scrivilo sotto i dati con un nome nuovo (per esempio `votiEsamiTuttiSuperati`) e usa lo stesso metodo.
5. **Apri la pagina** con doppio clic e controlla in console che **tutti** i risultati siano quelli attesi.
6. **Fai un commit** quando la traccia funziona. Una traccia, un commit.

Il **Suggerimento** è chiuso: aprilo solo se resti bloccato.

## Come consegnare

1. Fai il **fork** di questa repo: bottone **Fork** in alto a destra, lascia il nome `js-array-metodi`. Il fork è la tua consegna: così il docente la vede.
2. Clona il **tuo** fork sul computer (`git clone` con l'indirizzo del tuo fork, non di questa repo) e apri la cartella in Antigravity.
3. Dopo ogni traccia: `git add`, `git commit` con un messaggio che dice quale traccia hai fatto, `git push` sul tuo fork.
4. Nessuna scadenza. Quando hai finito, incolla il link del tuo fork nel canale del corso.

---

## Le tracce

### 01 · Lo sconto del 20%

*Arrivano i saldi: ogni prezzo scende del 20%.*

- **Obiettivo**: dall'array `prezziOriginali` ottieni un array nuovo, `prezziScontati`, con ogni prezzo scontato del 20%. L'array di partenza non deve cambiare.
- **Come verifichi**:
  - `prezziScontati` → `[8, 20, 3.6, 64, 9.6]`;
  - `prezziOriginali`, stampato dopo → `[10, 25, 4.5, 80, 12]`, come prima;
  - i due array hanno la stessa lunghezza: 5. Perché, con questo metodo, è sempre così?
  - se l'ultimo prezzo esce `9.600000000000001`, il conto è giusto: è un arrotondamento del computer con i decimali. Prova a scrivere lo sconto in un altro modo, per esempio togliendo dal prezzo il suo 20%.

<details>
<summary>Suggerimento</summary>

Un array nuovo, con un elemento per ogni elemento di partenza: è il metodo dei prezzi da asporto della lezione. Lo sconto l'hai già calcolato in `calcolaPrezzoScontato`. Dispensa [Metodi degli array](https://kb-aiwd.andreadev237.workers.dev/lezioni/js-array-metodi#map), capitolo "map".

</details>

### 02 · I consumi di casa

*La bolletta della settimana, giorno per giorno.*

- **Obiettivo**: stampa in console ogni consumo di `consumiKwh` con il numero del giorno, per esempio `Giorno 1: 8.2 kWh`. Se il consumo supera `sogliaAllarme`, stampa invece con `console.warn` e aggiungi `consumo alto!`.
- **Come verifichi**:
  - in console sette righe, da `Giorno 1: 8.2 kWh` a `Giorno 7: 18.9 kWh, consumo alto!`;
  - tre righe sono gialle, con il triangolo: i giorni 3, 5 e 7;
  - cambia `sogliaAllarme` in 20: resta gialla solo la riga del giorno 5. Poi rimettila a 15.

<details>
<summary>Suggerimento</summary>

Qui non serve un array nuovo: per ognuno fai qualcosa. Il numero del giorno viene dal secondo parametro della callback, l'indice, che parte da 0. `console.warn` si usa come `console.log`: cambia solo il colore della riga in console. Dispensa [Metodi degli array](https://kb-aiwd.andreadev237.workers.dev/lezioni/js-array-metodi#foreach), capitolo "Dal for al forEach".

</details>

### 03 · Il primo esame non superato

*Il libretto: dove mi sono fermato la prima volta?*

- **Obiettivo**: in `votiEsami` trova il **primo** voto sotto il 18 e salvalo in `primoEsameNonSuperato`.
- **Come verifichi**:
  - `primoEsameNonSuperato` → `17`: c'è anche il 15, ma viene dopo;
  - con l'array `[27, 30, 22]` → `undefined`. Che cosa vuol dire?
  - con l'array `[18, 17]` → `17`: il 18 è superato.

<details>
<summary>Suggerimento</summary>

Ne vuoi uno solo, il primo che rispetta una condizione. Il metodo si ferma appena lo trova e, se non trova niente, restituisce `undefined`. Dispensa [Metodi degli array](https://kb-aiwd.andreadev237.workers.dev/lezioni/js-array-metodi#find), capitolo "find".

</details>

### 04 · Le recensioni migliori

*Le recensioni da mettere in vetrina.*

- **Obiettivo**: da `stelleRecensioni` ottieni l'array delle recensioni con **almeno 4 stelle**, poi stampa quante sono: `Recensioni da 4 stelle in su: 5`. Poi fai lo stesso con le recensioni con **più di 4** stelle.
- **Come verifichi**:
  - almeno 4 stelle → `[5, 4, 5, 5, 4]` e `Recensioni da 4 stelle in su: 5`;
  - più di 4 stelle → `[5, 5, 5]`;
  - più di 5 stelle → `[]`. Perché non `undefined`?

<details>
<summary>Suggerimento</summary>

Vuoi solo alcuni elementi: il metodo restituisce un array, anche vuoto. Per contarli c'è una proprietà che conosci dagli array. "Almeno 4" e "più di 4" sono due operatori diversi. Dispensa [Metodi degli array](https://kb-aiwd.andreadev237.workers.dev/lezioni/js-array-metodi#filter), capitolo "filter".

</details>

### 05 · Tutti i test superati?

*Prima di pubblicare un sito si lanciano i test: deve passare tutto.*

- **Obiettivo**: `esitiTest` contiene `true` per ogni test superato e `false` per ogni test fallito. Scopri se sono stati superati **tutti** e salva la risposta in `tuttiSuperati`.
- **Come verifichi**:
  - `tuttiSuperati` → `false`;
  - con l'array `[true, true, true]` → `true`;
  - ora chiediti il contrario: c'è **almeno un** test fallito? Con `esitiTest` → `true`, con `[true, true, true]` → `false`.

<details>
<summary>Suggerimento</summary>

La risposta è un sì o un no. "Tutti?" e "almeno uno?" sono due metodi diversi. La condizione può essere `esito === true`: ma `esito` è già `true` o `false`… Dispensa [Metodi degli array](https://kb-aiwd.andreadev237.workers.dev/lezioni/js-array-metodi#some-every), capitolo "some ed every".

</details>

### 06 · Sotto zero

*Le temperature medie della settimana in montagna.*

- **Obiettivo**: scopri se in `temperatureMedie` c'è **almeno un** giorno sotto zero. Poi conta quanti sono.
- **Come verifichi**:
  - almeno uno sotto zero → `true`;
  - giorni sotto zero → `2`;
  - con l'array `[5, 7.2, 3, 0]` → `false`: lo zero non è sotto zero.

<details>
<summary>Suggerimento</summary>

Sono due domande, quindi due metodi: uno risponde sì o no, l'altro ti dà gli elementi da contare (come nella traccia 04). Dispensa [Metodi degli array](https://kb-aiwd.andreadev237.workers.dev/lezioni/js-array-metodi#scelta), capitolo "Quale metodo scelgo?".

</details>

### 07 · Da trentesimi a decimi

*All'università i voti sono in trentesimi, a scuola in decimi.*

- **Obiettivo**: da `votiTrentesimi` ottieni l'array `votiDecimi`, con ogni voto convertito in decimi. Scrivi la callback con il return implicito, su una riga.
- **Come verifichi**:
  - `votiDecimi` → `[6, 8, 9, 10, 7]`;
  - con l'array `[15, 3]` → `[5, 1]`;
  - prova a scrivere la callback **con** le graffe ma senza `return`: esce `[undefined, undefined, undefined, undefined, undefined]`. Perché? Poi rimettila com'era.

<details>
<summary>Suggerimento</summary>

Un voto in trentesimi diventa in decimi dividendo per 30 e moltiplicando per 10. Un array trasformato, della stessa lunghezza: lo stesso metodo della traccia 01. La trappola delle graffe è quella di martedì. Dispensa [Metodi degli array](https://kb-aiwd.andreadev237.workers.dev/lezioni/js-array-metodi#map), capitolo "map".

</details>

### 08 · Nomi da 3 a 5 lettere

*I cartellini dei badge hanno spazio per pochi caratteri.*

- **Obiettivo**: da `nomiIscritti` tieni solo i nomi lunghi **da 3 a 5 lettere**, estremi compresi, e salvali in `nomiPerIlBadge`.
- **Come verifichi**:
  - `nomiPerIlBadge` → `['Ugo', 'Marta', 'Lia', 'Elena']`;
  - `Al` e `Bo` (2 lettere) e `Federico`, `Giovanni` (8) restano fuori;
  - con l'array `['Anna', 'Bea', 'Massimo']` → `['Anna', 'Bea']`.

<details>
<summary>Suggerimento</summary>

Anche una stringa ha `length`, come un array. La condizione ha due parti che devono essere vere insieme: quale operatore logico le unisce? Dispensa [Metodi degli array](https://kb-aiwd.andreadev237.workers.dev/lezioni/js-array-metodi#filter), capitolo "filter".

</details>

### 09 · Il documento che scade

*Carta d'identità, patente, passaporto…: quale rinnovo per primo?*

- **Obiettivo**: `giorniAllaScadenza` contiene, per ogni documento, quanti giorni mancano alla scadenza. Trova il **primo** documento che scade entro 7 giorni (7 compreso) e stampa `Il documento 3 scade tra 5 giorni`. Il numero del documento è la sua posizione nell'array, contando da 1.
- **Come verifichi**:
  - `Il documento 3 scade tra 5 giorni`: c'è anche quello da 2 giorni, ma viene dopo;
  - quanti documenti scadono entro 7 giorni? → `2`;
  - con l'array `[30, 40]` il primo documento è `undefined`: in quel caso stampa `Nessun documento in scadenza`.

<details>
<summary>Suggerimento</summary>

Prima trovi il valore, poi la sua posizione: c'è un metodo degli array che conosci dalla lezione sugli array e che restituisce l'indice di un valore. Per il caso `undefined` ti serve un `if` sul risultato. Dispensa [Metodi degli array](https://kb-aiwd.andreadev237.workers.dev/lezioni/js-array-metodi#find), capitolo "find".

</details>

### 10 · Le ore in minuti

*Il foglio presenze vuole i minuti, non le ore.*

- **Obiettivo**: tre passi.
  1. Da `oreLavorate` ottieni l'array `minutiLavorati`.
  2. Stampa una riga per ogni giorno con il nome preso da `giorniSettimana`: `lunedì: 480 minuti`.
  3. Calcola il totale della settimana e stampa `Totale: 2325 minuti`.
- **Come verifichi**:
  - `minutiLavorati` → `[480, 450, 540, 360, 495]`;
  - cinque righe, da `lunedì: 480 minuti` a `venerdì: 495 minuti`;
  - `Totale: 2325 minuti`.

<details>
<summary>Suggerimento</summary>

Tre passi, due metodi: un array trasformato e poi qualcosa per ognuno. Il nome del giorno sta nell'altro array alla stessa posizione: usa l'indice. Per il totale serve un accumulatore, dichiarato **fuori** dalla callback, come il totale del tavolo a lezione. Dispensa [Metodi degli array](https://kb-aiwd.andreadev237.workers.dev/lezioni/js-array-metodi#callback), capitolo "La callback".

</details>

---

## Bonus (facoltativi)

Solo se hai finito le tracce. Stesse regole: le tre domande, STEPS, doppio clic.

### Bonus 1 · Città di più parole

*Il modulo della prenotazione deve accettare anche "New York".*

- **Obiettivo**: scopri se in `elencoCitta` c'è almeno una città di più parole, cioè con uno spazio nel nome. Poi ottieni l'array di quelle città. È una **ricerca guidata**: le stringhe hanno anche loro un metodo `includes`, che non abbiamo visto. Cercalo su MDN ("String includes") e leggi l'esempio.
- **Come verifichi**:
  - almeno una città di più parole → `true`;
  - le città di più parole → `['New York', 'Los Angeles']`;
  - con l'array `['Roma', 'Bari']` → `false` e `[]`.

<details>
<summary>Suggerimento</summary>

Una città ha più parole se il suo nome contiene `' '`, uno spazio tra due apici. L'`includes` delle stringhe funziona come quello degli array: restituisce `true` o `false`. Dispensa [Metodi degli array](https://kb-aiwd.andreadev237.workers.dev/lezioni/js-array-metodi#some-every).

</details>

### Bonus 2 · Lo scontrino con l'IVA

*Al supermercato i prezzi a scaffale sono netti: alla cassa si aggiunge l'IVA al 22%.*

- **Obiettivo**: da `prezziSupermercato` ottieni l'array dei prezzi con l'IVA. Poi stampa ogni prezzo con due decimali e il simbolo dell'euro, e alla fine il totale: `Totale: 24.62 €`.
- **Come verifichi**:
  - i prezzi con l'IVA, stampati uno per riga → `1.46 €`, `4.27 €`, `1.21 €`, `14.64 €`, `3.04 €`;
  - `Totale: 24.62 €`;
  - l'array dei prezzi con l'IVA, stampato così com'è, ha dei numeri lunghi come `3.0378000000000003`: per questo i due decimali si mettono solo quando stampi.

<details>
<summary>Suggerimento</summary>

È la traccia 10 con i soldi: un array trasformato, poi qualcosa per ognuno con un accumulatore fuori. Il prezzo con l'IVA è il prezzo più il suo 22%. Per i due decimali c'è `toFixed(2)`. Somma i prezzi con l'IVA senza arrotondarli, e arrotonda solo il totale.

</details>

---

## Per ripassare

- Dispensa [Metodi degli array](https://kb-aiwd.andreadev237.workers.dev/lezioni/js-array-metodi), con la tabella "Quale metodo scelgo?".
- Dispensa [Scope e arrow function](https://kb-aiwd.andreadev237.workers.dev/lezioni/js-arrow-function), per il return implicito e le graffe.
- MDN: [forEach](https://developer.mozilla.org/it/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach), [map](https://developer.mozilla.org/it/docs/Web/JavaScript/Reference/Global_Objects/Array/map), [filter](https://developer.mozilla.org/it/docs/Web/JavaScript/Reference/Global_Objects/Array/filter), [find](https://developer.mozilla.org/it/docs/Web/JavaScript/Reference/Global_Objects/Array/find), [some](https://developer.mozilla.org/it/docs/Web/JavaScript/Reference/Global_Objects/Array/some), [every](https://developer.mozilla.org/it/docs/Web/JavaScript/Reference/Global_Objects/Array/every).
- Quando un metodo restituisce qualcosa di strano, metti un `console.log` dentro la callback: che valore arriva a ogni giro?

Se usi l'AI, il file `AGENTS.md` la fa lavorare da tutor: ti fa domande e ti indica dove guardare, senza darti la soluzione.
