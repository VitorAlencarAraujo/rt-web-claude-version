const filterToggle = document.querySelector(".filter-toggle");
const departmentFilter = document.querySelector("#department-filter");
const filterOptions = document.querySelectorAll(".filter-option");
const productSearch = document.querySelector("#product-search");
const productRows = document.querySelectorAll("#product-table-body tr");
const productResults = document.querySelector("#product-results");

let activeCategory = "all";

function closeDepartmentFilter() {
    departmentFilter.hidden = true;
    filterToggle.setAttribute("aria-expanded", "false");
}

function updateProductRows() {
    const searchTerm = productSearch.value.trim().toLocaleLowerCase("pt-BR");
    let visibleCount = 0;

    productRows.forEach((row) => {
        const matchesCategory = activeCategory === "all"
            || (activeCategory === "estoque-baixo"
                ? row.dataset.stock === "low"
                : row.dataset.category === activeCategory);
        const matchesSearch = row.textContent.toLocaleLowerCase("pt-BR").includes(searchTerm);
        const isVisible = matchesCategory && matchesSearch;

        row.hidden = !isVisible;
        if (isVisible) visibleCount += 1;
    });

    productResults.textContent = visibleCount
        ? `Mostrando 1 a ${visibleCount} de 38 produtos cadastrados`
        : "Nenhum produto encontrado de 38 cadastrados";
}

filterToggle.addEventListener("click", () => {
    const isExpanded = filterToggle.getAttribute("aria-expanded") === "true";
    departmentFilter.hidden = isExpanded;
    filterToggle.setAttribute("aria-expanded", String(!isExpanded));
});

filterOptions.forEach((option) => {
    option.addEventListener("click", () => {
        activeCategory = option.dataset.category;
        filterOptions.forEach((item) => {
            const isSelected = item === option;
            item.classList.toggle("is-selected", isSelected);
            item.setAttribute("aria-pressed", String(isSelected));
        });
        updateProductRows();
        closeDepartmentFilter();
    });
});

productSearch.addEventListener("input", updateProductRows);

document.addEventListener("click", (event) => {
    if (!event.target.closest(".inventory-filter")) {
        closeDepartmentFilter();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !departmentFilter.hidden) {
        closeDepartmentFilter();
        filterToggle.focus();
    }
});
