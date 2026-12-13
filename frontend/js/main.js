console.log("Stag JavaScript is running!");

const themeToggle = document.querySelector(".theme-toggle");

function applyTheme(theme) {
    if (theme === "dark") {
        document.body.classList.add("dark");
        themeToggle.textContent = "Light mode";
        localStorage.setItem("theme", "dark");
    } else {
        document.body.classList.remove("dark");
        themeToggle.textContent = "Dark mode";
        localStorage.setItem("theme", "light");
    }
}

applyTheme(localStorage.getItem("theme"));

themeToggle.addEventListener("click", function () {
    if (document.body.classList.contains("dark")) {
        applyTheme("light");
    } else {
        applyTheme("dark");
    }
});
