

const reviews = [
{ author: "Alice", rating: 5, text: "Super produit !" },
{ author: "Bob", rating: 4, text: "Très bien, mais améliorable." }
];


const reviewsList = document.getElementById("reviews-list");
const reviewForm = document.getElementById("review-form");


function renderReviews() {
reviewsList.innerHTML = reviews.map((r, i) => `
<div class="review">
<strong>${r.author}</strong> - ${"⭐".repeat(r.rating)}
<p>${r.text}</p>
<button onclick="deleteReview(${i})">Supprimer</button>
</div>
`).join("");
}


function deleteReview(i) {
reviews.splice(i, 1);
renderReviews();
}


reviewForm.addEventListener("submit", e => {
e.preventDefault();
const author = document.getElementById("review-author").value;
const rating = parseInt(document.getElementById("review-rating").value);
const text = document.getElementById("review-text").value;
reviews.unshift({ author, rating, text });
renderReviews();
reviewForm.reset();
});


renderReviews();