// ---------- ۱) اسلایدر بالای صفحه (Featured) ----------
const featuredEl = document.querySelector(".featured__slider");

if (featuredEl) {
  new Swiper(featuredEl, {
    loop: true,
    speed: 700,
    grabCursor: true,
    pagination: {
      el: ".featured .swiper-pagination",
      clickable: true,
    },
  });
}

// ---------- ۲) اسلایدر Bestselling Books ----------
const bestEl = document.querySelector(".bestsellers__slider");

if (bestEl) {
  new Swiper(bestEl, {
    slidesPerView: 1, // موبایل: ۱ کارت
    speed: 500,
    grabCursor: true,
    navigation: {
      prevEl: ".bestsellers__arrow--prev",
      nextEl: ".bestsellers__arrow--next",
    },
    pagination: {
      el: ".bestsellers .swiper-pagination",
      clickable: true,
    },
    // از این عرض به بعد این تعداد کارت نشون بده
    breakpoints: {
      640: { slidesPerView: 2 },
      768: { slidesPerView: 3 },
      1024: { slidesPerView: 4 },
      1280: { slidesPerView: 5 },
    },
  });
}

// ---------- ۳) تب‌های New Releases ----------
const tabs = document.querySelectorAll(".tabs__btn");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("is-active"));
    tab.classList.add("is-active");
  });
});

// ---------- ۴) اسلایدر Biographies Books ----------
const bioEl = document.querySelector(".biographies__slider");

if (bioEl) {
  new Swiper(bioEl, {
    slidesPerView: 1, // موبایل: ۱ کارت
    speed: 500,
    grabCursor: true,
    pagination: {
      el: ".biographies .swiper-pagination",
      clickable: true,
    },
    breakpoints: {
      640: { slidesPerView: 2 },
      1024: { slidesPerView: 3 },
    },
  });
}

// ---------- ۵) اسلایدر Favorite Authors ----------
const authorsEl = document.querySelector(".authors__slider");

if (authorsEl) {
  new Swiper(authorsEl, {
    slidesPerView: 1, // موبایل: ۱ نفر
    speed: 500,
    grabCursor: true,
    navigation: {
      prevEl: ".authors__arrow--prev",
      nextEl: ".authors__arrow--next",
    },
    breakpoints: {
      640: { slidesPerView: 3 },
      768: { slidesPerView: 4 },
      1024: { slidesPerView: 5 },
    },
  });
}
