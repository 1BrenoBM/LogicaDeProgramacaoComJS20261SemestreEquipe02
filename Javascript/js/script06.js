//Exercicio 24 da Lista dsa Faccat Estrutura de Decisão
//Exercicio 24
 
var macas = parseInt(prompt("Digite a quantidade de maças compradas :"))
 
if (macas<12) {
    var valorTotal = macas * 1.3
    alert("O valor total a ser pago é de : R$" + valorTotal)
} else {
    alert("O valor total a ser pago é de : R$" + macas)
}
