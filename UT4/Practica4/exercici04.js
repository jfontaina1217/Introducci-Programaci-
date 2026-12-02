const prompt = require("prompt-sync")();

let num = Number(prompt("Introdueix un número: "))
let i = 1
let suma = 0
while (i < num + 1) {
    suma = suma + i
    i++
}
console.log(`La suma dels numeros de l'1 al ${num} és: ${suma}`)