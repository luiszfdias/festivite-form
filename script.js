const colorContainer = document.querySelector(".color-options");
const toggleBtn = document.getElementById('toggle-mode');
const mainContainer = document.getElementById('main-container');

colorContainer.addEventListener("change", (event) => {
    // Verifica se o input foi alvo(target) que contem o name bg-color foi ticado
    if (event.target.name === "bg-color") {
        // Muda a cor de fundo do body para o valor selecionado
        mainContainer.style.backgroundColor = event.target.value;
    }
});

// Adiciona evento de clique ao botão de alternância de modo
toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
});
