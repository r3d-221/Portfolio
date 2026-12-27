const filterButtons = document.querySelectorAll(".filter");
const projectCards = document.querySelectorAll(".project-card");
const emptyMessage = document.querySelector("#no-projects");

function applyFilter(name) {
  let shown = 0;

  projectCards.forEach((card) => {
    const categories = card.dataset.category.split(" ");
    const matches = name === "all" || categories.includes(name);
    card.hidden = !matches;
    if (matches) shown++;
  });

  filterButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.filter === name));
  });

  emptyMessage.hidden = shown > 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => applyFilter(button.dataset.filter));
});

// Lets other pages link to a filter, for example projects.html?filter=systems
const requested = new URLSearchParams(window.location.search).get("filter");
const isValid = [...filterButtons].some((button) => button.dataset.filter === requested);

if (isValid) applyFilter(requested);
