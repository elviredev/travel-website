/*=============== SHOW & CLOSE MENU ===============*/
const navMenu = document.getElementById("nav-menu"),
  navToggle = document.getElementById("nav-toggle"),
  navClose = document.getElementById("nav-close");

/* Show menu */
if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.add("show-menu");
  });
}

/* Hide menu */
if (navClose) {
  navClose.addEventListener("click", () => {
    navMenu.classList.remove("show-menu");
  });
}

/*=============== REMOVE MOBILE MENU ===============*/
const navLink = document.querySelectorAll(".nav__link");

const linkAction = () => {
  const navMenu = document.getElementById("nav-menu");
  // When we click on each nav__link, we remove the show-menu class
  navMenu.classList.remove("show-menu");
};
navLink.forEach((n) => n.addEventListener("click", linkAction));

/*=============== CHANGE HEADER STYLES ===============*/
const scrollHeader = () => {
  const header = document.getElementById("header");
  // Add the .scroll-header class if the bottom scroll of the viewport is greater than 50
  this.scrollY >= 50
    ? header.classList.add("scroll-header")
    : header.classList.remove("scroll-header");
};
window.addEventListener("scroll", scrollHeader);

/*=============== SWIPER TOUR ===============*/
const swiperTour = new Swiper(".tour__swiper", {
  grabCursor: true,
  slidesPerView: "auto",
  loop: true,
  spaceBetween: 16,
  speed: 600,

  breakpoints: {
    1150: {
      slidesPerView: 3,
      spaceBetween: 24,
    },
  },
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
});

/*=============== SHOW SCROLL UP ===============*/
const scrollUp = () => {
  const scrollUp = document.getElementById("scroll-up");
  // Add the .show-scroll class if the bottom scroll of the viewport is greater than 350
  this.scrollY >= 350
    ? scrollUp.classList.add("show-scroll")
    : scrollUp.classList.remove("show-scroll");
};
window.addEventListener("scroll", scrollUp);

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll("section[id]");

// Link the ID of each section (section id="home") to each link (a href="#home")
// and activate the link with the class .active-link
const scrollActive = () => {
  // We get the position by scrolling down
  const scrollY = window.scrollY;

  sections.forEach((section) => {
    const id = section.id, // id of each section
      top = section.offsetTop - 50, // Distance from the top edge
      height = section.offsetHeight, // Element height
      link = document.querySelector(".nav__menu a[href*=" + id + "]"); // id nav link

    if (!link) return;

    link.classList.toggle(
      "active-link",
      scrollY > top && scrollY <= top + height,
    );
  });
};
window.addEventListener("scroll", scrollActive);

/*=============== HOME BACKGROUND CHANGE ===============*/
gsap.registerPlugin(CustomEase);
CustomEase.create("travel", "0.76, 0, 0.24, 1");

const home = document.getElementById("home"),
  homeBg = document.getElementById("home-bg"),
  homeNew = document.getElementById("home-new"),
  homeTitle = document.querySelector(".home__title"),
  homeTags = document.querySelectorAll(".home__tag");

let isAnimating = false;

// Preload the images so the first animation doesn't stutter
homeTags.forEach((tag) => (new Image().src = tag.dataset.img));

// Creates a clip-path circle (position relative to the home)
const getCircle = (radius, x, y) => `circle(${radius}px at ${x}px ${y}px)`;

const changeBackground = (tag) => {
  if (isAnimating || tag.classList.contains("active-tag")) return;
  isAnimating = true;

  // Active tag
  homeTags.forEach((t) => t.classList.remove("active-tag"));
  tag.classList.add("active-tag");

  const homeRect = home.getBoundingClientRect(),
    tagRect = tag.getBoundingClientRect(),
    w = home.offsetWidth,
    h = home.offsetHeight;

  // 1. Small circle on top of the clicked tag
  const tagCircle = getCircle(
    tagRect.height / 2,
    tagRect.left - homeRect.left + tagRect.width / 2,
    tagRect.top - homeRect.top + tagRect.height / 2,
  );

  // 2. Floating circle in the center
  const centerCircle = getCircle(Math.min(w, h) * 0.25, w / 2, h / 2);

  // 3. Circle that covers the whole home (distance to the corner)
  const fullCircle = getCircle(Math.hypot(w / 2, h / 2), w / 2, h / 2);

  homeNew.src = tag.dataset.img;
  gsap.set(homeNew, { visibility: "visible", clipPath: tagCircle });

  const tl = gsap.timeline({
    onComplete: () => {
      // The new image becomes the background
      homeBg.src = tag.dataset.img;
      homeBg
        .decode()
        .catch(() => {})
        .then(() => {
          gsap.set(homeBg, { clearProps: "scale,filter" });
          gsap.set(homeNew, { visibility: "hidden", clearProps: "clipPath" });
          isAnimating = false;
        });
    },
  });

  tl.fromTo(
    homeBg,
    { scale: 1, filter: "brightness(1)" },
    {
      scale: 1.12,
      filter: "brightness(0.5)",
      duration: 1.15,
      ease: "power2.inOut",
    },
    0,
  )
    .fromTo(
      homeNew,
      { clipPath: tagCircle },
      { clipPath: centerCircle, duration: 0.45, ease: "travel" },
      0,
    )
    .to(
      homeTitle,
      { opacity: 0, y: -16, duration: 0.25, ease: "power2.in" },
      0.3,
    )
    .fromTo(
      homeNew,
      { clipPath: centerCircle },
      { clipPath: fullCircle, duration: 0.6, ease: "travel" },
      0.55,
    )
    .to(
      homeTitle,
      { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" },
      0.85,
    );
};

homeTags.forEach((tag) =>
  tag.addEventListener("click", () => changeBackground(tag)),
);
/*=============== GSAP ANIMATION ===============*/
