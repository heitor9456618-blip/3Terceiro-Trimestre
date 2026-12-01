//Exemplos usado string
let nome = 'João'
console.log(nome)//João
console.log(nome.length)//3
console.log(typeof nome)//string


console.log(nome.toUpperCase())//João - deixa tudo minusculo
console.log(nome.toUpperCase())//João - deixa tudo minusculo


console.log('Uma string com aspas simples')//Uma string com aspas simples, O auto corretor corrige para aspas simples, mas o correto seria usar aspas duplas para não ter a barra invertida.
console.log('Uma string com aspas dupla')// Uma string com aspas duplas
//Se eu quiser usar aspas simples dentro de uma string, eu posso usar aspas duplas para delimitar a string.
console.log("Uma string com aspas simples 'dentro'dela")// Uma string com aspas simples 'dentro' dela
//Como escrever utilizando tabulação,quebra de linha e outos caracteres especiais? e intepolação de variáveis?
console.log('Usar crase para criar string com quebra de linha E usar interpolação de variáveis como ${nome}')//usar crase


//como imprimir um string com outra
console.log('O nome é' + nome)//O nome é João - concatenando string
console.log('O nome é', nome)// O nome é João - usado virgula para concatenar string,mas isso não é recomenndado porque pode causar problemas de formatação em alguns casos.
console.log('O nome é ${nome}')// O nome é João - usando templete literals para interpolação de variáveis.