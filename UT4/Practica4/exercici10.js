const prompt = require("prompt-sync")();
let intent = 1
let block = false
while(true) {
    console.log(`Intent ${intent} de 5`)
    let contrasenya = prompt("Introduex la contrasenya: ")
    if (contrasenya == "LLEVANT") break;
    if (intent == 5) {
        block = true
        break;
    }
    console.log("Contrasenya incorrecta.")
    intent++
}

if (block == true) {
    console.log("Accés bloquejat!")
} else {
    console.log("Accés autoritzat!")
}