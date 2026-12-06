import { fetchProducts } from "./api.js";

//* ====================== CONSTANTS =====================

const selectedProductIds = [
  "109566af-c5c2-4f87-86cb-76f36fb8d378", // Vanilla Perfume
  "159fdd2f-2b12-46de-9654-d9139525ba87", // Gold headphones
  "3f328f02-715e-477f-9738-7934af4bc5b0", // Hairdryer
  "3b43b2e4-62b0-4c02-9166-dffa46a0388c", // Red bag
  "414f5b60-c574-4a2f-a77b-3956b983495b", // Vitamin C Serum
  "5aa2e388-8dfb-4d70-b031-3732d8c6771a", // Portable Bluetooth Speaker
  "5391e16f-d88b-4747-a989-f17fb178459d", // Black boots
  "7238397e-0ee5-4d5c-9e82-bda666dd2470", // Gold glasses
  "7c6353ec-17a9-4a4d-a9d7-6997465367e1", // Blue shoes
  "83111322-05a9-4a93-bc81-7d6b58f1a707", // Black watch
  "95dc28de-9ef6-4c67-808b-6431a5de43e8", // Gold Earrings
  "31e3a66f-2dbe-47ae-b80d-d9e5814f3e32", // Wireless Earbuds
];

//! ======================================================
//!                       STATE
//! ======================================================

let featuredProducts = [];
let currentSlide = 0;

//! ======================================================
//!                      DOM ELEMENTS
//! ======================================================

const productsContainer = document.querySelector("#product-grid");
const productsStatus = document.querySelector("#products-status");
const featuredContainer = document.querySelector("#featured-product");
const previousButton = document.querySelector("#previous-slide");
const nextButton = document.querySelector("#next-slide");
const dotsContainer = document.querySelector("#carousel-dots");

//! ======================================================
//!                     FUNCTIONS
//! ======================================================

function renderProducts(productsToRender) {
  productsContainer.innerHTML = "";

  if (productsToRender.length === 0) {
    productsContainer.innerHTML =
      '<p class="no-results">No products found.</p>';
    return;
  }

  productsToRender.forEach((product) => {
    const productItem = document.createElement("div");
    productItem.classList.add("product-item");

    const productLink = document.createElement("a");
    productLink.classList.add("product-card-link");
    productLink.href = `product/index.html?id=${product.id}`;

    const card = document.createElement("article");
    card.classList.add("product-card");

    const imageContainer = document.createElement("div");

    const image = document.createElement("img");
    image.classList.add("product-image");
    image.src = product.image.url;
    image.alt = product.image.alt;

    const title = document.createElement("h3");
    title.classList.add("product-title");
    title.textContent = product.title;

    const price = document.createElement("p");
    price.classList.add("product-price");
    price.textContent = `$${product.discountedPrice.toFixed(2)}`;

    const prices = document.createElement("div");
    prices.classList.add("product-prices");
    prices.appendChild(price);

    if (product.price > product.discountedPrice) {
      const originalPrice = document.createElement("del");
      originalPrice.classList.add("product-original-price");
      originalPrice.textContent = `$${product.price.toFixed(2)}`;
      prices.appendChild(originalPrice);
    }
    imageContainer.appendChild(image);
    card.appendChild(imageContainer);
    card.appendChild(title);
    card.appendChild(prices);
    productLink.appendChild(card);
    productItem.appendChild(productLink);

    productsContainer.appendChild(productItem);
  });
}

function renderFeaturedProduct() {
  featuredContainer.innerHTML = "";

  const product = featuredProducts[currentSlide];

  const image = document.createElement("img");
  image.classList.add("featured-image");
  image.src = product.image.url;
  image.alt = product.image.alt;
  const imageLink = document.createElement("a");
  imageLink.classList.add("featured-image-link");
  imageLink.href = `product/index.html?id=${product.id}`;
  imageLink.appendChild(image);
  featuredContainer.appendChild(imageLink);
  const details = document.createElement("div");
  details.classList.add("featured-details");

  const title = document.createElement("h2");
  const titleLink = document.createElement("a");
  titleLink.href = `product/index.html?id=${product.id}`;
  titleLink.textContent = product.title;
  title.appendChild(titleLink);

  const description = document.createElement("p");
  description.classList.add("featured-description");
  description.textContent = product.description;
  const price = document.createElement("p");
  price.classList.add("product-price");
  price.textContent = `$${product.discountedPrice.toFixed(2)}`;

  const prices = document.createElement("div");
  prices.classList.add("product-prices");
  prices.appendChild(price);

  if (product.price > product.discountedPrice) {
    const originalPrice = document.createElement("del");
    originalPrice.classList.add("product-original-price");
    originalPrice.textContent = `$${product.price.toFixed(2)}`;
    prices.appendChild(originalPrice);
  }
  details.appendChild(title);
  details.appendChild(description);
  details.appendChild(prices);

  const productLink = document.createElement("a");
  productLink.classList.add("button", "button-primary");
  productLink.href = `product/index.html?id=${product.id}`;
  productLink.textContent = "View product";

  details.appendChild(productLink);

  featuredContainer.appendChild(details);
  renderDots();
}

function renderDots() {
  dotsContainer.innerHTML = "";

  featuredProducts.forEach((product, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.classList.add("carousel-dot");
    dot.setAttribute("aria-label", `Show ${product.title}`);
    dot.setAttribute("aria-current", String(index === currentSlide));

    dot.addEventListener("click", () => {
      currentSlide = index;
      renderFeaturedProduct();
    });

    dotsContainer.appendChild(dot);
  });
}

//! ======================================================
//!                      EVENT LISTENERS
//! ======================================================

nextButton.addEventListener("click", () => {
  currentSlide++;

  if (currentSlide >= featuredProducts.length) {
    currentSlide = 0;
  }

  renderFeaturedProduct();
});

previousButton.addEventListener("click", () => {
  currentSlide--;

  if (currentSlide < 0) {
    currentSlide = featuredProducts.length - 1;
  }

  renderFeaturedProduct();
});

//! ======================================================
//!                      INITIAL LOAD
//! ======================================================

async function startApp() {
  try {
    const products = await fetchProducts();
    const selectedProducts = selectedProductIds.map((productId) => {
      return products.find((product) => product.id === productId);
    });
    featuredProducts = [
      selectedProducts[0],
      selectedProducts[4],
      selectedProducts[1],
    ];
    renderProducts(selectedProducts);
    renderFeaturedProduct();
    previousButton.disabled = false;
    nextButton.disabled = false;
    productsStatus.hidden = true;
  } catch (error) {
    productsStatus.hidden = false;
    productsStatus.textContent =
      "Could not load products. Please refresh and try again.";
    console.error(error);
  }
}

startApp();
