let defesa = Number(process.argv[2]);
let ataque = Number(process.argv[3]);

console.log("Defesa:", defesa);
console.log("Ataque:", ataque);

let dano;

if(defesa < ataque){
    dano = defesa - ataque;
    if(dano < 1){
        console.log("VocÊ MORREU, Dano:", dano);
    }

}

else if(defesa > ataque){

    console.log("Você ganhou!");
}