

const images = document.querySelector(".carousel-images");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");
let index = 0;


function showImage() {
const width = images.children[0].clientWidth;
images.style.transform = `translateX(-${index * width}px)`;
}


nextBtn.addEventListener("click", () => {
if (index < images.children.length - 1) index++;
showImage();
});


prevBtn.addEventListener("click", () => {
if (index > 0) index--;
showImage();
});


// Zoom on click
images.querySelectorAll("img").forEach(img => {
img.addEventListener("click", () => {
img.classList.toggle("zoomed");
});
});
