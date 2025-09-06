

const contactForm = document.getElementById("contact-form");
const modal = document.getElementById("modal");


contactForm.addEventListener("submit", e => {
e.preventDefault();
const name = document.getElementById("name").value.trim();
const email = document.getElementById("email").value.trim();
const message = document.getElementById("message").value.trim();


if (!name || !email || !message) {
alert("Veuillez remplir tous les champs.");
return;
}


if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
alert("Email invalide.");
return;
}


modal.innerHTML = `
<div class="modal-content">
<p>Merci ${name}, votre message a bien été envoyé !</p>
<button id="close-modal">Fermer</button>
</div>
`;
modal.classList.remove("hidden");


document.getElementById("close-modal").addEventListener("click", () => {
modal.classList.add("hidden");
});


contactForm.reset();
});
