//IIFE - Função imediatamente invocada - Immediatly invoked function expression

//Função normal, que não pode ser invocada imediatamente
/*function funcao() {
    console.log("Não consigo ser invocada imediatamente")
}
funcao()

console.log("----------")
*/

//Função imediatamente invocada
;(function(){
    console.log("Essa função foi executada")
})();

let nome = "Paulo"
;(function(){
    let nome = "João"
    console.log(`Dentro da IIFE: ${nome}`)
})();

console.log(nome)
