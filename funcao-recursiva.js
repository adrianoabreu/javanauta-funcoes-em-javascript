//Funções Recursivas - Funciona como loop, similar ao for

function recursiva(number) {
    console.log(number)
    if (number >= 50) return
    number++;
    recursiva(number)
}

recursiva(0);