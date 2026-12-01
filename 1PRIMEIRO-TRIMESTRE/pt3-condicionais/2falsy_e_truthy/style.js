//Exemplos
console.log('### EXEMPLOS DE FALSY###')
console.log(false ? 'verdadeiro' : 'falso')//false
console.log(0 ? 'verdadeiro' : 'falso')//false
console.log(-0 ? 'verdadeiro' : 'falso')//false
console.log('' ? 'verdadeiro' : 'falso')//false
console.log(null ? 'verdadeiro' : 'falso')//false
console.log(undefined ? 'verdadeiro' : 'falso')//false
console.log(NaN ? 'verdadeiro' : 'falso')//false

console.log('### EXEMPLOS DE TRUTHY###')
console.log(true ? 'verdadeiro' : 'falso')//true
console.log(1 ? 'verdadeiro' : 'falso')//true
console.log(-1 ? 'verdadeiro' : 'falso')//true
console.log('' ? 'verdadeiro' : 'falso')//true
console.log('0' ? 'verdadeiro' : 'falso')//true
console.log('false'? 'verdadeiro' : 'falso')//true
console.log([] ? 'verdadeiro' : 'falso')//true
console.log({} ? 'verdadeiro' : 'falso')//true
console.log(Infinity ? 'verdadeiro' : 'falso')//true
console.log(-Infinity ? 'verdadeiro' : 'falso')//true
console. log(-Infinity?' verdadeiro': 'falso')//true
console.log (Infinity?' verdadeiro': 'falso')//true
