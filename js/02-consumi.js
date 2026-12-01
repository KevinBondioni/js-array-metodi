// Traccia 02 · I consumi di casa
// La consegna è nel README, alla voce "02 · I consumi di casa".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.

const consumiKwh = [8.2, 12.5, 15.1, 9.8, 22.4, 7.3, 18.9];
const sogliaAllarme = 15;


/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: stampare il resoconto dei consumi con allert quando il consumo supera il limite 
  Metodo: passo la lista con un foreach 
  Restituisce: il console.log di tutti i giorni in caso di limite sueerato invece un console warn e consumo alto!

  STEPS
  1 - creo il cliclo con for each 
  2 -
  3 -
*/

// # Il tuo codice
function reportConsumi(consumo, i) {
  if (consumo > sogliaAllarme) {
    console.warn(`Giorno ${i + 1}, consumi: ${consumo} kWh. Consumo alto!`)
  }
  else {
    console.log(`Girono: ${i + 1}. consumi: ${consumo} kWh.`)
  }
}

consumiKwh.forEach(reportConsumi)


// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

