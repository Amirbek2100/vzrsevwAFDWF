// AOS animatsiyalarini ishga tushirish
AOS.init({
  duration: 1000,
  once: true,
  offset: 50,
});

// Dark/Light mode
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

// Saqlangan temani yuklash
const savedTheme = localStorage.getItem("theme") || "dark";
if (savedTheme === "light") {
  body.classList.add("light-mode");
  themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
} else {
  themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
}

// Theme toggle hodisasi
themeToggle.addEventListener("click", () => {
  body.classList.toggle("light-mode");
  const isLight = body.classList.contains("light-mode");
  localStorage.setItem("theme", isLight ? "light" : "dark");
  themeToggle.innerHTML = isLight
    ? '<i class="fas fa-sun"></i>'
    : '<i class="fas fa-moon"></i>';
});

// Navbar scroll effekti
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.style.padding = "0.5rem 0";
    navbar.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
  } else {
    navbar.style.padding = "1rem 0";
    navbar.style.boxShadow = "none";
  }
});

// Auth holatini tekshirish
function checkAuth() {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const authButtons = document.getElementById("authButtons");

  if (authButtons) {
    if (isLoggedIn) {
      const user = JSON.parse(localStorage.getItem("currentUser") || "{}");
      authButtons.innerHTML = `
                <span class="text-light me-3">${user.name || "Foydalanuvchi"}</span>
                <button class="btn btn-outline-primary" onclick="logout()">Chiqish</button>
            `;
    }
  }
}

// Sahifa yuklanganda chaqirish
document.addEventListener("DOMContentLoaded", checkAuth);

// Xabarlarni ko'rsatish
function showAlert(message, type = "success") {
  const alertDiv = document.createElement("div");
  alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3`;
  alertDiv.style.zIndex = "9999";
  alertDiv.style.minWidth = "300px";
  alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
  document.body.appendChild(alertDiv);

  setTimeout(() => {
    alertDiv.remove();
  }, 3000);
}
