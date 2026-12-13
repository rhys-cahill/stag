console.log("Stag JavaScript is running!");

const logo = document.querySelector(".logo");
console.log(logo);

const button = document.querySelector(".button");
button.addEventListener("click", function(){
    logo.textContent = "Now we're stagging"
});