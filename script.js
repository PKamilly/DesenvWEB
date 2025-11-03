let operacao = document.getElementById("operadores");
let A = document.getElementById("inputValorA");
let B = document.getElementById("inputValorB");
let result = document.getElementById("resultado");
let total = 0;

function somar(valorA, valorB){ return valorA + valorB; }
function subtrair(valorA, valorB){ return valorA - valorB; }
function dividir(valorA, valorB){ return valorA / valorB; }
function multiplicar(valorA, valorB){ return valorA * valorB; }

document.getElementById("calcular").addEventListener("click", function(){
    let valorA = Number(A.value);
    let valorB = Number(B.value);

    if (operacao.value == "+") {
        total = somar(valorA, valorB);
    } else if (operacao.value == "-") {
        total = subtrair(valorA, valorB);
    } else if (operacao.value == "/") {
        total = dividir(valorA, valorB);
    } else if (operacao.value == "x") {
        total = multiplicar(valorA, valorB);
    } else {
        total = "OPERADOR ERRADO";
    }

    result.textContent = "Resultado: "+total;
});
