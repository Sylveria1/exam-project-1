import { fetchProduct } from "./api.js";
import { addToCart } from "./cart.js";

//! ======================================================
//!                      DOM ELEMENTS
//! ======================================================

const productContainer = document.querySelector("#product-details");
const productStatus = document.querySelector("#product-status");
const reviewsContainer = document.querySelector("#product-reviews");

//! ======================================================
//!                       PRODUCT ID
//! ======================================================

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

//! ======================================================
//!                     FUNCTIONS
//! ======================================================

function renderProduct(product) {
  productContainer.innerHTML = "";

  const image = document.createElement("img");
  image.classList.add("product-detail-image");
  image.src = product.image.url;
  image.alt = product.image.alt;
  productContainer.appendChild(image);
  const details = document.createElement("div");
  details.classList.add("product-detail-info");

  const title = document.createElement("h1");
  title.textContent = product.title;

  const rating = document.createElement("p");
  rating.textContent = `Rating: ${product.rating}/5 · ${product.reviews.length} ${
    product.reviews.length === 1 ? "review" : "reviews"
  }`;

  const description = document.createElement("p");
  description.classList.add("product-description");
  description.textContent = product.description;

  const tags = document.createElement("p");
  tags.classList.add("product-tags");
  tags.textContent = `Tags: ${product.tags.join(", ")}`;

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
  details.appendChild(rating);
  details.appendChild(prices);
  details.appendChild(description);
  details.appendChild(tags);

  const actions = document.createElement("div");
  actions.classList.add("product-actions");
  const addButton = document.createElement("button");
  addButton.type = "button";
  addButton.classList.add("button", "button-primary");
  addButton.textContent = localStorage.getItem("accessToken")
    ? "Add to cart"
    : "Log in to add to cart";

  addButton.addEventListener("click", () => {
    const accessToken = localStorage.getItem("accessToken");

    if (!accessToken) {
      window.location.href = "../account/login.html";
      return;
    }

    addToCart(product);
    addButton.textContent = "Added to cart";

    setTimeout(() => {
      addButton.textContent = "Add to cart";
    }, 1500);
  });

  const shareButton = document.createElement("button");
  shareButton.type = "button";
  shareButton.classList.add("button", "button-secondary");
  shareButton.textContent = "Share";

  shareButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      shareButton.textContent = "Link copied";
    } catch (error) {
      shareButton.textContent = "Could not copy";
      console.error(error);
    }

    setTimeout(() => {
      shareButton.textContent = "Share";
    }, 2000);
  });

  actions.appendChild(addButton);
  actions.appendChild(shareButton);
  details.appendChild(actions);

  productContainer.appendChild(details);
}

function renderReviews(reviews) {
  reviewsContainer.innerHTML = "";

  if (reviews.length === 0) {
    reviewsContainer.textContent = "No reviews yet.";
    return;
  }

  reviews.forEach((review) => {
    const article = document.createElement("article");

    const author = document.createElement("h3");
    author.classList.add("review-author");
    author.textContent = `${review.username} · ${review.rating}/5`;

    const text = document.createElement("p");
    text.classList.add("review-text");
    text.textContent = review.description;

    article.appendChild(author);
    article.appendChild(text);
    reviewsContainer.appendChild(article);
  });
}

//! ======================================================
//!                      INITIAL LOAD
//! ======================================================

async function startApp() {
  try {
    if (!productId) {
      productStatus.textContent =
        "No product selected. Return to Shop and choose a product.";
      document.querySelector(".reviews-section").hidden = true;
      return;
    }

    const product = await fetchProduct(productId);

    renderProduct(product);
    renderReviews(product.reviews);
    productStatus.hidden = true;
  } catch (error) {
    document.querySelector(".reviews-section").hidden = true;
    productStatus.hidden = false;
    productStatus.textContent =
      "Could not load product. Please refresh and try again.";
    console.error(error);
  }
}

startApp();
