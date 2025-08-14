export function createProfileCard(name, role) {
    const card = document.createElement("div");
    card.className = "profile-card";

    const title = document.createElement("h3");
    title.textContent = name;

    const subtitle = document.createElement("p");
    subtitle.textContent = role;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", () => {
        card.remove();
    });

    card.appendChild(title);
    card.appendChild(subtitle);
    card.appendChild(removeBtn);

    document.getElementById("profiles").appendChild(card);
}
