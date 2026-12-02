const prompt = require("prompt-sync")();

let num = Number(prompt("Introdueix un número: "))

for (let mult = 1; mult <=10; mult++) {
    console.log(`${num * mult}`)
}
