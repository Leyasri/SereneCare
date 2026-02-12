// Mobile Navbar Toggle
const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Testimonial Slider
const reviews = document.querySelectorAll(".review");
let index = 0;

setInterval(() => {
  reviews[index].classList.remove("active");
  index = (index + 1) % reviews.length;
  reviews[index].classList.add("active");
}, 3000);
