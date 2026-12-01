showMessage('Olá mundo!')
function showMessage(message){
  console.log(message)


  endline()//Posso criar funções, mas não posso acessar variáveis de uma função dentro de outra função, por exemplo:
  function endline(){
    console.log('-----------')
  }
}


showMessage('TESTE')//se eu tentar executar a função endline() fora da função showMessage(), vai dar erro, pois ela so existe dentro do espaço da função showMessage() e não pode ser acessada fora dela.
endline()//Uncaught ReferenceError: endline is not defined.
