// Opening product catalogue
const products = [
    { id: 101, name: "Laptop Pro", category: "Electronics", price: 1200, inStock: true },
    { id: 102, name: "T-shirt Black", category: "Apparel", price: 25, inStock: true },
    { id: 103, name: "Coffee Mug", category: "Home", price: 10, inStock: false },
    { id: 104, name: "Smartphone X", category: "Electronics", price: 800, inStock: true },
    { id: 105, name: "Jeans Blue", category: "Apparel", price: 75, inStock: true }
];

// Task 2.1: filter() and map() show electronics that are in stock
const availableElectronics = products
    .filter(product => product.category === "Electronics" && product.inStock)
    .map(product => `${product.name} (ID: ${product.id})`);

document.getElementById("electronics-list").innerHTML =
    availableElectronics.map(item => `<li>${item}</li>`).join("");

// Task 2.2: reduce() adds the prices of all five original products
const totalPrice = products.reduce((total, product) => total + product.price, 0);
document.getElementById("total-price").textContent = `$${totalPrice.toFixed(2)}`;

// Task 2.3: Arrow function calculates 15% discount.
// Object spread keeps the original product information.
const calculateDiscount = product => ({
    ...product,
    salePrice: product.price * 0.85
});

const laptop = products.find(product => product.id === 101);
const discountedLaptop = calculateDiscount(laptop);

document.getElementById("laptop-promotion").innerHTML = `
    <strong>${discountedLaptop.name} - 15% OFF</strong><br>
    Original price: $${discountedLaptop.price.toFixed(2)}<br>
    Discounted price: $${discountedLaptop.salePrice.toFixed(2)}
`;

// Task 2.4: Array spread creates a preview without changing the original array
const keyboard = {
    id: 106,
    name: "Mechanical Keyboard",
    category: "Electronics",
    price: 150,
    inStock: true
};

const previewProducts = [...products, keyboard];

document.getElementById("preview-list").innerHTML =
    previewProducts.map(product => `<li>${product.id} - ${product.name}</li>`).join("");

// Task 2.5: Destructuring and a template literal describe the selected product
const { name, category, price, inStock } = laptop;
const availability = inStock ? "available" : "not available";

document.getElementById("selected-product").textContent =
    `${name} is in the ${category} category, costs $${price}, and is ${availability}.`;


// Task 1: Get up to five technology news articles
async function loadNews() {
    const newsList = document.getElementById("news-list");
    newsList.innerHTML = "Loading news...";

    // GDELT is a free news data service; no API key is needed.
    const newsURL = "https://api.gdeltproject.org/api/v2/doc/doc?query=technology&mode=ArtList&maxrecords=5&format=json&sort=HybridRel";

    try {
        const response = await fetch(newsURL);

        if (!response.ok) {
            throw new Error("Could not load news.");
        }

        const data = await response.json();
        const articles = data.articles || [];

        if (articles.length === 0) {
            newsList.textContent = "No news articles were found.";
            return;
        }

        newsList.innerHTML = articles.slice(0, 5).map(article => `
            <div class="news-item">
                <strong>${article.title || "Untitled article"}</strong><br>
                <small>Source: ${article.domain || "Unknown"}</small><br>
                <a href="${article.url}" target="_blank" rel="noopener">Read original story</a>
            </div>
        `).join("");
    } catch (error) {
        newsList.innerHTML = `
            <p class="error">News could not be loaded. Please try again.</p>
            <button id="retry-news">Retry</button>
        `;

        document.getElementById("retry-news").addEventListener("click", loadNews);
    }
}

document.getElementById("news-button").addEventListener("click", loadNews);


// Task 3: Promise returns a welcome message after 1.5 seconds
function generateCustomBio(firstName) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`Welcome to the Campus Store, ${firstName}! We are happy to have you here.`);
        }, 1500);
    });
}

// Load a sample customer and then prepare the welcome message
async function loadCustomer() {
    const details = document.getElementById("customer-details");
    const message = document.getElementById("welcome-message");

    // Clear the previous customer's information first
    details.innerHTML = "";
    message.textContent = "Loading customer...";

    try {
        const response = await fetch("https://randomuser.me/api/");

        if (!response.ok) {
            throw new Error("Customer profile request failed.");
        }

        const data = await response.json();
        const customer = data.results[0];
        const firstName = customer.name.first;
        const fullName = `${customer.name.first} ${customer.name.last}`;
        const email = customer.email;

        // Show the name and email before waiting for the welcome message
        details.innerHTML = `<p><strong>Name:</strong> ${fullName}</p>
                             <p><strong>Email:</strong> ${email}</p>`;
        message.textContent = "Preparing welcome message...";

        const welcome = await generateCustomBio(firstName);

        // This checkbox lets the failure case be tested for the assignment.
        if (document.getElementById("welcome-error").checked) {
            throw new Error("Welcome message could not be prepared.");
        }

        message.textContent = welcome;
    } catch (error) {
        message.innerHTML = `<span class="error">${error.message} Please try again.</span>`;
    }
}

document.getElementById("customer-button").addEventListener("click", loadCustomer);

// Load news when the page first opens
loadNews();
