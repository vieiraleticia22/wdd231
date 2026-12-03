
export async function fetchRecipes() {
    const response = await fetch("data/recipes.json");

    if (!response.ok) {
        throw new Error("Could not load recipes.");
    }

    return await response.json();
}
