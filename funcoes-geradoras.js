const usuarios = Array.from({length: 22}, (_,i) => `Usuario ${i + 1}`)

//Função Geradora

function* paginarUsuarios(lista) {
    for (let i = 0; i < lista.length; i += 5) {
        yield lista.slice(i, i + 5)
        //yield - para a função e continua de onde parou, diferente do return que termina processamento
    }
}

const gerador = paginarUsuarios(usuarios)
console.log(gerador.next().value)
console.log(gerador.next().value)
console.log(gerador.next().value)
console.log(gerador.next().value)
console.log(gerador.next().value)

console.log("----------")

function* geradorExemplo() {
    console.log("Comecei a gerar")
    yield 1;
    console.log("Continuei após o yield")

    yield 2;
    console.log("Finalizei")
}

const gerar = geradorExemplo()
console.log(gerar.next().value)
console.log(gerar.next().value)
console.log(gerar.next().value)