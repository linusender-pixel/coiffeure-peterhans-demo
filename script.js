const header = document.querySelector(".header");
const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");
const appointmentButton = document.getElementById("appointmentButton");
const appointmentNote = document.getElementById("appointmentNote");

menuButton.addEventListener("click", function () {
  navLinks.classList.toggle("active");
});

navLinks.addEventListener("click", function () {
  navLinks.classList.remove("active");
});

window.addEventListener("scroll", function () {
  if (window.scrollY > 20) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

appointmentButton.addEventListener("click", function () {
  appointmentNote.textContent = "Bitte telefonisch oder per E-Mail einen Termin vereinbaren.";
});
