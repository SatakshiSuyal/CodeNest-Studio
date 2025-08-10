// 🌙 Dark Mode Toggle
function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');
}

// ⬆️ Scroll-to-Top Button
window.addEventListener('scroll', () => {
  const scrollBtn = document.getElementById('scrollTop');
  if (scrollBtn) {
    scrollBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
  }
});

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 🍔 Mobile Menu Toggle
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  if (menu) {
    menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
  }
}

// ✅ Form Validation
function validateForm() {
  const name = document.getElementById('name')?.value.trim();
  const email = document.getElementById('email')?.value.trim();
  if (!name || !email) {
    alert("Please fill out all fields.");
    return false;
  }
  return true;
}

// ⌨️ Typing Animation for Hero Text
const heroText = "Crafting Websites That Inspire";
let i = 0;
function typeEffect() {
  const target = document.getElementById("heroText");
  if (target && i < heroText.length) {
    target.innerHTML += heroText.charAt(i);
    i++;
    setTimeout(typeEffect, 100);
  }
}
window.onload = typeEffect;

