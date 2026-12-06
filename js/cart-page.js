import { loadCart } from "./cart.js";

//! ======================================================
//!                      DOM ELEMENTS
//! ======================================================

const cartItemsContainer = document.querySelector("#cart-items");
const cartTotal = document.querySelector("#cart-total");
const cartStatus = document.querySelector("#cart-status");
const cartSummary = document.querySelector("#cart-summary");
const clearCartButton = document.querySelector("#clear-cart");

let cart = loadCart();
renderCart(cart);

//! ======================================================
//!                     FUNCTIONS
//! ======================================================

function renderCart(cartItems) {
  cartItemsContainer.innerHTML = "";

  if (cartItems.length === 0) {
    cartItemsContainer.innerHTML =
      '<p class="cart-empty">Your cart is empty.</p>';

    cartTotal.textContent = "";
    cartSummary.hidden = true;
    return;
  }

  cartSummary.hidden = false;

  cartItems.forEach((item) => {
    const orderItem = document.createElement("div");
    orderItem.classList.add("cart-item");

    const image = document.createElement("img");
    image.classList.add("cart-item-image");
    image.src = item.image.url;
    image.alt = item.image.alt;

    const info = document.createElement("div");
    info.classList.add("cart-item-info");

    const title = document.createElement("p");
    title.classList.add("cart-item-title");
    title.textContent = item.title;

    const quantity = document.createElement("p");
    quantity.classList.add("cart-quantity");
    quantity.textContent = item.quantity;

    const price = document.createElement("p");
    price.classList.add("product-price");
    price.textContent = `$${item.discountedPrice.toFixed(2)}`;

    const removeButton = document.createElement("button");
    removeButton.classList.add("text-button");
    removeButton.type = "button";
    removeButton.textContent = "Remove";

    const controls = document.createElement("div");
    controls.classList.add("cart-item-controls");

    const decreaseButton = document.createElement("button");
    decreaseButton.type = "button";
    decreaseButton.classList.add("quantity-button");
    decreaseButton.textContent = "−";
    decreaseButton.setAttribute(
      "aria-label",
      `Decrease quantity of ${item.title}`,
    );

    const increaseButton = document.createElement("button");
    increaseButton.type = "button";
    increaseButton.classList.add("quantity-button");
    increaseButton.textContent = "+";
    increaseButton.setAttribute(
      "aria-label",
      `Increase quantity of ${item.title}`,
    );

    controls.appendChild(decreaseButton);
    controls.appendChild(quantity);
    controls.appendChild(increaseButton);
    controls.appendChild(removeButton);

    info.appendChild(title);
    info.appendChild(price);
    info.appendChild(controls);

    orderItem.appendChild(image);
    orderItem.appendChild(info);

    cartItemsContainer.appendChild(orderItem);

    removeButton.addEventListener("click", () => {
      removeFromCart(item.id);
    });
    increaseButton.addEventListener("click", () => {
      item.quantity++;
      localStorage.setItem("cart", JSON.stringify(cart));
      renderCart(cart);
    });

    decreaseButton.addEventListener("click", () => {
      if (item.quantity > 1) {
        item.quantity--;
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart(cart);
      }
    });
  });

  calculateTotal();
}

function calculateTotal() {
  const total = cart.reduce((sum, item) => {
    return sum + item.discountedPrice * item.quantity;
  }, 0);

  cartTotal.textContent = `$${total.toFixed(2)}`;
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);

  localStorage.setItem("cart", JSON.stringify(cart));

  renderCart(cart);
}

//! ======================================================
//!                      EVENT LISTENERS
//! ======================================================

clearCartButton.addEventListener("click", () => {
  cart = [];
  localStorage.removeItem("cart");
  renderCart(cart);
});
