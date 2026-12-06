import { loadCart } from "./cart.js";
const cart = loadCart();
const checkoutTotal = document.querySelector("#checkout-total");

const emailInput = document.querySelector("#email");

if (localStorage.getItem("accessToken")) {
  emailInput.value = localStorage.getItem("userEmail") || "";
}

function calculateTotal() {
  const total = cart.reduce((sum, item) => {
    return sum + item.discountedPrice * item.quantity;
  }, 0);

  checkoutTotal.textContent = `$${total.toFixed(2)}`;
}

calculateTotal();

const checkoutForm = document.querySelector("#checkout-form");

checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (cart.length === 0) {
    document.querySelector("#checkout-status").textContent =
      "Your cart is empty. Add a product before checking out.";
    return;
  }

  if (!localStorage.getItem("accessToken")) {
    window.location.href = "../account/login.html";
    return;
  }

  localStorage.removeItem("cart");
  window.location.href = "../success/index.html";
});
