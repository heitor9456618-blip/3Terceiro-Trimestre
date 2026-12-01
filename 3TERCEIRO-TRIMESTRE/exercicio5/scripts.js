const botoesPlano = document.querySelectorAll('button[data-plano]')
const mensagemPlano = document.getElementById('mensagemPlano')

function apresentarPlano(plano) {
    let mensagem = ''

    switch (plano){
        case 'basico' :
            mensagem = 'Voce escolheu o Plano Basico. Este plano inclui acesso individual , qualidade padrão e catalogo essencial. '

            break
            case 'padrao' :
               mensagem = 
              'Voce escolheu o Plano Padrao .Este plano inclui duas telas simultaneas , qualidade HD e catalogo completo '
            
            break
            case 'premium' :
                mensagem = 
                'Voce escolheu o Plano Premium.Este plano inclui quatro telas , qualidade 4K e suporte prioritario'

            break
            default: mensagem = "Plano não identificado .Selecione uma opção válida. "
    }
    mensagemPlano.textContent = mensagem
}
        botoesPlano.forEach(function(botao){
            botao.addEventListener('click',function(){
               const planoSelecionado = botao.dataset.plano
                apresentarPlano(planoSelecionado)
            })
        })
    