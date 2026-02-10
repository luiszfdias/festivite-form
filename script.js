const formColor = document.querySelectorAll("form, fieldset");
const form = document.querySelector("form");
const required = document.querySelectorAll("[required]");
const colorContainer = document.querySelector(".color-options");
const toggleBtn = document.getElementById("toggle-mode");
const submitBtn = document.querySelector("#create-invite-btn");

// Adiciona evento de mudança ao container de opções de cor
colorContainer.addEventListener("change", (event) => {
  // Verifica se o input foi alvo(target) que contem o name bg-color foi ticado
  if (event.target.name === "bg-color") {
    // Muda a cor de fundo do fieldset para o valor selecionado
    const colorFieldset = event.target.value;
    formColor.forEach((element) => {
      element.style.backgroundColor = colorFieldset;
    });
  }
});

// Adiciona evento de clique ao botão de alternância de modo
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");

  //Troca o texto do botão de modo claro/escuro
  if (document.body.classList.contains("light-mode")) {
    const toggleText = document.getElementById("toggle-p");
    toggleText.textContent = "Modo claro";
  } else {
    const toggleText = document.getElementById("toggle-p");
    toggleText.textContent = "Modo escuro";
  }
});

// Adiciona evento de clique ao botão de envio do formulário
submitBtn.addEventListener("click", (event) => {
  event.preventDefault();
});
