// Mobile menu: this code only opens and closes the menu on small screens.
const menuButton = document.getElementById("menuButton");
const navMenu = document.getElementById("navMenu");

menuButton.addEventListener("click", function () {
  navMenu.classList.toggle("show");
});

// Close the mobile menu after the user chooses a link.
const navigationLinks = document.querySelectorAll(".nav a");

navigationLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    navMenu.classList.remove("show");
  });
});
