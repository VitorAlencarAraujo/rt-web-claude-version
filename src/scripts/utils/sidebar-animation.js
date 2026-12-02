document.addEventListener("DOMContentLoaded", () => {
    const navLinks = document.querySelectorAll(".employee-navigation .navigation-link");

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            // Remove o estado ativo de todos os itens (volta à cor original)
            navLinks.forEach((item) => item.removeAttribute("aria-current"));

            // Define o item clicado como ativo (aplica fundo verde e texto/ícone preto)
            link.setAttribute("aria-current", "page");
        });
    });
});
