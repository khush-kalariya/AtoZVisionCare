// import initSlider from "./slider";

// document.addEventListener("DOMContentLoaded", function () {
//   initSlider();
// });

window.addEventListener("scroll", function () {
  const header = document.getElementById("mainHeader");

  if (window.scrollY > 50) {
    header.classList.add("fixed-header");
  } else {
    header.classList.remove("fixed-header");
  }
});



const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

document.addEventListener("DOMContentLoaded", () => {
  document.body.style.overflow = "";
  navMenu.classList.add("hidden");
});

menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("hidden");

  if (window.innerWidth <= 1024) {
    if (!navMenu.classList.contains("hidden")) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }
});


