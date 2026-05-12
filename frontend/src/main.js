// src/main.js
document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const closeMenu = document.getElementById("close-menu-btn");

  menuBtn?.addEventListener("click", () => {
    mobileMenu.classList.remove("translate-x-full");
  });
  closeMenu?.addEventListener("click", () => {
    mobileMenu.classList.add("translate-x-full");
  });

  // Close sidebar when clicking outside (optional)
  mobileMenu?.addEventListener("click", (e) => {
    if (e.target === mobileMenu) {
      mobileMenu.classList.add("translate-x-full");
    }
  });
});
