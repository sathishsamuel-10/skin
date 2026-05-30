// ==========================
// AOS Animation
// ==========================
AOS.init({
    duration: 1000,
    once: true
});


// ==========================
// Navbar Active Link
// ==========================
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {
    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});


// ==========================
// Search Function
// ==========================
const searchInput = document.querySelector(".search-box input");
const products = document.querySelectorAll(".product-card, .product-card1");

searchInput.addEventListener("keyup", () => {

    let searchValue = searchInput.value.toLowerCase();

    products.forEach(product => {

        let productName = product.innerText.toLowerCase();

        if (productName.includes(searchValue)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }

    });

});


// ==========================
// Add To Cart Function
// ==========================
let cartCount = 0;

const cartIcon = document.querySelector(".bi-cart3");

const cartBadge = document.createElement("span");

cartBadge.classList.add("cart-badge");

cartBadge.innerText = cartCount;

cartIcon.parentElement.style.position = "relative";

cartIcon.parentElement.appendChild(cartBadge);


// All Add To Cart Buttons
const cartButtons = document.querySelectorAll(".cart-btn");

cartButtons.forEach(button => {

    button.addEventListener("click", () => {

        cartCount++;

        cartBadge.innerText = cartCount;

        button.innerText = "Added";

        button.style.background = "green";

        setTimeout(() => {
            button.innerText = "Add to Cart";
            button.style.background = "";
        }, 1500);

    });

});


// ==========================
// Smooth Scroll
// ==========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// ==========================
// Product Hover Animation
// ==========================
products.forEach(product => {

    product.addEventListener("mouseenter", () => {
        product.style.transform = "translateY(-10px)";
        product.style.transition = "0.4s";
    });

    product.addEventListener("mouseleave", () => {
        product.style.transform = "translateY(0)";
    });

});


// ==========================
// Scroll To Top Button
// ==========================
const scrollBtn = document.createElement("button");

scrollBtn.innerHTML = "↑";

scrollBtn.classList.add("scroll-top-btn");

document.body.appendChild(scrollBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        scrollBtn.style.display = "block";
    } else {
        scrollBtn.style.display = "none";
    }

});

scrollBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ==========================
// Console Welcome
// ==========================
console.log("Skinthesis Website Loaded Successfully");