// Dark-mode toggle and footer year.

const root = document.documentElement;
const toggle = document.getElementById("theme-toggle");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  toggle.textContent = theme === "dark" ? "Light" : "Dark";
  try {
    localStorage.setItem("theme", theme);
  } catch (e) {
    /* storage may be blocked; ignore */
  }
}

const saved = (() => {
  try {
    return localStorage.getItem("theme");
  } catch (e) {
    return null;
  }
})();

applyTheme(saved || "light");

toggle.addEventListener("click", () => {
  applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

document.getElementById("year").textContent = new Date().getFullYear();
