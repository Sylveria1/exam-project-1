import { loginUser } from "./api.js";

//! ======================================================
//!                      DOM ELEMENTS
//! ======================================================

const loginForm = document.querySelector("#login-form");
const loginStatus = document.querySelector("#login-status");
const loginButton = loginForm.querySelector('button[type="submit"]');

//! ======================================================
//!                      EVENT LISTENERS
//! ======================================================

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const formData = new FormData(loginForm);
  const email = formData.get("email").trim();
  const password = formData.get("password");

  try {
    loginButton.disabled = true;
    loginStatus.textContent = "Logging in…";

    const user = await loginUser(email, password);

    localStorage.setItem("accessToken", user.accessToken);
    localStorage.setItem("userEmail", user.email);
    window.location.href = "../index.html";
    loginStatus.textContent = "You are logged in.";
  } catch (error) {
    loginStatus.textContent = error.message;
  } finally {
    loginButton.disabled = false;
  }
});
