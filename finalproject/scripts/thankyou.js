
const submissionDetails = document.querySelector("#submissionDetails");
const currentYear = document.querySelector("#currentYear");

const params = new URLSearchParams(window.location.search);

const fields = [
    ["Recipe", "recipeName"],
    ["Category", "category"],
    ["Preparation Time", "prepTime"],
    ["Ingredients", "ingredients"],
    ["Instructions", "instructions"],
    ["Submitted by", "submitterName"],
    ["Email", "email"]
];

if (params.get("recipeName")) {
    const heading = document.createElement("h2");
    heading.textContent = "Submitted Recipe";
    submissionDetails.replaceChildren(heading);

    fields.forEach(([label, parameter]) => {
        const paragraph = document.createElement("p");
        const strong = document.createElement("strong");

        strong.textContent = `${label}: `;
        paragraph.append(strong, params.get(parameter) || "Not provided");
        submissionDetails.appendChild(paragraph);
    });
} else {
    submissionDetails.textContent =
        "No recipe information was found. Please submit the form first.";
}

currentYear.textContent = new Date().getFullYear();

