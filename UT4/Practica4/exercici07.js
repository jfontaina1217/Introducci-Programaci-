const prompt = require("prompt-sync")();

do {
console.log("===== Netllevant =====")
console.log("1. Consultar ordinadors")
console.log("2. Consultar perifèrics")
console.log("3. Consultar serveis tecnics")
console.log("0. Sortir")
let num = Number(prompt("Tria una opció: "))
if ( num == 0 ) {
    console.log("Gracies per visitar NETLLEVANT")
    break;
} else if ( num == 1 ) {
    console.log("Has seleccionat: ordinadors")
    break;
} else if ( num == 2 ) {
    console.log("Has seleccionat: perifèrics")
    break;
} else if ( num == 3 ) {
    console.log("Has seleccionat: serveis tecnics")
    break;
} else { 
    console.log("Opció no valida")
}
} while(true)