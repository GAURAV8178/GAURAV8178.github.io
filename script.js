const typed = document.querySelector("#typed");
const words = ["full stack apps", "AI applications", "REST APIs"];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let index = 0;

if (typed && !reduceMotion) {
  typed.textContent = words[index];
  setInterval(() => {
    index = (index + 1) % words.length;
    typed.textContent = words[index];
  }, 2000);
}
const links = document.querySelectorAll('nav a[href^="#"]:not(.logo)');
const sections = document.querySelectorAll("main section");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => {
        const isCurrent = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("active", isCurrent);
      });
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);

sections.forEach((section) => observer.observe(section));
const toTop = document.querySelector(".to-top");

function updateToTop() {
  toTop.classList.toggle("show", window.scrollY > 400);
}

window.addEventListener("scroll", updateToTop);
updateToTop();
const copyButton = document.querySelector("#copy-email");

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("gauravu374@gmail.com");
    copyButton.textContent = "Copied!";
  } catch {
    copyButton.textContent = "Couldn't copy";
  }
  setTimeout(() => (copyButton.textContent = "Copy email"), 2000);
});
const cards = document.querySelectorAll(".project");

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("fade-in");
    fadeObserver.unobserve(entry.target);
  });
});

cards.forEach((card) => fadeObserver.observe(card));
const progress = document.querySelector("#progress");

function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const percent = max > 0 ? (window.scrollY / max) * 100 : 0;
  progress.style.width = `${percent}%`;
}

window.addEventListener("scroll", updateProgress);
window.addEventListener("resize", updateProgress);
updateProgress();
document.querySelector("#year").textContent = new Date().getFullYear();