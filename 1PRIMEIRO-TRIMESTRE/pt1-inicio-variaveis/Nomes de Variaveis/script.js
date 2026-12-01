//Devemos lembrar que o JavaScript é case-sensitive, ou seja,ele diferencia letras maiusculas. Portanto, "nome" e "Nome" seriam considerados variáveis diferentes.
let username = 'João'
let userNome = 'Maria'




console.log(username) // Saíd: João
console.log(userName) // Saída: Maria




//Podemos iniciar o nome de uma variável com letras especiais com $ ou _, mas não podemos iniciar com números ou outros caracteres especipais com $ ou _, mas não podemos incial com números ou outos caracteres especiais.
let preço = 50.0
let usuário = 'Carlos'

console.log(preço) // Saída: 29.99
console.log(usuário)// Saída: carlos








//NÃO PODEMOS
let 1username = 'João' // Isso causará um erro de sintaxe, pois não podemos inciar o nome de uma variável com um número.
let @usserName = 'Maria' // Isso também causará um erro de sintaxe , pois não podemos usar o caractere "@" no início do nome de uma variável.
let nome-completo = 'Ana Silva' //Isso causará um erro de sintaxe, pois não podemos usar o caractere "_" no nome de uma variável.
let nome completo = 'Ana Silva' // Isso causará um erro de sintaxe, pois não podemos usar espaços no nome de uma variável.




//RECOMENDAÇÕES
// 1.Utilizar nomes em inglês, pois é a língua mais comum na programação e facilita a compreensão do código por outos desenvolvedores.
//2. Evitar usar acentos e caracteres especiais, mesmo que sejam permitidos, para garantir a compatibilidade e legibilidade do código.
//3.Evitar usar apenas uma letra para nomear uma variável, pois isso pode dificultar a compreensão do código. É recomendado usar nomes mais descritivos e significativos.
let n = 10 // Isso  pode ser confuso, pois não sabemos o que "n" representa.
let nomeDoUsuario = 'João' //Isso é mais cloro, pois indica que a variável armazena o nome do usuário.
//4. Usar camelCase para nomear variáveis, onde a primeira palavra é escrita em maiúscula e as palavras subsequentes começam com letra maiúscala. Isso é uma convenção comum em JavaScript  e ajuda a melhorar a legibilidade do código.
let nomeDoProduto = 'Notebook' // Isso segue a convenção comelCase e é fácil de ler.




//5. Snake_case é outa  convenção de nomenclatura onde as palavras são separadas por underscores (_). Embora seja mais comum em outras linguagens, como Python, também pode ser usado em JavaScript, mas é menos recomendado.
let nome_do_produto = 'Notebook' //  Isso é válido, mas não segue a converção camelCase, que é mais comum em JavaScript.





