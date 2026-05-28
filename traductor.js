const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingrese una frase: ", function(frase) {

    let vocales = "aeiouAEIOU";
    let resultado = "";

    for (let i = 0; i < frase.length; i++) {
        let letra = frase[i];

        resultado += letra;

        if (vocales.includes(letra)) {
            resultado += "p" + letra;
        }
    }

    console.log("Resultado:", resultado);

    rl.close();
});