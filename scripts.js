

const form = document.querySelector("form");
const addItem = document.getElementById("additem");
const inputWrapper = document.querySelector(".input-wrapper");

// função para criar um novo item
function createItem(nome) {
  // div.inner
  const inner = document.createElement("div");
  inner.classList.add("inner");
  inner.style.display = "flex";

  // radio-image (div vazia que você estilizou no CSS)
  const radioImage = document.createElement("div");
  radioImage.classList.add("radio-image");

  // checkbox
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.name = "items";
  checkbox.value = nome.toLowerCase();
  checkbox.id = nome.toLowerCase();

  // texto do item
  const p = document.createElement("p");
  p.textContent = nome;

  // ícone de lixeira
  const img = document.createElement("img");
  img.src = "assets/icons/bin.svg";
  img.alt = "ícone de lixeira";

  // ao clicar no ícone, remove o item
  img.addEventListener("click", () => {
    inner.remove();

    // mostrar alerta "item removido"
    const alertBox = document.querySelector(".remove-alert");
    const alertMessage = alertBox.querySelector(".alert-message");
    alertBox.style.display = "flex"; 
  });

  // monta a estrutura
  inner.appendChild(radioImage);
  inner.appendChild(checkbox);
  inner.appendChild(p);
  inner.appendChild(img);

  return inner;
}

// intercepta o submit do form
form.onsubmit = (event) => {
  event.preventDefault();

  const valor = addItem.value.trim();
  if (valor !== "") {
    const newItem = createItem(valor);
    inputWrapper.appendChild(newItem);
    addItem.value = ""; // limpa o campo
  }
};

// botão de fechar alerta
const closeAlert = document.getElementById("close");
if (closeAlert) {
  closeAlert.addEventListener("click", () => {
    document.querySelector(".remove-alert").style.display = "none";
  });
}

// adiciona funcionalidade de deletar para os itens que já estão no HTML
document.querySelectorAll(".inner img").forEach((img) => {
  img.addEventListener("click", (e) => {
    const item = e.target.closest(".inner");
     item.remove();

      alertBox.style.display = "flex";
  });
});

