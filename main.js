const form = document.getElementById('form-adiciona'); // pega o formulário de cadastro
const inputPhone = document.getElementById('phone');   // pega o campo de telefone

const nome = [];     // array que guarda os nomes cadastrados
const telefone = []; // array que guarda os telefones cadastrados

let linhas = ""; // acumula o HTML de todas as linhas da tabela

// ===== MÁSCARA DE TELEFONE =====
inputPhone.addEventListener('input', function () {
    let valor = this.value.replace(/\D/g, ''); // remove tudo que não for número

    if (valor.length <= 2) {
        valor = valor.replace(/^(\d{0,2})/, '($1'); // formato: (11
    } else if (valor.length <= 7) {
        valor = valor.replace(/^(\d{2})(\d{0,5})/, '($1) $2'); // formato: (11) 9999
    } else {
        valor = valor.replace(/^(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3'); // formato: (11) 99999-9999
    }

    this.value = valor; // atualiza o campo com o número formatado
});

// ===== ENVIO DO FORMULÁRIO =====
form.addEventListener('submit', function (e) {
    e.preventDefault(); // impede a página de recarregar
    adicionaLinha();    // adiciona o contato
    atualizaLista();    // atualiza a tabela na tela
});

// ===== ADICIONA CONTATO AOS ARRAYS E MONTA A LINHA =====
function adicionaLinha() {
    const inputName = document.getElementById('name'); // pega o campo de nome

    if (telefone.includes(inputPhone.value)) {
        alert(`O contato ${inputPhone.value} já foi adicionado`); // avisa duplicata
    } else {
        telefone.push(inputPhone.value); // salva o telefone no array
        nome.push(inputName.value);      // salva o nome no array

        // monta o HTML da nova linha
        let linha = '<tr>';
        linha += `<td>${inputName.value}</td>`;
        linha += `<td>${inputPhone.value}</td>`;
        linha += '</tr>';

        linhas += linha; // adiciona a linha ao acumulador

        inputName.value = '';  // limpa o campo de nome
        inputPhone.value = ''; // limpa o campo de telefone
    }
}

// ===== ATUALIZA A TABELA NA TELA =====
function atualizaLista() {
    const corpoTabela = document.querySelector('tbody'); // pega o tbody
    corpoTabela.innerHTML = linhas; // insere todas as linhas acumuladas
}

// ===== FILTRO DE BUSCA EM TEMPO REAL =====
document.getElementById('search').addEventListener('input', function () {
    const termo = this.value.toLowerCase(); // texto digitado em minúsculas
    const linhasTabela = document.querySelectorAll('tbody tr'); // pega todas as linhas

    linhasTabela.forEach(function (tr) {
        const nomeContato = tr.cells[0].textContent.toLowerCase(); // nome da linha atual
        tr.style.display = nomeContato.includes(termo) ? '' : 'none'; // mostra ou esconde
    });
});