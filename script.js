
const products = [

    {
        name: "Wireless Headphones",
        category: "Electronics",
        price: "₹--",
        emoji: "🎧"
    },

    {
        name: "Smart Watch",
        category: "Electronics",
        price: "₹--",
        emoji: "⌚",
        description: "AMERICANVIBER Men's Silver Watch",
        link: "https://amzn.in/d/0hzIt18Q"
    },

    {
        name: "Stylish T-Shirt",
        category: "Fashion",
        price: "₹--",
        emoji: "👕"
    },

    {
        name: "Home Decor",
        category: "Home",
        price: "₹--",
        emoji: "🏠"
    },

    {
        name: "Stylish Sunglasses",
        category: "Accessories",
        price: "₹--",
        emoji: "🕶️"
    }

];

const productContainer = document.getElementById("products");

const searchInput = document.getElementById("searchInput");

const allProductsButton = document.getElementById("allProducts");

const categoryButtons = document.querySelectorAll(".categories div");

let selectedCategory = "All";


function showProducts(items) {

    productContainer.innerHTML = "";

    if (items.length === 0) {

        productContainer.innerHTML =
            "<p>No products found! 😕</p>";

        return;
    }

    items.forEach(product => {

        const productContent = `

            <div class="product-image">
                ${product.emoji}
            </div>

            <h3>${product.name}</h3>

            <p>${product.category}</p>

            ${product.description
                ? `<p>${product.description}</p>`
                : ""
            }

            <p><strong>${product.price}</strong></p>
            <button
    class="add-to-cart"
    onclick="addToCart('${product.name}')"
    type="button"
>
    🛒 Add to Cart
</button>

            ${product.link
                ? `<p class="view-product">View Product ↗</p>`
                : ""
            }

        `;

        if (product.link) {

            productContainer.innerHTML += `

                <a
                    href="${product.name === "Smart Watch" ? "watches.html" : product.link}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="product-card product-link"
                >

                    ${productContent}

                </a>

            `;

        } else {

            productContainer.innerHTML += `

                <div class="product-card">

                    ${productContent}

                </div>

            `;

        }

    });

}


function filterProducts() {

    const searchText = searchInput.value
        .toLowerCase()
        .trim();

    const filteredProducts = products.filter(product => {

        const matchesSearch =

            product.name.toLowerCase().includes(searchText) ||

            product.category.toLowerCase().includes(searchText);

        const matchesCategory =

            selectedCategory === "All" ||

            product.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    showProducts(filteredProducts);

}


searchInput.addEventListener("input", filterProducts);


categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        selectedCategory = button.dataset.category;

        categoryButtons.forEach(item => {

            item.classList.remove("active");

        });

        button.classList.add("active");

        filterProducts();

    });

});


allProductsButton.addEventListener("click", () => {

    selectedCategory = "All";

    searchInput.value = "";

    categoryButtons.forEach(button => {

        button.classList.remove("active");

    });

    filterProducts();

});


// Show all products when website opens

showProducts(products);

