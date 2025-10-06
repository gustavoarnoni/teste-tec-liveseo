const botao = document.getElementById('button');
botao.addEventListener('click', adicionarTarefa);

function adicionarTarefa() {
    const input = document.getElementById('input'); // seleciona o input
    const textoTarefa = input.value; // pega o texto digitado

    if (textoTarefa === '') { // verifica se o input está vazio
        alert('Digite uma tarefa!');
        return; // para a execução da função aqui
    }

    const lista = document.getElementById('lista-tarefas'); // seleciona a lista <ul>

    const li = document.createElement('li'); // cria um novo elemento <li>

    // adiciona o HTML dentro do <li> (checkbox + texto + botão)
    li.innerHTML = `
        <input type="checkbox" onchange="marcarConcluida(this)">
        <span>${textoTarefa}</span>
        <button class="btn-remover" onclick="removerTarefa(this)">Remover</button>
    `;

    lista.appendChild(li); // adiciona o <li> dentro da <ul>

    input.value = ''; // limpa o input
}

function marcarConcluida(checkbox) {
    const li = checkbox.parentElement; // pega o <li> pai do checkbox
    
    // adiciona ou remove a classe 'concluida' (que risca o texto)
    if (checkbox.checked) {
        li.classList.add('concluida');
    } else {
        li.classList.remove('concluida');
    }
}

function removerTarefa(botao) {
    const li = botao.parentElement; // pega o <li> pai do botão
    li.remove(); // remove o <li> da página
}