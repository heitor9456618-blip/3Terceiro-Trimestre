//Visualizar o conteudo do document
//console.log(document)
//como obter o title da página
//console.log(document.title)

//como acessar um elemento pelo ID(SELETOR ID)
//const guest = document.getElementById('guest-2')
//console.log(guest)

//Como visualizar as propriedades de um objeto
//console.dir(guest)

//Como acessar um elemento com classe (SELETOR CLASS)
//const guestByClass = document.getElementsByClassName('guest')
//console.log(guestByClass)

//como acessar o primeiro elemento da coleção 
//console.log(guestByClass[0])
//outro jeito
//console.log(guestByClass.item(0))

//Selecionar uma lista de elementos pela tag (SELETOR TAG)
//const guestByTag = document.getElementsByTagName('li')
//console.log(guestByClass.guestByTag)

//**************************************    */

//QUERY SELECTOR
//Acessar o elemento pelo selecto ID
//const guest = document.querySelector('#guest-1')//Colocando # indica que eu quero selecionar um elemento po id 
//console.log(guest)

//Acessar o elemento pelo selector CLASS
//const gests = document.querySelector('.guest')//Colocando . indica que eu quero selecionar um elemento por class
//console.log(guests)

//Como  retornar TODOS os elementos encontrados pelo query
//const guestsAll = document.querySelectorAll('.guest')
//console.log(guestsAll)

/****************************************    */
//MANIPULANDO O CONTEÚDO
//const guest = document.querySelector('#guest-1 span')
//console.log(guest)
//Como exibir o conteúdo do elemento com o texto
//console.log(guest.textContent)//Retorna o conteudo como texto

//guest.textContent = 'ANTONIO' // Alterando o conteúdo do elemento (cuidado que isso elimina a tag span que tem dentro do li)

//para que isso não aconteça ,é só adicionar um espaço span lá #guest-1, assim o conteúdo do span não é eliminado ficando assim ->"#guest-1 span"

//outras formas de acessar o conteudo do elemento 
//console.log(guest.innerText)

//console.log(guest.innerHTML)//Outra forma usando innerHTML

/*********************************************** */
//Manipulando estilos

//Como fazer a borda vermelha aparecer no input através do javascript
//const input = document.querySelector('#nome')
//input.classList.add('input-error')//Adiciona a classe input-error no elemento input, fazendo com que a borda vermelha apareça

//Como remover a borda vermelha do input (ou remover um classe nesse caso)
//input.classList.remove('input-error')//Remove a classe input-error do elemento input,fazendo com que a borda vermelha desapareça

//Propriedade que adiciona a classe se ela não existir e remove se ela existir. TOGGLE
//input.classList.toggle('input-error')

//Posso também utilizar um elemento direto alterando as propriedades  de estilo css do elemento
//const button = document.querySelector('button')
//button.style.backgroundColor = 'red' //Aterando a cor do background do botão para vermelho

/********************************************************************* */
//CRIANDO ELEMENTOS
//const guest = document.querySelector('ul')
//console.log(guests)//Isso só foi usado  para mostrar a ul ,mas o objetivo é criar um elemento li dentro da ul

//Criando um elemento li 
//const newGuest = document.createElement('li')
//newGuest.classList.add('guest')//Adicionando a classe guest no elemento li criado

//const guestName=document.createElement('span')//Criando um elemento span para colocar o nome do convidado dentro do li

//guestName.textContent = 'ANTONIETA' //Adicionando o nome do convidado no span

//const guestSurname = document.createElement('span')//Criando um elemento span para colocar o sobrenome do convidado no li

//guestSurname.textContent = 'SILVA' //Adicionando o sobrenome dentro do li

//newGuest.appendChild(guestName)//Adicionando o span do nome dentro do li
//newGuest.prepend(guestSurname)
//console.log(newGuest)//Isso mostra o li com o span dentro, mas ainda não tem o sobrenome

//guests.appendChild(newGuest)//Adicionando na tela o novo elemento .


/************************************************************************** */
//Vamos selecionar o input do projeto
const input = document.querySelector('input')

//input.setAttribute('disabled',true)//Adicionando o atributo disabled no input bloqueando e não permitindo nenhuma forma de entrada

//input.setAttribute('type','file')

//Removendo o atributo disabled do input 
//input.removeAttribute('id')//Removendo o atributo disabled do input ,assim é possivel digita nele novamente


/******************************************************************************************* */
//MANIPULANDO EVENTOS 
//São ações que acontecem no navegador , como por exemplo clicar em um botão , passar o mouse em cima de um elemento , digitar algo no input , etc.
window.addEventListener('load',() => {
    //quando a página for carregada o evento será disparado 
    console.log('PÁGINA CARREGADA')
})

addEventListener("click", event => {
    event.preventDefault()//Isso vai impedir que o evento de click seja disparado ,ou seja , não acontecer nada quando eu clicar em qualquer lugar da página.

    console.log(event)//Isso faz aparecer informações no console quando eu clicar em qualquer lugar da página , mostrando o evento de click
    console.log(event.target) //Isso vai mostrar no console. o elemento que eu clicar com suas respectivas propriedades 
})


/*************************************************************************** */
//Eventos de um elemento especifico 
//Nessa parte , vamos aprender a identificar eventos em elementos especificos . Vamos aprender a observa eventos de scroll em uma lista , exibindo informações como distancia do topo da lista .Tambem veremos como manipular o scroll , levando o usuario de volta ao topo da lista .Além disso, veremos como adicionar eventos de cique em botões esoecificos . A importancia de desabilitar o comportamento padrão do evento de clique támbem será destacada.

//foram adicionados mais elementos na lista para que o scroll funcione.
//Selecionando um elemento especifico , no caso , a lista de convidados

const ul = document.querySelector('ul')

ul.addEventListener('scroll', () => {
    console.log(ul.scrollTop)//isso vai aparecer no console quando  eu der scroll na lista , mostrando o evento scroll
    if (ul.scrollTop>151){
        console.log('FIM DA LISTA')

        ul.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    }
})

//Testando com um botão 
const button = document.querySelector('button')
button.addEventListener('click', event => {
    event.preventDefault()//isso vai impedir que o evento de click seja disparado , ou seja , não vai acontecer nada quando eu clicar no botão
    console.log('BOTÃO CLICADO')
})