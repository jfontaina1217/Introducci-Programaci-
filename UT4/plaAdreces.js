const prompt = require("prompt-sync")();

console.log("=== PLA D'ADREÇAMENT · NETLLEVANT ===")

let terceroctet;
let numeroclases;
let equipsaula;

do {
    terceroctet = Number(prompt("Tercer octet de la xarxa (192.168.x.0): "))
    if (terceroctet > 0 && terceroctet < 255) break;
    console.log("Octet introduit incorrecte")
} while (true)

console.log(`Xarxa: 192.168.${terceroctet}.0/24 · Router: 192.168.${terceroctet}.1`)

do {
    numeroclases = Number(prompt("Nombre d'aules (1-4): "))
    if (numeroclases >= 1 && numeroclases <= 4) break;
    console.log("Nombre introduit incorrecte")
} while (true)

do {
    equipsaula = Number(prompt("Nombre d'aules (1-30): "))
    if (equipsaula >= 1 && equipsaula <= 30) break;
    console.log("Nombre introduit incorrecte")
} while (true)

for (let i = 1;  i < numeroclases; i++) {
    console.log(`--- Aula ${i} · Xarxes ---`)
    console.log(`Impressora --> 192.168.${terceroctet}.${50 * i}`)
    for (let j = 1; j < equipsaula; j++) {
        console.log(`A${i}-PC${j} --> 192.168.${terceroctet}.${50 * i + j}`)
    }
}