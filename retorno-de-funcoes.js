//Construção basica de uma função com retorno
function funcao(){
    return "oi"
}
let resultado = funcao()
console.log(resultado)

console.log("----------")

//Construção basica de uma função com parametro e retorno
function verificaSeNumeroNegativoOuPositivo(numero){
    if(numero >= 0) {
        return "Positivo"
    }
    return "Negativo"
}
console.log(verificaSeNumeroNegativoOuPositivo(-10))
console.log("----------")

//Retorno precoce - Utilizar if para determianr se vai ocorrer ou não a divisão
function dividir(a,b) {
    
    if (b === 0) {
        return "Erro: você não pode fazer uma divisão por zero"
    }

    return a / b
}

console.log(dividir(10,0))