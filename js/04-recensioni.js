// Traccia 04 · Le recensioni migliori
// La consegna è nel README, alla voce "04 · Le recensioni migliori".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const stelleRecensioni = [5, 3, 4, 5, 2, 5, 1, 4];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: il numero delle recensioni con 4 o piu stelle 
  Metodo: ogni volta che ho una recensione che rispettal e caratteristiche aggiungo 1
  Restituisce:

  STEPS
  1 - 
  2 -
  3 -
*/

// # Il tuo codice

const totaleRecensioni = stelleRecensioni.filter(
  (recensione) => {
    return recensione >= 4
  })
console.log(totaleRecensioni)
console.log(totaleRecensioni.length)

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

