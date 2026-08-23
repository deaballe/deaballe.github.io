(function () {
  var THEME_KEY = "theme";
  var root = document.documentElement;
  var button = document.getElementById("theme-toggle");

  function currentTheme() {
    return root.getAttribute("data-theme") === "night" ? "night" : "day";
  }

  function labelFor(theme) {
    return theme === "night" ? "Switch to day theme" : "Switch to night theme";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
      localStorage.removeItem("skin");
    } catch (err) {}
    if (button) {
      button.setAttribute("aria-label", labelFor(theme));
    }
  }

  if (button) {
    button.setAttribute("aria-label", labelFor(currentTheme()));
    button.addEventListener("click", function () {
      applyTheme(currentTheme() === "night" ? "day" : "night");
    });
  }

  function fitHeroName() {
    var el = document.querySelector(".hero-name");
    if (!el) return;
    var available = el.clientWidth;
    if (!available) return;
    el.style.fontSize = "100px";
    var needed = el.scrollWidth;
    if (!needed) return;
    el.style.fontSize = 100 * (available / needed) + "px";
    needed = el.scrollWidth;
    if (needed && Math.abs(needed - available) > 0.5) {
      var current = parseFloat(window.getComputedStyle(el).fontSize);
      el.style.fontSize = current * (available / needed) + "px";
    }
  }

  try {
    localStorage.removeItem("skin");
  } catch (err) {}

  fitHeroName();
  window.addEventListener("resize", fitHeroName);
  if (typeof ResizeObserver !== "undefined") {
    var hero = document.querySelector(".hero");
    if (hero) new ResizeObserver(fitHeroName).observe(hero);
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(fitHeroName);
  }
})();
