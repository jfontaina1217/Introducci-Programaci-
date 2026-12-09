const prompt = require("prompt-sync")();

let articles = 0
let impuesto = 0
let seleccio;

//Productes

let producte1 = "Ratolí"
let preu1 = 15
let producte2 = "Teclat"
let preu2 = 25
let producte3 = "Auriculars"
let preu3 = 40
let producte4 = "Cable HDMI"
let preu4 = 8
let producte5 = "Memòria USB"
let preu5 = 12



do {
console.log("=== CAIXA · NETLLEVANT ===")
console.log("1. Afegir producte")
console.log("2. Veure el tiquet")
console.log("3. Buidar el tiquet")
console.log("0. Cobrar i sortir")
seleccio = Number(prompt("Opció: "))

let producteseleccionat;
let quantitat;
let quantitatticket = 0
let preuticket = 0

console.log("")
switch (seleccio) {
    case 1: 
        console.log("--- CATÀLEG ---")
        for (let i = 1; i <= 5; i++) {
            switch (i) {
                case 1:
                    console.log(`1. ${producte1} · ${preu1}`)
                    break;
                case 2:
                    console.log(`2. ${producte2} · ${preu2}`)
                    break;
                case 3:
                    console.log(`3. ${producte3} · ${preu3}`)
                    break;
                case 4:
                    console.log(`4. ${producte4} · ${preu4}`)
                    break;
                case 5:
                    console.log(`5. ${producte5} · ${preu5}`)
                    break;
            }
        }
        while (true) {
            producteseleccionat = Number(prompt("Introdueix el codi del producte: "))
            if (producteseleccionat >= 1 && producteseleccionat <= 5) break;
            console.log("Codi no vàlid.")
        }
        while (true) {
            quantitat = Number(prompt("Introdueix la quantitat desitjada: "))
            if (quantitat > 0) break;
            console.log("La quantitat ha de ser 1 o més.")
        }
        switch (producteseleccionat) {
            case 1:
                preuticket = preuticket + (quantitat * preu1)
                quantitatticket = quantitatticket + quantitat
                console.log(quantitatticket)
                console.log(`Afegit: ${quantitat} x ${producte1} = ${quantitat * preu1}`)
                break;
            case 2:
                preuticket = preuticket + (quantitat * preu2)
                quantitatticket = quantitatticket + quantitat
                console.log(`Afegit: ${quantitat} x ${producte2} = ${quantitat * preu2}`)
                break;
            case 3:
                preuticket = preuticket + (quantitat * preu3)
                quantitatticket = quantitatticket + quantitat
                console.log(`Afegit: ${quantitat} x ${producte3} = ${quantitat * preu3}`)
                break;
            case 4:
                preuticket = preuticket + (quantitat * preu4)
                quantitatticket = quantitatticket + quantitat
                console.log(`Afegit: ${quantitat} x ${producte4} = ${quantitat * preu4}`)
                break;
            case 5:
                preuticket = preuticket + (quantitat * preu5)
                quantitatticket = quantitatticket + quantitat
                console.log(`Afegit: ${quantitat} x ${producte5} = ${quantitat * preu5}`)
                break;
        }
        break;
    case 2:
        console.log(`Tiquet: ${quantitatticket} articles · ${preuticket} €`)
        break;
    case 3:
        quantitatticket = 0
        preuticket = 0
        console.log("Tiquet buidat.")
        break;
    case 0:
        break;
}

} while (seleccio != 0)