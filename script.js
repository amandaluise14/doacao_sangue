let form = document.getElementById('formulario');

let dados = [];

form.addEventListener('submit', function(e){

    e.preventDefault();

    let valido = true;

    let nome = document.getElementById('nome').value;
    let email = document.getElementById('email').value;
    let idade = document.getElementById('idade').value;
    let peso = document.getElementById('peso').value;
    let tipoSanguineo = document.getElementById('tipoSanguineo').value;
    let telefone = document.getElementById('telefone').value;
    let cidade = document.getElementById('cidade').value;
    let estado = document.getElementById('estado').value;

    document.getElementById('erroNome').textContent ='';
    document.getElementById('erroEmail').textContent ='';
    document.getElementById('erroIdade').textContent ='';
    document.getElementById('erroPeso').textContent ='';
    document.getElementById('erroTelefone').textContent ='';
    document.getElementById('erroCidade').textContent ='';
    document.getElementById('erroEstado').textContent ='';

    if(!nome.includes(" ")){
        document.getElementById('erroNome').textContent ='Deve conter pelo menos nome e sobrenome.';
        valido = false;
    }

    if(nome.trim() === ''){
        alert('Adicione o nome para enviar');
        valido = false;
    }

    if (!email.includes('@')){

        document.getElementById('erroEmail').textContent = 'Email inválido';
        valido = false;
    }
    if(email.trim() === ''){
        alert('Adicione o email para enviar');
        valido = false;
    }

    if (idade < 16) {
        document.getElementById('erroIdade').textContent ='Você precisa ter 16 anos ou mais para enviar o formulário!';
        valido = false;
    }
    if(idade.trim() === ''){
        alert('Adicione o idade para enviar');
        valido = false;
    }

    if (peso < 50){
        document.getElementById('erroPeso').textContent='Peso mínimo: 50kg';
        valido = false;
    }

    if(peso.trim() === ''){
        alert('Adicione o peso para enviar');
        valido = false;
    }

    if (tipoSanguineo.trim() === '') {
        alert('Selecione o tipo sanguíneo');
        valido = false;
    }

     if (telefone.length < 10){

         document.getElementById('erroTelefone').textContent = "Telefone inválido";
         valido = false;
    }

    if(telefone.trim() === ''){
        alert('Adicione o telefone para enviar');
        valido = false;
    }

    if(estado.trim() === ''){
        alert('Adicione o estado para enviar');
        valido = false;
    }

    if(cidade.trim() === ''){
        alert('Adicione a cidade para enviar');
        valido = false;
    }

    if(valido){

        let usuario = {
            nome: nome,
            email: email,
            idade: idade,
            peso: peso,
            tipoSanguineo: tipoSanguineo,
            telefone: telefone,
            cidade: cidade,
            estado: estado
        };

        dados.push(usuario);
        console.log(dados); 
        alert('Formulário enviado com sucesso!');
        form.reset();
    }

})