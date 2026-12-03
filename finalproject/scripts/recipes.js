
const recipesContainer = document.querySelector("#recipesContainer");
const categoryFilter = document.querySelector("#categoryFilter");
const currentYear = document.querySelector("#currentYear");

let allRecipes = [];

// LOAD FAVORITES FROM LOCAL STORAGE
let favorites = JSON.parse(localStorage.getItem("favoriteRecipes")) || [];

// FETCH RECIPES FROM JSON
async function getRecipes() {
    try {
        const response = await fetch("data/recipes.json");

        if (!response.ok) {
            throw new Error("Could not load recipes.");
        }

        allRecipes = await response.json();

        displayRecipes(allRecipes);

    } catch (error) {
        console.error("Error loading recipes:", error);

        recipesContainer.innerHTML =
            "<p>Sorry, we could not load the recipes. Please try again later.</p>";
    }
}

// DISPLAY RECIPES

function displayRecipes(recipes) {

    recipesContainer.innerHTML = recipes.map(recipe => `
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

            <p><strong>Preparation Time:</strong> ${recipe.prepTime}</p>

            <p>${recipe.description}</p>

            <button
                class="details-button"
                data-id="${recipe.id}">
                View Details
            </button>

            <button 
                class="favorite-button"
                data-id="${recipe.id}"
                aria-pressed="${favorites.includes(recipe.id)}">
                ${favorites.includes(recipe.id) ? "❤️ Remove Favorite" : "♡ Add Favorite"}
            </button>
        </article>
    `).join("");
}

// HANDLE FAVORITE BUTTONS
recipesContainer.addEventListener("click", (event) => {

    const button = event.target.closest(".favorite-button");

    if (!button) return;

    const recipeId = Number(button.dataset.id);

    if (favorites.includes(recipeId)) {
        favorites = favorites.filter(id => id !== recipeId);
    } else {
        favorites.push(recipeId);
    }

    localStorage.setItem("favoriteRecipes", JSON.stringify(favorites));

    displayRecipes(
        categoryFilter.value === "All"
            ? allRecipes
            : allRecipes.filter(recipe =>
                recipe.category === categoryFilter.value
            )
    );
});


// FILTER RECIPES
categoryFilter.addEventListener("change", () => {

    const selectedCategory = categoryFilter.value;

    const filteredRecipes = selectedCategory === "All"
        ? allRecipes
        : allRecipes.filter(recipe =>
            recipe.category === selectedCategory
        );

    displayRecipes(filteredRecipes);
});

// CURRENT YEAR
currentYear.textContent = new Date().getFullYear();

// RESPONSIVE NAVIGATION
const menuButton = document.querySelector("#menuButton");
const mainNav = document.querySelector("#mainNav");

menuButton.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});

// START
getRecipes();


// RECIPE MODAL ELEMENTS
const recipeModal = document.querySelector("#recipeModal");
const closeModal = document.querySelector("#closeModal");

const modalTitle = document.querySelector("#modalTitle");
const modalCategory = document.querySelector("#modalCategory");
const modalPrepTime = document.querySelector("#modalPrepTime");
const modalDescription = document.querySelector("#modalDescription");

// OPEN RECIPE MODAL
recipesContainer.addEventListener("click", (event) => {

    const button = event.target.closest(".details-button");

    if (!button) return;

    const recipeId = Number(button.dataset.id);

    const selectedRecipe = allRecipes.find(recipe =>
        recipe.id === recipeId
    );

    if (selectedRecipe) {
        modalTitle.textContent = selectedRecipe.name;
        modalCategory.textContent = `Category: ${selectedRecipe.category}`;
        modalPrepTime.textContent = `Preparation Time: ${selectedRecipe.prepTime}`;
        modalDescription.textContent = selectedRecipe.description;

        recipeModal.showModal();
    }
});

// CLOSE RECIPE MODAL
closeModal.addEventListener("click", () => {
    recipeModal.close();
});
