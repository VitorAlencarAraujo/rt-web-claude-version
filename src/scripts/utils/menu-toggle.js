const header = document.getElementById("header");
const toggle = document.querySelector(".menu-toggle");

if (header && toggle) {
    const setOpen = (open) => {
        header.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    };

    toggle.addEventListener("click", () => {
        setOpen(!header.classList.contains("is-open"));
    });

    header.querySelectorAll(".menu a").forEach((link) => {
        link.addEventListener("click", () => setOpen(false));
    });

    window.matchMedia("(min-width: 1101px)").addEventListener("change", (e) => {
        if (e.matches) setOpen(false);
    });
}
