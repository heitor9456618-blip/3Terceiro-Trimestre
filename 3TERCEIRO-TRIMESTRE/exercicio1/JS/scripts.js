const botaoAtualizar = document.getElementById('btAtualizar')
const apresentacao = document.getElementById('apresentacao')

botaoAtualizar.addEventListener('click', function () {
    const nome = 'Jao da Silva'
    const idade = 17
    const curso = 'Tecnico em Informatica'
    const cidade =  'Santana do Campestre'

    const texoApresentacao = `Ola Meu nome é ${nome}, tenho ${idade} anos, estudo no curso ${curso} e moro em ${cidade}.`

    apresentacao.textContent = texoApresentacao 
})