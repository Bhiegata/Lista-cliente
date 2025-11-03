// Seleção de elementos do DOM
const clientes = document.getElementById("listaClientes");
const inputCliente = document.getElementById("cliente");
const email = document.getElementById("email");
const btnAdd = document.getElementById("add");

// URL base da API (use a sua chave/endpoint válido do crudcrud)
const API_URL = "https://crudcrud.com/api/ce9715cba6ae467e915c23945958cefd/clientes";

// Carrega clientes já existentes
fetch(API_URL)
    .then(resposta => resposta.json())
    .then((listaDeClientes) => {
        listaDeClientes.forEach(cliente => {
            const item = document.createElement("li");
            item.classList.add("li-js")
            item.innerHTML = `${cliente.descricao} - ${cliente.email} <button class="remove" onClick="remove('${cliente._id}')">X</button>`;
            clientes.appendChild(item);
        });
    })
    .catch(err => console.error('Erro ao carregar clientes:', err));

// Função mínima para adicionar tarefa (POST + inserir no DOM)
async function adicionarCliente() {
    const descricao = inputCliente.value.trim();
    const emailValue = email.value.trim();
    
    // Remover classe de erro se existir
    email.classList.remove('error');
    
    if (!descricao) {
        alert('Digite o nome do cliente antes de adicionar.');
        inputCliente.focus();
        return;
    }
    
    if (!emailValue) {
        alert('Digite o email do cliente antes de adicionar.');
        email.classList.add('error');
        email.focus();
        return;
    }
    
    // Validação do formato do email usando regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailValue)) {
        alert('Por favor, digite um email válido (exemplo: nome@dominio.com)');
        email.classList.add('error');
        email.focus();
        return;
    }

    try {
        const resposta = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                descricao: descricao,
                email: emailValue 
            })
        });

        if (!resposta.ok) {
            throw new Error('Resposta não OK: ' + resposta.status);
        }

        const novoCliente = await resposta.json();

        // Inserir no DOM imediatamente
        const item = document.createElement('li');
        item.classList.add("li-js");
        item.innerHTML = `${novoCliente.descricao} - ${novoCliente.email} <button class="remove" onClick="remove('${novoCliente._id}')">X</button>`;
        clientes.appendChild(item);

        // Limpar os inputs
        inputCliente.value = '';
        email.value = '';
        inputCliente.focus();

    } catch (erro) {
        console.error('Erro ao adicionar tarefa:', erro);
        alert('Não foi possível adicionar a tarefa. Veja o console para detalhes.');
    }
}

// Listener no botão "Adicionar" (implementação mínima para esta etapa)
btnAdd.addEventListener('click', adicionarCliente);

async function remove(id) {
    try {
        const resposta = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (!resposta.ok) {
            throw new Error('Erro ao remover cliente: ' + resposta.status);
        }

        // Localiza o botão pelo seletor e remove o <li> pai
        const botao = document.querySelector(`button[onClick="remove('${id}')"]`);
        if (botao) {
            const item = botao.parentElement;
            item.remove();
        }
    } catch (erro) {
        console.error('Erro ao remover cliente:', erro);
        alert('Não foi possível remover o cliente. Veja o console para detalhes.');
    }
}
