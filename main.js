const menuIcon = document.querySelector("#menu-icon");
const menuNone = document.querySelector("#menu-none");
const logo = document.querySelector("#logo");
const lightboxOverlay = document.querySelector("#lightbox-overlay");
const closeBtnLogo = document.querySelector("#close-btn");
const landingSection = document.querySelector("#landingSection");

logo.addEventListener("click", () => {
  lightboxOverlay.classList.add("show");
});
closeBtnLogo.addEventListener("click", () => {
  lightboxOverlay.classList.remove("show");
});
lightboxOverlay.addEventListener("click", (e) => {
  console.log(e.target);
  if (e.target !== logo) {
    lightboxOverlay.classList.remove("show");
  }
});
menuIcon.addEventListener("click", () => {
  if (menuNone.classList.contains("menu-none")) {
    menuNone.classList.remove("menu-none");
  } else {
    menuNone.classList.add("menu-none");
  }
});

landingSection.addEventListener("click", (e) => {
  if (e.target == landingSection) {

    menuNone.classList.add('menu-none')

  } else {
    console.log(e.target);
  }
});
