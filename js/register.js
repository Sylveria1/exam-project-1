import { registerUser } from "./api.js";

//! ======================================================
//!                      DOM ELEMENTS
//! ======================================================

const registerForm = document.querySelector("#register-form");
const registerStatus = document.querySelector("#register-status");
const registerButton = registerForm.querySelector('button[type="submit"]');

//! ======================================================
//!                      EVENT LISTENERS
//! ======================================================

registerForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const formData = new FormData(registerForm);
  const name = formData.get("name").trim();
  const email = formData.get("email").trim();
  const password = formData.get("password");

  try {
    registerButton.disabled = true;
    registerStatus.textContent = "Creating account…";

    await registerUser(name, email, password);

    registerForm.reset();
    registerStatus.textContent = "Account created. You can now log in.";
  } catch (error) {
    registerStatus.textContent = error.message;
  } finally {
    registerButton.disabled = false;
  }
});
