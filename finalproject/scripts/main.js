
// SELECT HTML ELEMENTS
const menuButton = document.querySelector("#menuButton");
const mainNav = document.querySelector("#mainNav");
const currentYear = document.querySelector("#currentYear");

// RESPONSIVE NAVIGATION
menuButton.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});

// CURRENT YEAR
currentYear.textContent = new Date().getFullYear();



const featuredRecipes = document.querySelector("#featuredRecipes");

async function loadFeaturedRecipes() {
    try {
        const response = await fetch("data/recipes.json");

        if (!response.ok) {
            throw new Error("Could not load recipes.");
        }

        const recipes = await response.json();

        const selectedRecipes = recipes.slice(0, 3);

        let favorites = JSON.parse(localStorage.getItem("favoriteRecipes")) || [];


        featuredRecipes.innerHTML = selectedRecipes.map(recipe => `
            <article class="recipe-card">

                ${recipe.image ? `
                <img
                    src="${recipe.image}"
                    alt="${recipe.name}"
                    loading="lazy"
                    class="recipe-image">
                ` : ""}

                <h2>${recipe.name}</h2>
                <p><strong>Category:</strong> ${recipe.category}</p>
                <p>${recipe.description}</p>

                <button
                class="favorite-button"
                data-id="${recipe.id}"
                aria-pressed="${favorites.includes(recipe.id)}">
                ${favorites.includes(recipe.id) ? "❤️ Remove Favorite" : "♡ Add Favorite"}
                </button>
            </article>
        `).join("");


    } catch (error) {
        console.error("Error loading featured recipes:", error);
        featuredRecipes.textContent =
            "Featured recipes are currently unavailable.";
    }
}

if (featuredRecipes) {
    loadFeaturedRecipes();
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

        loadFeaturedRecipes();
    });
}
