const apply = (theme) => document.documentElement.setAttribute("data-theme", theme);

export const initTheme = () => apply(localStorage.getItem("theme") || "light");

export const toggleTheme = () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem("theme", next);
    apply(next);
};
