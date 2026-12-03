const prompt = require("prompt-sync")();

let numnotes = 0
let sumatotal = 0

while (true) {
    let nota = Number(prompt("Introdueix una nota (-1 per acabar): "))
    if (nota == -1) {
        break;
    } else {
        numnotes++
        sumatotal = sumatotal + nota
    }
}

if (numnotes != 0) {
    console.log(`Nombre de notes: ${numnotes}`)
    console.log(`Suma total: ${sumatotal}`)
    console.log(`Mitjana: ${sumatotal / numnotes}`)
} else {
    console.log("No s'ha introduit cap nota: no es pot calcular la mitjana.")
}