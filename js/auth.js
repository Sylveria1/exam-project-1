//! ======================================================
//!                    AUTH NAVIGATION
//! ======================================================

const loginLink = document.querySelector(
  'nav[aria-label="Main navigation"] a[href$="login.html"]',
);

const accessToken = localStorage.getItem("accessToken");

if (loginLink && accessToken) {
  loginLink.textContent = "Log out";
  loginLink.removeAttribute("arifa-current");

  loginLink.addEventListener("click", (event) => {
    event.preventDefault();
    localStorage.removeItem("accessToken");
    localStorage.removeItem("userEmail");
    window.location.href = loginLink.href;
  });
}
