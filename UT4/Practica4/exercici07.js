const prompt = require("prompt-sync")();
let num;
do {
console.log("===== Netllevant =====")
console.log("1. Consultar ordinadors")
console.log("2. Consultar perifèrics")
console.log("3. Consultar serveis tecnics")
console.log("0. Sortir")
num = Number(prompt("Tria una opció: "))
if ( num == 0 ) {
    console.log("Gracies per visitar NETLLEVANT")
} else if ( num == 1 ) {
    console.log("Has seleccionat: ordinadors")
} else if ( num == 2 ) {
    console.log("Has seleccionat: perifèrics")
} else if ( num == 3 ) {
    console.log("Has seleccionat: serveis tecnics")
} else { 
    console.log("Opció no valida")
}
} while(num != 0 || num != 1 || num != 2 || num != 3)