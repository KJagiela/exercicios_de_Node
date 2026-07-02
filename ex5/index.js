let nomeItem = process.argv[2];
let preco = Number(process.argv[3]);
let ouro = Number(process.argv[4]);

if (ouro >= preco){
    console.log("Parabens você comprou ", nomeItem);
}
else if(ouro < preco){
    console.log("Trabalhe mais, faltou ouro");
}