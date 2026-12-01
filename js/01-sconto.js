// Traccia 01 · Lo sconto del 20%
// La consegna è nel README, alla voce "01 · Lo sconto del 20%".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const prezziOriginali = [10, 25, 4.5, 80, 12];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: i prezzi scontati 
  Metodo: tramite map copio la lista e salvo i dati scontati 
  Restituisce: i prezzi scontati 

  STEPS
  1 - utilizzando map
  2 - prendo la lista originale e sottraggo il 20%
  3 - creo una nuova lista contenente i prezzi scontati 
*/

// # Il tuo codice

const prezziScontati = prezziOriginali.map((prezzi) => { return prezzi - prezzi * 0.20 })

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"
console.log(prezziScontati)
