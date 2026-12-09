const prompt = require("prompt-sync")();

const MINIM = 3
const MAXIM = 10

console.log("=== MONITOR DE CONNEXIÓ · NETLLEVANT ===")

let mesures;

do {
    mesures = Number(prompt("Quantes mesures es volen fer? indica un nombre entre 3 i 10: "))
    if (mesures >= MINIM && mesures <= MAXIM) {
        break;
    } else {
        console.log("Numero invalido")
    }
} while (true)

let numfallos = 0
let paquetesenviados = 0
let paquetesrecibidos = 0
let paquetesperdidos = 0
let pingminim = 0
let pingmaxim = 0
let sumapings = 0
let mesurahastag = ""
let pinghastag = 0
for (let mesuresfetes = 1; mesuresfetes <= mesures; mesuresfetes++) {
    while (true) {
        let ping = Number(prompt(`Introdueix el ping de la mesura ${mesuresfetes}: `))
        if (ping >= 0) {
            if (ping == 0) {
                numfallos++
                paquetesenviados++
                paquetesperdidos++
                console.log(`Mesura ${mesuresfetes}: PERDUT`)
                break;
            } else {
                if (ping < pingminim || pingminim == 0){
                    pingminim = ping
                }
                if (ping > pingmaxim || pingmaxim == 0) {
                    pingmaxim = ping
                }
                numfallos = 0
                paquetesenviados++
                paquetesrecibidos++
                sumapings = sumapings + ping
                if (ping >= 10) {
                    pinghastag = ping / 10
                    for (let j = 0; j < Math.floor(pinghastag).toFixed(0); j++) {
                     mesurahastag = String(mesurahastag) + "#"
                    }
                }
                console.log(`Mesura 1:${mesurahastag} ${ping} ms`)
                mesurahastag = ""
                break;
            }
        } else {
            console.log("El ping no pot ser negatiu")
        }
    }
    if (numfallos == 3) {
        break;
    } else {
        continue;
    }
}
let pingmitja = sumapings / paquetesrecibidos
let porcentajeperdidos = paquetesperdidos * 100 / paquetesenviados
let qualitat;
if (sumapings == 0) {
    qualitat = "Sense connexió"
} else if (porcentajeperdidos > 20) {
    qualitat = "Inestable"
} else if (pingmitja < 50) {
    qualitat = "Bona"
} else if (pingmitja < 150) {
    qualitat = "Acceptable"
} else {
    qualitat = "Dolenta"
}


console.log("")
console.log("--- RESULTATS ---")
if (numfallos == 3) {
    console.log("Prova aturada: 3 paquets perduts seguits.")
}
console.log(`Paquets enviats: ${paquetesenviados}`)
console.log(`Paquets rebuts: ${paquetesrecibidos}`)
console.log(`Paquets perduts: ${paquetesperdidos} (${porcentajeperdidos}%)`)
if (sumapings != 0) {
    console.log(`Ping mínim: ${pingminim}`)
    console.log(`Ping màxim: ${pingmaxim}`)
    console.log(`Ping mitja: ${pingmitja}`)
}
console.log(`Qualitat: ${qualitat}`)
