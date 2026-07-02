const nivel = Number(process.argv[2]);

if(nivel > 1 && nivel < 10){

    console.log("Apenas um aprendiz.");

}

else if(nivel > 11 && nivel < 30){

    console.log("Quase chega aos pés de um Mago");

}

else if(nivel > 31){

    console.log("Atingiu o Mago Supremo")

} else{
    console.log("erro");
}