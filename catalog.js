const API_URL = "https://fakestoreapi.com/products";
const FASHION_CATEGORIES = ["women's clothing", "men's clothing", "jewelery"];

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const statusMessage = document.getElementById("statusMessage");
const catalogGrid = document.getElementById("catalogGrid");

let allProducts = [];

function setStatus(message, isError = false) {
  statusMessage.textContent = message;
  statusMessage.style.display = message ? "block" : "none";
  statusMessage.style.color = isError ? "#b91c1c" : "inherit";
}

function renderProducts(items) {
  catalogGrid.innerHTML = "";

  if (items.length === 0) {
    setStatus("No matching items found. Try another search or category.");
    return;
  }

  setStatus("");

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.title;
    img.loading = "lazy";

    const category = document.createElement("span");
    category.className = "product-category";
    category.textContent = item.category;

    const title = document.createElement("h2");
    title.className = "product-title";
    title.textContent = item.title;

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = `$${Number(item.price).toFixed(2)}`;

    card.append(img, category, title, price);
    catalogGrid.appendChild(card);
  });
}

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;

  const filtered = allProducts.filter((item) => {
    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  renderProducts(filtered);
}

async function fetchCatalog() {
  setStatus("Loading items from catalog API...");
  catalogGrid.innerHTML = "";

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();

    // Keep fashion & jewelry items so electronics don't clutter the store
    allProducts = data.filter((item) =>
      FASHION_CATEGORIES.includes(item.category)
    );

    renderProducts(allProducts);
  } catch (error) {
    console.error("Failed to load catalog:", error);
    setStatus(
      "Could not load items right now. Please check your internet connection and refresh the page.",
      true
    );
  }
}

searchInput.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);

fetchCatalog();