let cartCount = 0;

const cartCountElement = document.getElementById("cartCount");
const addButtons = document.querySelectorAll(".add-btn");
const filterButtons = document.querySelectorAll(".filter-btn");
const products = document.querySelectorAll(".product-card");
const searchInput = document.getElementById("searchInput");

addButtons.forEach(button => {
    button.addEventListener("click", () => {
        cartCount++;
        cartCountElement.textContent = cartCount;
    });
});

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        const category = button.dataset.category;

        products.forEach(product => {
            if (category === "all" || product.dataset.category === category) {
                product.style.display = "block";
            } else {
                product.style.display = "none";
            }
        });
    });
});

searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();

    products.forEach(product => {
        const title = product.querySelector(".product-title").textContent.toLowerCase();
        product.style.display = title.includes(value) ? "block" : "none";
    });
});
