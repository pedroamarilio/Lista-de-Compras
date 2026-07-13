let addButton = document.querySelector("#addbutton");
let overlay = document.querySelector("#overlay");
let cancelButton = document.querySelector("#cancelbutton");
let confirmButton = document.querySelector("#confirmbutton");
let clearButton = document.querySelector("#clearbutton");
let secao = document.querySelector(".lista_factual");
let inputnome = document.querySelector('#item_input');
let inputqtt = document.querySelector('#qtt_input');
let mensagem = document.querySelector('.lista');
let contador = document.querySelector('#contador')


function add_lista() {
    if (inputnome.value.trim() === '') return;

    let escopo = document.createElement("div");
    escopo.className = "item-lista"; // classe do container, usada no closest()

    let textonome = document.createElement("p");
    let textoqtt = document.createElement("p");
    let remover = document.createElement("button");

    remover.innerText = 'X';
    remover.className = "remove-btn"; 

    textonome.innerText = inputnome.value;
    textoqtt.innerText = inputqtt.value;

    escopo.append(textonome);
    escopo.append(textoqtt);
    escopo.append(remover); 
    secao.append(escopo);
    atualizar_lista();
}


secao.addEventListener('click', (e) => {
    if (e.target.classList.contains('remove-btn')) {
        e.target.closest('.item-lista').remove();
    }
    atualizar_lista();
});

function atualizar_lista() {
    let itens = secao.querySelectorAll('.item-lista');
    let total = itens.length;

    contador.innerText = total === 1 ? '1 item' : `${total} itens`;

    if (total === 0) {
        mensagem.innerHTML = '<img src="https://assets.streamlinehq.com/image/private/w_300,h_300,ar_1/f_auto/v1/icons/all-3/shopping-cart-9xhllmo2cb79djc9j7b5kb.png/shopping-cart-pe974q2wd8bzu5cueg3qr.png?_a=DATAiZAAZAA0" width="200"><h1>Sua lista está vazia.</h1><h4>Você ainda não adicionou nenhum item à lista. Clique em adicionar para colocar um item na lista.</h4>';
    } else {
        mensagem.innerHTML = '';
    }
}

function clear_lista() {
    secao.innerHTML = '';
    atualizar_lista();
}

function abrirMenu() {
    overlay.classList.add('ativo');
    inputnome.focus();
}

function fecharMenu() {
    overlay.classList.remove('ativo');
    inputnome.value = '';
    inputqtt.value = '';
}

addButton.addEventListener('click', abrirMenu);


cancelButton.addEventListener('click', fecharMenu);


overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
        fecharMenu();
    }
});

confirmButton.addEventListener('click', () => {
    add_lista();
    fecharMenu();
});


clearButton.addEventListener('click', clear_lista);