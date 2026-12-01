// Traccia 06 · Sotto zero
// La consegna è nel README, alla voce "06 · Sotto zero".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const temperatureMedie = [3.5, 1.2, -0.8, 2.1, 4, -2.3, 0.5];
const temperatureMedie2 = [5, 7.2, 3, 0]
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

console.log(temperatureMedie.some((temperatura) => temperatura < 0))
let totale = temperatureMedie.filter((temperatura) => temperatura < 0)
console.log(totale.length)

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

console.log(temperatureMedie2.some((temperatura) => temperatura < 0))
let totale2 = temperatureMedie2.filter((temperatura) => temperatura < 0)
console.log(totale2.length)