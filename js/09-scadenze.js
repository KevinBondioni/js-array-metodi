// Traccia 09 · Il documento che scade
// La consegna è nel README, alla voce "09 · Il documento che scade".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const giorniAllaScadenza = [30, 12, 5, 60, 2];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio:
  Metodo:
  Restituisce:

  STEPS
  1 -
  2 -
  3 -
*/

// # Il tuo codice
const inScadenza = giorniAllaScadenza.find((giorni) => giorni <= 7)
const index = giorniAllaScadenza.indexOf(inScadenza)

const giorniInScadenza = giorniAllaScadenza.filter((giorni) => giorni <= 7)


console.log(`Il documento ${index + 1} scade tra ${inScadenza} giorni`)
console.log(giorniInScadenza.length)
// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

const giorniAllaScadenza2 = [30, 40];

const inScadenza2 = giorniAllaScadenza2.find((giorni) => giorni <= 7)
if (inScadenza2 === undefined) {
  console.log(`Nessun documento in scadenza`)
}
else {
  const index2 = giorniAllaScadenza2.indexOf(inScadenza2)
  const giorniInScadenza2 = giorniAllaScadenza2.filter((giorni) => giorni <= 7)

  console.log(`Il documento ${index2 + 1} scade tra ${inScadenza2} giorni`)
  console.log(giorniInScadenza2.length)
}

