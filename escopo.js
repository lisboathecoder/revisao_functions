// Exercício 1: o Cupom de Desconto

if(true){
    let desconto = 10;
}
// console.log(desconto); => código não vai funcionar, pois a váriavel desconto está sendo definida em um blcoo se sendo chamada em outra

// Exercício 2: Escopo de Função vs. Global

let unidade = "São Paulo";
const altenarUnidade = () => {
    let unidade = "SBC"
    return console.log(`Dentro da função: ${unidade}`)
};

(altenarUnidade);
console.log(`Fora da função: ${unidade}`); // O valor global não mudou, pois o console.log chamado está fora da função, fora do bloco e eu não chamei o console.log da função.

// Exercício 3: O Erro do Sensor de TEmperatura
/* 
function verificarClima(temp) {
    if (temp > 30) {
        let mensagem = "Alerta: Temperatura Alta!";
    } else {
        let mensagem = "Temperatura Normal.";
    }
    console.log(mensagem); // Erro aqui!
}
verificarClima(32);
*/

function verificarClima(temp) {
    if (temp > 30) {
         mensagem = "Alerta: Temperatura Alta!";
    } else {
         mensagem = "Temperatura Normal.";
    }
    console.log(mensagem); 
}
verificarClima(30);

// Exercício 4: Vazamento e memória
for (let i = 0; i < 5; i++) {
    
}
// console.log("O valor final de i é: " + i); => so vai funcionar com var, pois let não funciona em todos os blocos.

// Exercício 5: O Desafio do Hoisting
// Devido ao hoisting, declarações var são movidas para o topo mas não são inicializadas
// Isso vai imprimir: undefined
console.log(setor);
var setor = "Manutenção";

// let não sofre hoisting da mesma forma - acessar antes da declaração causa ReferenceError
// Isso vai lançar: ReferenceError: Cannot access 'maquina' before initialization
console.log(maquina);
let maquina = "Torno CNC"