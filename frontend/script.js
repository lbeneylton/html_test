// Inicialização da variavel de contagem
let contagem = 0;

// Constantes para acessar os elementos do DOM
const contador = document.getElementById('contagem');
const b_aumentar = document.getElementById('button_increment');
const b_diminuir = document.getElementById('button_decrement');


// Função para aumentar contagem
aumentar = () => {
    contagem++;
    contador.textContent = contagem;
};

// Função para diminuir contagem
diminuir = () => {
    contagem--;
    contador.textContent = contagem;
};

// Adicionando os eventos de click aos botões e as funções de aumentar e diminuir a contagem
b_aumentar.addEventListener('click', aumentar)
b_diminuir.addEventListener('click', diminuir)
