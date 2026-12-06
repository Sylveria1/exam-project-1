//! ======================================================
//!                       STATE
//! ======================================================
let cart = [];

//! ======================================================
//!                     FUNCTIONS
//! ======================================================

export function loadCart() {
  const savedCart = localStorage.getItem("cart");

  if (savedCart) {
    cart = JSON.parse(savedCart);
  } else {
    cart = [];
  }

  return cart;
}

export function addToCart(productToAdd) {
  loadCart();
  const existingProduct = cart.find(
    (cartItem) => cartItem.id === productToAdd.id,
  );

  if (existingProduct) {
    existingProduct.quantity++;
  } else {
    cart.push({
      ...productToAdd,
      quantity: 1,
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
}
