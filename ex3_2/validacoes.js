function validarNome(nome){

    if (nome.length <3) {

     console.log("String válida!");
    } else if(nome.length >= 3) {

        console.log("Parabens", nome);

    } 

}

function validaridade(idade){

    if (idade < 0) {

     console.log("idade válida!");

    } else if(idade > 0) {

        console.log("Parabens", idade);

    }

}

module.exports = {

    validarNome,
    validaridade
};