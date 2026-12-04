// Small enhancements only. The page still works if JavaScript is off.

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile menu
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", open);
});
links.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => {
    links.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// Border under the nav once you scroll
const nav = document.querySelector(".nav");
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Project filters (uses each card's data-tags)
const chips = document.querySelectorAll(".chip");
const cards = document.querySelectorAll(".card");
chips.forEach(chip =>
  chip.addEventListener("click", () => {
    chips.forEach(c => c.classList.remove("is-active"));
    chip.classList.add("is-active");
    const f = chip.dataset.filter;
    cards.forEach(card => {
      const tags = card.dataset.tags.split(" ");
      card.classList.toggle("is-hidden", f !== "all" && !tags.includes(f));
    });
  })
);

// Highlight the current section in the nav
const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
if ("IntersectionObserver" in window) {
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(a => a.classList.toggle("is-current", a.getAttribute("href") === "#" + e.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => spy.observe(s));

  // Gentle fade-in for cards and blocks
  const revealEls = document.querySelectorAll(".theme, .card, .timeline li, .pub, .skill-group, .edu");
  revealEls.forEach(el => el.classList.add("reveal"));
  const rev = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("is-visible"); rev.unobserve(e.target); }
    });
  }, { threshold: 0.08 });
  revealEls.forEach(el => rev.observe(el));
}
