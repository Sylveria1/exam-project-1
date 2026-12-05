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
