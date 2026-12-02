const prompt = require("prompt-sync")();

let num = Number(prompt("Introdueix un número: "))

for (num; num >= 0; num--) {
    console.log(num)
}
console.log("La classe comença ara!")