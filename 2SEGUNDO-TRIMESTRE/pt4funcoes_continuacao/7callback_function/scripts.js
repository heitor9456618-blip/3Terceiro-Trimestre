function executarOperacao(a, b, callback) {
    const resultado = a + b;
    callback(resultado);
}

function mostrarResultado(resultado) {
    console.log("O resultado é: " + resultado);
}

executarOperacao(10, 5, mostrarResultado);