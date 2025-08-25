function fazAlgo(callback){
    console.log("...começando a fazer algo")
    callback(); //assim que chamamos uma função. Então aqui é chamada a função callback.
}

function funcaoASerExecutada() {
    console.log("Callback executado")
}

fazAlgo(funcaoASerExecutada)

console.log("----------")

//Nós precisamos executar uma função que carrega o vídeo. Precisamos carregar o vídeo e só então executar o vídeo.
function carregarVideo(callback){
    console.log("Carregando Vídeo...")
    setTimeout(() => {
        console.log("Vídeo terminou de ser carregado")
        callback()
    },5000);

}

const reproduzirVideo = () => {
    console.log("Vídeo reproduzindo...")
}

carregarVideo(reproduzirVideo)