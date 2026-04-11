import './style.css'

// CARRUSEL
let index = 0;

function initCarousel() {
  const slides = document.querySelectorAll(".slide");

  if (!slides.length) {
    return;
  }

  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === 0);
  });

  setInterval(() => {
    slides[index].classList.remove("active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("active");
  }, 3000); // Cambia cada 3 segundos
}

document.addEventListener("DOMContentLoaded", initCarousel);