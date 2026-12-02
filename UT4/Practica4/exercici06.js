const prompt = require("prompt-sync")();

do {
let edat = Number(prompt("Introdueix la teva edat: "))
if (edat >= 16 && edat <= 100) {
    break;
} else {
    console.log("Edat incorrecta. Torna-ho a provar.")
}
} while (true)
console.log("Edat registrada correctament!")