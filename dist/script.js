(() => {
  const root = document.documentElement;
  const toggle = document.querySelector("#theme-toggle");

  const updateToggleLabel = () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    toggle?.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
  };

  toggle?.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", root.dataset.theme);
    updateToggleLabel();
  });

  updateToggleLabel();
})();
