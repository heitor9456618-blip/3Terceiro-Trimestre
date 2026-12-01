//Exemplos 
// Qual seria o resultado da seguinte expressão : 2+3*4=?

console.log(2 + 3 * 4)//14
// O resultado é 14 , pois a multiplicação tem precedencia sobre a adição . Se quisermos que a adição seja realizada primeiro , podemos usar o parénteses ()
console.log((2 + 3) * 4)//20

//Grouping operador (ordem de precedencia )
//Operador de argumento é representado por parénteses e tem precedencia mais alta do que todos os outros opersdores como  no exemplo anterior;

//Outros exemplos 
//Suponhamos que eu queria calcular a média de 3 notas de um aluno : nota1 + nota2 + nota3 /3
let average = 7 + 8 + 9 /3
console.log(average)// o resultado é 18 (errado)

//Para corrigir isso , precisamos usar o operador de agrupamentos para garantir que a soma das notas seja feita antes da divisão
average = (7 + 8 + 9) / 3 
console.log(average)
