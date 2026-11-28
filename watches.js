
const watches = [

    {
        name: "AMERICANVIBER WATCH",
        price: "₹--",
        emoji: "⌚",
        link: "https://amzn.in/d/0hzIt18Q"
    },

    {
        name: "Stylish Watch",
        price: "₹--",
        emoji: "🕒",
        link: "#"
    },

    {
        name: "Premium Watch",
        price: "₹--",
        emoji: "⌚",
        link: "#"
    },

    {
        name: "Men's Watch",
        price: "₹--",
        emoji: "⌚",
        link: "#"
    }

];

const container = document.getElementById("watchProducts");

watches.forEach(watch => {

    container.innerHTML += `

        <div class="product-card">

            <div class="product-image">
                ${watch.emoji}
            </div>

            <h3>${watch.name}</h3>

            <p>${watch.price}</p>

            <a
                href="${watch.link}"
                target="_blank"
                class="product-link"
            >
                <p class="view-product">
                    View Product ↗
                </p>
            </a>

        </div>

    `;

});
