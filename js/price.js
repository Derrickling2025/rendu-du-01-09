
const basePrice = 300;
const totalPrice = document.getElementById("total-price");


function updatePrice() {
let price = basePrice;
price += parseInt(document.getElementById("color").value);
price += parseInt(document.getElementById("capacity").value);
if (document.getElementById("garantie").checked) price += 50;
if (document.getElementById("accessoires").checked) price += 40;
totalPrice.textContent = price;
}


document.querySelectorAll("#price-section input, #price-section select").forEach(el => {
el.addEventListener("change", updatePrice);
});


updatePrice();