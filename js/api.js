//* ====================== CONSTANTS =====================
const url = "https://v2.api.noroff.dev/online-shop";

//! ======================================================
//!                     FUNCTIONS
//! ======================================================

export async function fetchProducts() {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP Error! Status: ${response.status}`);
    }

    const result = await response.json();

    return result.data;
  } catch (error) {
    console.error("Failed to fetch products:", error);

    throw error;
  }
}

export async function fetchProduct(productId) {
  try {
    const response = await fetch(`${url}/${productId}`);

    if (!response.ok) {
      throw new Error(`HTTP Error! Status: ${response.status}`);
    }

    const result = await response.json();

    return result.data;
  } catch (error) {
    console.error("Failed to fetch product:", error);

    throw error;
  }
}

export async function loginUser(email, password) {
  const response = await fetch("https://v2.api.noroff.dev/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.errors?.[0]?.message || "Could not log in. Please try again.",
    );
  }

  return result.data;
}

export async function registerUser(name, email, password) {
  const response = await fetch("https://v2.api.noroff.dev/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, email, password }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.errors?.[0]?.message ||
        "Could not create account. Please try again.",
    );
  }

  return result.data;
}
