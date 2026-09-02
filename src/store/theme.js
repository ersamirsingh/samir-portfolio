import { create } from "zustand";

const getSystemTheme = () =>
  window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

const applyThemeToDOM = (mode) => {
  const activeMode = mode === "system" ? getSystemTheme() : mode;
  if (activeMode === "dark") {
    document.documentElement.classList.add("dark");
    document.documentElement.style.colorScheme = "dark";
  } else {
    document.documentElement.classList.remove("dark");
    document.documentElement.style.colorScheme = "light";
  }
};

// Read saved preference or default to 'system'
const savedTheme = localStorage.getItem("samir_portfolio_theme") || "system";
applyThemeToDOM(savedTheme);

// Listen to system theme changes
if (window.matchMedia) {
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    const currentMode = useThemeStore.getState().theme;
    if (currentMode === "system") {
      applyThemeToDOM("system");
    }
  });
}

const useThemeStore = create((set) => ({
  theme: savedTheme, // 'light' | 'dark' | 'system'

  setTheme: (newTheme) => {
    localStorage.setItem("samir_portfolio_theme", newTheme);
    applyThemeToDOM(newTheme);
    set({ theme: newTheme });
  },
}));

export default useThemeStore;
