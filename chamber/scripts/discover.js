
import { attractions } from "../data/discover.mjs";

const discoverContainer = document.querySelector("#discover-container");

attractions.forEach((attraction) => {
    const card = document.createElement("article");
    card.classList.add("discover-card");

    const title = document.createElement("h2");
    title.textContent = attraction.name;

    const figure = document.createElement("figure");
    const image = document.createElement("img");

    image.src = `images/${attraction.image}`;
    image.alt = attraction.name;
    image.loading = "lazy";

    figure.appendChild(image);

    const address = document.createElement("address");
    address.textContent = attraction.address;

    const description = document.createElement("p");
    description.textContent = attraction.description;

    const button = document.createElement("button");
    button.textContent = "Learn More";

    card.appendChild(title);
    card.appendChild(figure);
    card.appendChild(address);
    card.appendChild(description);
    card.appendChild(button);

    discoverContainer.appendChild(card);
});


// Visitor message using localStorage

const visitMessage = document.querySelector("#visit-message");

const currentVisit = Date.now();

const lastVisit = localStorage.getItem("lastVisit");

if (lastVisit === null) {
    visitMessage.textContent =
        "Welcome! Let us know if you have any questions.";
} else {
    const timeDifference = currentVisit - Number(lastVisit);

    const oneDay = 24 * 60 * 60 * 1000;

    if (timeDifference < oneDay) {
        visitMessage.textContent = "Back so soon! Awesome!";
    } else {
        const daysBetween = Math.floor(timeDifference / oneDay);

        const dayWord = daysBetween === 1 ? "day" : "days";

        visitMessage.textContent =
            `You last visited ${daysBetween} ${dayWord} ago.`;
    }
}

localStorage.setItem("lastVisit", currentVisit);
