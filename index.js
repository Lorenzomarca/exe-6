
let entrada = prompt("Digite o número que você quer ver a tabuada:");
let numero = Number(entrada);


if (isNaN(numero) || entrada === "") {
    console.log("Por favor, digite um número válido!");
} else {
    console.log(`Tabuada do ${numero}:`);
    

    for (let i = 1; i <= 10; i++) {
        let resultado = numero * i;
        console.log(`${numero} x ${i} = ${resultado}`);
    }
}