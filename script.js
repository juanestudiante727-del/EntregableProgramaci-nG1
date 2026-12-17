const siteConfig = {
  whatsappNumber: "573000000000",
  whatsappMessage: "Hola, quiero solicitar una cotización para el servicio de mi motocicleta.",
  phoneDisplay: "+57 300 000 0000",
  instagramUrl: "https://instagram.com/",
  facebookUrl: "https://facebook.com/"
};

const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;
document.querySelectorAll(".whatsapp-link").forEach((link) => {
  link.href = whatsappUrl;
});

document.getElementById("phone").href = whatsappUrl;
document.getElementById("phone").textContent = siteConfig.phoneDisplay;
document.getElementById("instagram").href = siteConfig.instagramUrl;
document.getElementById("facebook").href = siteConfig.facebookUrl;
document.getElementById("year").textContent = new Date().getFullYear();

const header = document.querySelector(".header");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 80);
}, { passive: true });

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("menu-open", isOpen);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  });
});

const animatedElements = document.querySelectorAll(
  ".service-card, .why-content, .gallery-grid figure, .contact-info, .map-wrap"
);

animatedElements.forEach((element) => element.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  animatedElements.forEach((element) => observer.observe(element));
} else {
  animatedElements.forEach((element) => element.classList.add("visible"));
}
