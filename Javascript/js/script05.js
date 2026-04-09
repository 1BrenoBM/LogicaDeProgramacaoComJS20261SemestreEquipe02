//exercicio 10

var valorHora =parseFloat(prompt("Digite o valor ganho por hora: "))
var horasTrabalhadas =parseFloat(prompt("Digite a quantidade de horas trabalhadas em um mês: : "))
var salario = valorHora * horasTrabalhadas
alert("O valor do salario mensal do funcionario é: R$ " + salario.toFixed(2))

