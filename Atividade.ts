// O programa deverá solir ao usuário, que ele digite via teclado 5 cores e deverá adicioná-las individualmente no Array.
// Mostre na tela todas as cores adicionadas. 
// Mostre na tela todas as cores adicionadas, ordenadas em ordem crescente.

import leia = require("readline-sync");

const cores: Array<string> = new Array<string>

for (let i = 0; i < 5; i++) {
    let cor: string = leia.question("Digite a cor desejada: ");
    cores.push(cor);
}

console.log("As cores listadas são: ");
console.log(cores);
const ordenadas = [cores].sort();
console.log("As cores em ordem crescente: ");
console.log(ordenadas);
