// Traccia 05 · Tutti i test superati?
// La consegna è nel README, alla voce "05 · Tutti i test superati?".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const esitiTest = [true, true, false, true];
const esitiTest2 = [true, true, true];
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

console.log(esitiTest.every((esito) => esito == true))
console.log(esitiTest2.every((esito) => esito == true))

console.log(esitiTest.some((esito) => esito == false))
console.log(esitiTest2.some((esito) => esito == false))

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

