// Traccia 07 · Da trentesimi a decimi
// La consegna è nel README, alla voce "07 · Da trentesimi a decimi".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const votiTrentesimi = [18, 24, 27, 30, 21];
const votiTrentesimi2 = [15, 3]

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

const votiDecimi = votiTrentesimi.map((voto) => voto / 30 * 10)

console.log(votiDecimi)

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

const votiDecimi2 = votiTrentesimi2.map((voto) => voto / 30 * 10)

console.log(votiDecimi2)