console.log("Stag JavaScript is running!");


const themeToggle = document.querySelector(".theme-toggle");
themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark")
});

