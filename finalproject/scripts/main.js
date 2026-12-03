import { loadFeaturedRecipes } from "./featured.js";

const menuButton = document.querySelector("#menuButton");
const mainNav = document.querySelector("#mainNav");
const currentYear = document.querySelector("#currentYear");


menuButton.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});


currentYear.textContent = new Date().getFullYear();



const featuredRecipes = document.querySelector("#featuredRecipes");


if (featuredRecipes) {
    loadFeaturedRecipes(featuredRecipes);
}


if (featuredRecipes) {
    featuredRecipes.addEventListener("click", (event) => {
        const button = event.target.closest(".favorite-button");

        if (!button) return;

        const recipeId = Number(button.dataset.id);

        let favorites = JSON.parse(localStorage.getItem("favoriteRecipes")) || [];

        if (favorites.includes(recipeId)) {
            favorites = favorites.filter(id => id !== recipeId);
        } else {
            favorites.push(recipeId);
        }

        localStorage.setItem("favoriteRecipes", JSON.stringify(favorites));

        loadFeaturedRecipes(featuredRecipes);
    });
}
