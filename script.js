let touchStartX = 0;
let touchEndX = 0;

function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  menu.classList.toggle("open");
  icon.classList.toggle("open");
}

function toggleDarkMode() {
  const body = document.body;
  const isDarkMode = body.classList.toggle("dark-mode");
  const buttons = document.querySelectorAll(".dark-mode-btn span");
  
  // Update button icon
  buttons.forEach(btn => {
    btn.textContent = isDarkMode ? "☀️" : "🌙";
  });
  
  // Save preference to localStorage
  localStorage.setItem("darkMode", isDarkMode);
}

// Swipe gesture detection for dark mode
document.addEventListener("touchstart", function(event) {
  touchStartX = event.changedTouches[0].screenX;
});

document.addEventListener("touchend", function(event) {
  touchEndX = event.changedTouches[0].screenX;
  handleSwipe();
});

function handleSwipe() {
  const swipeThreshold = 100; // minimum distance for swipe
  const diff = touchStartX - touchEndX;
  
  // Swipe left to right = toggle dark mode
  if (diff < -swipeThreshold) {
    toggleDarkMode();
  }
  // Swipe right to left = toggle dark mode
  else if (diff > swipeThreshold) {
    toggleDarkMode();
  }
}

// Initialize dark mode on page load
document.addEventListener("DOMContentLoaded", function() {
  const isDarkMode = localStorage.getItem("darkMode") === "true";
  
  if (isDarkMode) {
    document.body.classList.add("dark-mode");
    const buttons = document.querySelectorAll(".dark-mode-btn span");
    buttons.forEach(btn => {
      btn.textContent = "☀️";
    });
  }
});