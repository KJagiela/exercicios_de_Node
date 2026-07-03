function validarNumero(numero1, numero2){

    if(typeof numero1 === 'number'){

        console.log("Valido!");
        
        return true;

    } else {

        console.log("Vish, invalido");
        return false
    }



    if(typeof numero2 === 'number' ){

        console.log("Valido!");

        return true;

    } else {

        console.log("Vish, invalido");

        return false;
        
    
}

}
module.exports = {

    validarNumero

};

