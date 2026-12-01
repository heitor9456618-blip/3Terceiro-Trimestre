const botaoVerificar = document.getElementById('btnVerificar')
const mensagem = document.getElementById('mensagem')

botaoVerificar.addEventListener('click', function () {


 const campoIdade = document.getElementById('idade'). value;
 mensagem.className = 'message'

 //Validação com base em valor falsy: string vazia é avaliada como false.
 if (!campoIdade) {
     mensagem.textContent = 'Por favor , informe uma idade antes de realizar a verificação .'
     mensagem.classList.add('warning')
     return
 }

 const idade = Number(campoIdade)

 if(idade >= 18) {
    mensagem.textContent = 'Acesso permitido. Voce é maior de idade .'
    mensagem.classList.add('allowed')
 } else {
    mensagem.textContent = 'Acesso negado.Voce é menor de idade.'
    mensagem.classList.add('denied')
 }
})