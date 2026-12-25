const root = document.documentElement;
const themeButton = document.querySelector(".theme");
const systemTheme = matchMedia("(prefers-color-scheme: dark)");
const menu = document.querySelector(".menu");
const nav = document.querySelector("nav");

function save(key, value) {
  try { localStorage.setItem(key, value); } catch {}
}

function setTheme(theme) {
  root.dataset.theme = theme;
  themeButton.setAttribute("aria-pressed", String(theme === "dark"));
}
setTheme(root.dataset.theme || (systemTheme.matches ? "dark" : "light"));
themeButton.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
  save("preferredTheme", root.dataset.theme);
});

function showMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
  if (open) nav.querySelector("a").focus({ preventScroll: true });
}
menu.addEventListener("click", () => showMenu(!nav.classList.contains("open")));
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) showMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    showMenu(false);
    menu.focus();
  }
});
matchMedia("(max-width: 740px)").addEventListener("change", () => showMenu(false));

const monogram = document.querySelector(".monogram");
let taps = [];
monogram.addEventListener("click", event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  taps = taps.filter(time => event.timeStamp - time < 2000);
  taps.push(event.timeStamp);
  if (taps.length === 4) {
    event.preventDefault();
    taps = [];
    location.assign("hobbies.html");
  } else if (event.detail === 0) {
    // Following #top would move keyboard focus away from the monogram.
    event.preventDefault();
    window.scrollTo(0, 0);
  }
});

const teaser = document.querySelector(".teaser");
const slider = teaser.querySelector("input");
function updateSplit() {
  teaser.style.setProperty("--split", slider.value + "%");
  teaser.querySelector(".before").hidden = slider.valueAsNumber < 25;
  teaser.querySelector(".after").hidden = slider.valueAsNumber > 68;
}
slider.addEventListener("input", updateSplit);
updateSplit();

teaser.querySelectorAll("button").forEach(button => {
  button.addEventListener("click", () => {
    button.parentElement.querySelectorAll("button").forEach(option => {
      option.setAttribute("aria-pressed", String(option === button));
    });
    const scene = teaser.querySelector('[data-scene][aria-pressed="true"]').dataset.scene;
    const texture = teaser.querySelector('[data-texture][aria-pressed="true"]').dataset.texture;
    const prefix = "assets/mattex-gs/" + scene + "-";
    teaser.querySelector(".original").src = prefix + "original.webp";
    teaser.querySelector(".edited").src = prefix + texture + ".webp";
    if (slider.valueAsNumber > 90) {
      slider.value = 42;
      updateSplit();
    }
  });
});
