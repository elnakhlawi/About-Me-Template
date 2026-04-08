const menuIcon = document.querySelector("#menu-icon");
const menuNone = document.querySelector("#menu-none");

menuIcon.addEventListener("click", () => {
  if (menuNone.classList.contains("menu-none")) {
    menuNone.classList.remove("menu-none");
  } else {
    menuNone.classList.add("menu-none");
  }
});
