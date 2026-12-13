console.log("Stag JavaScript is running!");


const themeToggle = document.querySelector(".theme-toggle");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "Light mode";
}

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        themeToggle.textContent = "Light mode";
        localStorage.setItem("theme", "dark");
    } else {

        themeToggle.textContent = "Dark mode";
        localStorage.setItem("theme", "light");
    }
});

