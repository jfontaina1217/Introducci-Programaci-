const prompt = require("prompt-sync")();

let positius = 0
let negatius = 0
let zeros = 0

for (let i = 0; i < 10; i++) {
  let num = Number(prompt("Introdueix un número:"))

  if (num > 0) {
    positius++
  } else if (num < 0) {
    negatius++
  } else {
    zeros++
  }
}

console.log(`Numeros positius: ${positius}`)
console.log(`Numeros negatius: ${negatius}`)
console.log(`Zeros: ${zeros}`)