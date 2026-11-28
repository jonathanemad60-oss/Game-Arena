// Games carousel
var carousel = document.getElementById("games-carousel");
var prevBtn = document.getElementById("prev-game");
var nextBtn = document.getElementById("next-game");
var items = document.querySelectorAll(".game-item");
var index = 0;
var total = items.length;
var visible = 3;
var step = 3;

function slide() {
  carousel.style.transform = "translateX(" + -index * items[0].offsetWidth + "px)";
}

nextBtn.addEventListener("click", function () {
  if (index + step < total - visible + 1) {
    index += step;
  } else if (index < total - visible) {
    index = total - visible;
  } else {
    index = 0;
  }
  slide();
});

prevBtn.addEventListener("click", function () {
  if (index - step >= 0) {
    index -= step;
  } else if (index > 0) {
    index = 0;
  } else {
    index = total - visible;
  }
  slide();
});

window.addEventListener("resize", slide);

// Active link on scroll
var navLinks = document.querySelectorAll("header nav a[href^='#']");
var sections = document.querySelectorAll("section[id]");

function setActive() {
  var current = "";
  var position = window.scrollY + 100;
  for (var i = 0; i < sections.length; i++) {
    var top = sections[i].offsetTop;
    if (position >= top && position < top + sections[i].offsetHeight) {
      current = sections[i].id;
    }
  }
  for (var j = 0; j < navLinks.length; j++) {
    navLinks[j].classList.remove("active-link");
    if (navLinks[j].getAttribute("href") === "#" + current) {
      navLinks[j].classList.add("active-link");
    }
  }
}

window.addEventListener("scroll", setActive);
setActive();

// Mobile menu
var menuBtn = document.getElementById("mobile-menu-btn");
var menu = document.getElementById("mobile-menu");
var menuIcon = menuBtn.querySelector("i");
var mobileLinks = document.querySelectorAll(".mobile-nav-link");

function closeMenu() {
  menu.classList.add("d-none");
  menuIcon.classList.remove("fa-xmark");
  menuIcon.classList.add("fa-bars");
}

menuBtn.addEventListener("click", function () {
  menu.classList.toggle("d-none");
  if (menu.classList.contains("d-none")) {
    menuIcon.classList.remove("fa-xmark");
    menuIcon.classList.add("fa-bars");
  } else {
    menuIcon.classList.remove("fa-bars");
    menuIcon.classList.add("fa-xmark");
  }
});

for (var k = 0; k < mobileLinks.length; k++) {
  mobileLinks[k].addEventListener("click", closeMenu);
}

document.addEventListener("click", function (e) {
  if (!menu.contains(e.target) && !menuBtn.contains(e.target) && !menu.classList.contains("d-none")) {
    closeMenu();
  }
});
