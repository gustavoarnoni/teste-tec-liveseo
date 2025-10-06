const formulario = document.querySelector('.formulario'); // seleciona o formulario

formulario.addEventListener('submit', function(evento) {
    const senha = document.querySelector('#password').value; // seleciona a senha
    const confirmacaoSenha = document.querySelector('#confirm-password').value; // seleciona a confirmação de senha

    if (senha !== confirmacaoSenha) {
        alert('As senhas não são iguais'); // alerta se as senhas não são iguais
        evento.preventDefault(); // garante que o envio do formulario não seja feito se as senhas forem diferentes
    }
});