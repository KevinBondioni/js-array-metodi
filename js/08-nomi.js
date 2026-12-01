// Traccia 08 · Nomi da 3 a 5 lettere
// La consegna è nel README, alla voce "08 · Nomi da 3 a 5 lettere".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const nomiIscritti = ['Al', 'Ugo', 'Marta', 'Federico', 'Lia', 'Giovanni', 'Elena', 'Bo'];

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
const nomiPerIlBadge = nomiIscritti.filter((nome) => nome.length >= 3 && nome.length <= 5)

console.log(nomiPerIlBadge)
// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

const nomiIscritti2 = ['Anna', 'Bea', 'Massimo']
const nomiPerIlBadge2 = nomiIscritti2.filter((nome) => nome.length >= 3 && nome.length <= 5)
console.log(nomiPerIlBadge2)