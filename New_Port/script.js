// Active link highlight on scroll
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

function setActiveLink() {
  let currentSection = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 80; // adjust for header height
    const sectionHeight = section.clientHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionTop + sectionHeight
    ) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", setActiveLink);

// Portfolio slider
const slides = document.querySelector(".slides");
const dots = document.querySelectorAll(".portfolio-dots span");
const slider = document.querySelector(".portfolio-slider");

let current = 0;
let autoPlayInterval;

function showSlide(index) {
  slides.style.transform = `translateX(-${index * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle("active", i === index));
  current = index;
}

dots.forEach((dot) =>
  dot.addEventListener("click", () => {
    clearInterval(autoPlayInterval);
    showSlide(parseInt(dot.dataset.index));
    startAutoPlay();
  })
);

function startAutoPlay() {
  autoPlayInterval = setInterval(() => {
    let next = (current + 1) % dots.length;
    showSlide(next);
  }, 4000);
}

startAutoPlay();

slider.addEventListener("mouseenter", () => clearInterval(autoPlayInterval));
slider.addEventListener("mouseleave", startAutoPlay);

// Hamburger toggle
const menuToggle = document.querySelector(".menu-toggle i");
const navMenu = document.querySelector("nav ul");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("open");

  if (navMenu.classList.contains("open")) {
    menuToggle.classList.remove("fa-bars");
    menuToggle.classList.add("fa-xmark");
  } else {
    menuToggle.classList.remove("fa-xmark");
    menuToggle.classList.add("fa-bars");
  }
});
