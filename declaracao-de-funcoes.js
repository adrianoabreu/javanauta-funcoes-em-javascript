//Função Liquidificador
//Funções tradicionais são um tipo de função que é "elevada" ou "içada" pelo Javascript através do hoisting

let fruta = "laranja"
let bolo  = "chocolate"

function liquidificador(item) {
    console.log("processando...")
//    if(item){
//        console.log(`saiu um suco de ${item}`)
//    } else {
//        console.log("Voce ligou o liquidificador sem nada")
//    }
    item ? console.log(`saiu um suco de ${item}`) : console.log("Voce ligou o liquidificador sem nada")
}

liquidificador(fruta)

//Funções Modernas (ES6)
//Arrow Functions ou Funções Flecha ( => )
//const minhaFuncao = () => {}

let liquidificador2 = (item) => {
    console.log("processando...")
    item ? console.log(`saiu um suco de ${item}`) : console.log("Voce ligou o liquidificador sem nada")
}

liquidificador2(fruta)

//Funções em Javascript são First-class objects (Objetos de primeira classe)
//Na prática, podemos usar funções como dados e atribuir a variáveis
//Function Expression

const minhaFuncao = function() {
    console.log("Eu sou um dado")
}

const minhaFuncao2 = () => {
    console.log("Eu sou um dado 2")
}

const minhaFuncaoExecutora = (funcao) => {
    funcao()
}

minhaFuncaoExecutora(minhaFuncao)
minhaFuncaoExecutora(minhaFuncao2)

//Objetos e Arrays

const objeto = {
    arremessar: () => {
        console.log('Arremessei...')
    }
}

objeto.arremessar()
console.log("----------")

const array = [
    function soma(a, b) { return a + b},
    function subtrai(a, b) { return a - b},
    function multiplica(a, b) { return a * b}
//    (a, b) => a + b,
//    (a, b) => a - b,
//    (a, b) => a * b
]

console.log(array[0](1,1))
console.log(array[2](1,1))

const soma = (a, b) => {return a + b }
const subtrai = (a, b) => {return a - b }
const multiplica = (a, b) => { return a * b }

const array2 = [soma,subtrai,multiplica]
console.log(array[0](1,1))
console.log(array[2](1,1))