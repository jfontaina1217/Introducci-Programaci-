const prompt = require("prompt-sync")();

while(true) {
    let contrasenya = prompt("Introdueix la contrasenya: ")
    if (contrasenya == "SMX2026") {
        console.log("Accés autoritzat!")
        break;
    } else {
        console.log("Contrasenya Incorrecta")
    }
}