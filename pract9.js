// 1. Escriba un programa que solicite al usuario una cadena de texto (palabra o
// frase) utilizando la librería readline, el programa debe de contener una función
// que permita recibir la cadena ingresada y devuelva una cadena con todas sus
// letras ordenadas alfabéticamente.
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function ordenarAlfabeticamente(cadena) {
    return cadena.split('').sort().join('');
}

rl.question('Ingrese una cadena de texto: ', (input) => {
    const resultado = ordenarAlfabeticamente(input);
    console.log('Cadena ordenada alfabéticamente:', resultado);


// 2. Escriba un programa que solicite al usuario una cadena de texto, este
// programa debe de contener una función que reciba la cadena como parámetro
// y devuelva una nueva cadena donde la primera letra de cada palabra esté en
// mayúsculas.

function capitalizarPalabras(cadena) {
    return cadena.split(' ').map(palabra => palabra.charAt(0).toUpperCase() + palabra.slice(1)).join(' ');
}

rl.question('Ingrese una cadena de texto: ', (input) => {
    const resultado = capitalizarPalabras(input);
    console.log('Cadena con palabras capitalizadas:', resultado);




// 3. Cree un programa que solicite al usuario su salario base, el número de horas
// extras trabajadas y el valor de una hora de trabajo normal. Luego, calcule el
// salario total, considerando que cada hora extra se paga 1.5 del valor de la hora
// normal. Mostrar el resultado en la consola.

function calcularSalarioTotal(salarioBase, horasExtras, valorHoraNormal) {
    const valorHoraExtra = valorHoraNormal * 1.5;
    const salarioHorasExtras = horasExtras * valorHoraExtra;
    return salarioBase + salarioHorasExtras;
}

rl.question('Ingrese su salario base: ', (salarioBaseInput) => {
    const salarioBase = parseFloat(salarioBaseInput);   
    rl.question('Ingrese el número de horas extras trabajadas: ', (horasExtrasInput) => {
        const horasExtras = parseFloat(horasExtrasInput);
        rl.question('Ingrese el valor de una hora de trabajo normal: ', (valorHoraNormalInput) => {
            const valorHoraNormal = parseFloat(valorHoraNormalInput);
            const salarioTotal = calcularSalarioTotal(salarioBase, horasExtras, valorHoraNormal);
            console.log('El salario total es:', salarioTotal);

            rl.close();
        });
    });
});
})
});