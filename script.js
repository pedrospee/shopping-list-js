
// SELEÇÃO DE ELEMENTOS DO DOM
// Captura os elementos principais da página usando querySelector
const itemInput = document.querySelector('#item-input');
const addButton = document.querySelector('#add-button');
const shoppingList = document.querySelector('#shopping-list');
const errorMessage = document.querySelector('#error-message');
const toast = document.querySelector('#toast');

// ITENS PRÉ-CADASTRADOS
// Array com os itens que já aparecem ao carregar a página
const initialItems = [
  'Pão de forma',
  'Café preto',
  'Suco de laranja',
  'Bolacha'
];

// FUNÇÃO: Criar um elemento de item na lista
// Essa função recebe o nome do item e retorna
// um elemento <li> completo, pronto para ser
// adicionado à lista.
function createItemElement(itemName) {
  // Cria o elemento <li>
  const li = document.createElement('li');
  li.classList.add('shopping-item');
  // Checkbox
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  // Quando o checkbox é clicado, alterna a classe "checked"
  // no item, o que ativa o estilo de "concluído"
  checkbox.addEventListener('change', function () {
    if (checkbox.checked) {
      li.classList.add('checked');
    } else {
      li.classList.remove('checked');
    }
  });
  // Nome do item
  const nameSpan = document.createElement('span');
  nameSpan.classList.add('item-name');
  nameSpan.textContent = itemName;
  // --- Botão de remover (ícone de lixeira) ---
  const removeBtn = document.createElement('button');
  removeBtn.classList.add('remove-button');
  removeBtn.setAttribute('aria-label', 'Remover ' + itemName);
  // Ícone de lixeira usando SVG inline
  removeBtn.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" stroke-width="2"
      stroke-linecap="round" stroke-linejoin="round">
      <polyline points="3 6 5 6 21 6"></polyline>
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
      <path d="M10 11v6"></path>
      <path d="M14 11v6"></path>
    </svg>
  `;
  // Quando o botão de remover é clicado, remove o item
  // da lista e exibe o toast de confirmação
  removeBtn.addEventListener('click', function () {
    li.remove();
    showToast();
  });
  // Monta o item completo 
  li.appendChild(checkbox);
  li.appendChild(nameSpan);
  li.appendChild(removeBtn);
  return li;
}

// FUNÇÃO: Adicionar um novo item à lista

function addItem() {
  // Lê o valor digitado no input e remove espaços extras
  const itemName = itemInput.value.trim();
  // Se o campo estiver vazio, mostra mensagem de erro
  if (itemName === '') {
    errorMessage.textContent = 'Digite o nome do item antes de adicionar.';
    errorMessage.classList.add('visible');
    return; 
  }
  // Esconde a mensagem de erro (caso esteja visível)
  errorMessage.classList.remove('visible');
  // Cria o elemento do novo item
  const newItem = createItemElement(itemName);
  // Adiciona o item na lista
  shoppingList.appendChild(newItem);
  // Limpa o campo de input
  itemInput.value = '';
  // Coloca o foco de volta no input para facilitar
  itemInput.focus();
}

// FUNÇÃO: Exibir o toast de remoção
/* Variável para controlar o temporizador do toast, 
 evitando que múltiplas remoções causem conflito. */
let toastTimer = null;
function showToast() {
  // Remove qualquer temporizador anterior
  if (toastTimer) {
    clearTimeout(toastTimer);
  }
  // Mostra o toast adicionando a classe "visible"
  toast.classList.add('visible');
  // Após 3 segundos, esconde o toast automaticamente
  toastTimer = setTimeout(function () {
    toast.classList.remove('visible');
    toastTimer = null;
  }, 3000);
}

// EVENTOS
// Evento de clique no botão "Adicionar item"
addButton.addEventListener('click', addItem);
// Evento de tecla: ao pressionar Enter no input, adiciona o item
itemInput.addEventListener('keydown', function (event) {
  if (event.key === 'Enter') {
    addItem();
  }
});
// Ao digitar no input, esconde o erro (se visível)
itemInput.addEventListener('input', function () {
  errorMessage.classList.remove('visible');
});

// INICIALIZAÇÃO
// Percorre o array de itens iniciais e cria cada um na lista
initialItems.forEach(function (itemName) {
  const itemElement = createItemElement(itemName);
  shoppingList.appendChild(itemElement);
})