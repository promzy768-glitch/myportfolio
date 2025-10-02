// GSAP Animations
window.addEventListener("DOMContentLoaded", () => {
  gsap.from(".header", { y: -80, opacity: 0, duration: 1 });

  gsap.from(".hero-content .badge", { opacity: 0, y: 20, duration: 1, delay: 0.5 });
  gsap.from(".hero-content h1", { opacity: 0, y: 30, duration: 1, delay: 0.7 });
  gsap.from(".hero-content p", { opacity: 0, y: 30, duration: 1, delay: 0.9 });
  gsap.from(".hero-content .buttons", { opacity: 0, y: 30, duration: 1, delay: 1.1 });
  gsap.from(".hero-image img", { opacity: 0, scale: 0.8, duration: 1.2, delay: 1.3 });

  gsap.utils.toArray("section").forEach((section, i) => {
    gsap.from(section, {
      scrollTrigger: {
        trigger: section,
        start: "top 80%",
      },
      opacity: 0,
      y: 50,
      duration: 1,
      delay: i * 0.2
    });
  });
});

// Dynamic Year
document.getElementById("year").textContent = new Date().getFullYear();

// Hamburger Menu with Animation
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("show");
  hamburger.classList.toggle("active"); // 👈 This triggers the X animation
});
