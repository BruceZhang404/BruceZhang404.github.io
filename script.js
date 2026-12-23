const root = document.documentElement;
const languageButtons = document.querySelectorAll("[data-lang]");
const themeButton = document.querySelector(".theme");
const systemTheme = matchMedia("(prefers-color-scheme: dark)");
const menu = document.querySelector(".menu");
const nav = document.querySelector("nav");

function save(key, value) {
  try { localStorage.setItem(key, value); } catch {}
}

const localized = [...document.querySelectorAll("[data-zh], [data-label-zh]")].map(element => {
  const label = element.hasAttribute("data-label-zh");
  const en = label ? element.getAttribute("aria-label") : element.textContent;
  const zh = label ? element.dataset.labelZh : element.dataset.zh;
  return { element, label, en, zh };
});

function setLanguage(language) {
  const chinese = language === "zh";
  root.lang = chinese ? "zh-CN" : "en";
  document.title = chinese ? "张嘉诚 | 北京大学" : "Jiacheng Zhang | Peking University";
  for (const { element, label, en, zh } of localized) {
    const value = chinese ? zh : en;
    if (label) element.setAttribute("aria-label", value);
    else element.textContent = value;
  }
  languageButtons.forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === language));
  });
}

let savedLanguage;
try { savedLanguage = localStorage.getItem("preferredLang"); } catch {}
setLanguage(savedLanguage || (navigator.language.startsWith("zh") ? "zh" : "en"));
languageButtons.forEach(button => button.addEventListener("click", () => {
  setLanguage(button.dataset.lang);
  save("preferredLang", button.dataset.lang);
}));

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
