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