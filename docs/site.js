document.documentElement.classList.add("js");

// The waterfall draws once, when it comes into view.
const falls = document.querySelector(".falls");
if ("IntersectionObserver" in window) {
  const seen = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { falls.classList.add("seen"); seen.disconnect(); }
  }, { threshold: 0.3 });
  seen.observe(falls);
} else falls.classList.add("seen");

const picture = document.querySelector("#theme");
const buttons = [...document.querySelectorAll(".picks button")];
for (const button of buttons) {
  button.addEventListener("click", () => {
    for (const other of buttons) other.setAttribute("aria-pressed", String(other === button));
    picture.src = `assets/theme-${button.dataset.theme}.webp`;
    picture.alt = `TRACE in the ${button.textContent.trim()} theme, showing the same sample requests`;
  });
}
