
export async function loadFeaturedRecipes(featuredRecipes) {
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
