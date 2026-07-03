const valida = require("./validacoes");


function somar(numero1, numero2) {

    valida.validarNumero(numero1);
    valida.validarNumero(numero2);

    return numero1 + numero2;
}

function subtrair(numero1, numero2) {
    valida.validarNumero(numero1);
    valida.validarNumero(numero2);

    return numero1 - numero2;
}

function multiplicar(numero1, numero2) {
    valida.validarNumero(numero1);
    valida.validarNumero(numero2);

    return numero1 * numero2;
}

function dividir(numero1, numero2) {
    valida.validarNumero(numero1);
    valida.validarNumero(numero2);

    return numero1 / numero2;
}

module.exports = {

    somar,
    subtrair,
    multiplicar,
    dividir

};