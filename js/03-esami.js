// Traccia 03 · Il primo esame non superato
// La consegna è nel README, alla voce "03 · Il primo esame non superato".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const votiEsami = [24, 28, 17, 30, 15];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: trovare il primo esame non superato 
  Metodo: find
  Restituisce: il primo voto sotto il 18

  STEPS
  1 -
  2 -
  3 -
*/

// # Il tuo codice

const primoEsameNonSuperato = votiEsami.find(
  (voto) => {
    return voto < 18
  }
)
console.log(primoEsameNonSuperato)

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

const votiEsami2 = [27, 30, 22]
const votiEsami3 = [18, 17]

const primoEsameNonSuperato2 = votiEsami2.find(
  (voto) => {
    return voto < 18
  }
)
console.log(primoEsameNonSuperato2)

const primoEsameNonSuperato3 = votiEsami3.find(
  (voto) => {
    return voto < 18
  }
)
console.log(primoEsameNonSuperato3)