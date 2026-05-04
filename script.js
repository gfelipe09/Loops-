let qtdRepeats;

do {

    qtdRepeats = Number(prompt("Insira uma quantidade para repetir: "));

} while (isNaN(qtdRepeats) || qtdRepeats < 1);
//Esse loop impede que o usuário digite uma letra ou um número menor que 1

let soma = 0;
let positivos = 0;
let num;
let i = 1;

while (i <= qtdRepeats) {

    do {

        num = Number(prompt(`[${i}] Insira um número: `));

    } while (isNaN(num));

    soma = soma + num;

    if (num > 0) {

        positivos = positivos + 1;
        
    }

    i = i + 1;

}

alert(`A soma dos números é ${soma} e a quantidade de positivos é ${positivos}`);