const menuButton = document.querySelector("#menu-button");
const navList = document.querySelector("#nav-list");

menuButton.addEventListener("click", function () {
  navList.classList.toggle("open");
});

const fadeIns = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver(function (entries) {
  for (let i = 0; i < entries.length; i++) {
    if (entries[i].isIntersecting) {
      entries[i].target.classList.add("visible");
    }
  }
});

for (let i = 0; i < fadeIns.length; i++) {
  observer.observe(fadeIns[i]);
}