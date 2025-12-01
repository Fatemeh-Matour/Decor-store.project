//موبایل منو و اسلایدر ساده

document.addEventListener("DOMContentLoaded", function () {
  //mobile menu toggle

  const hamburger = document.getElementById("hamburger");
  const mainNav = document.getElementById("mainNav");
  hamburger.addEventListener("click", () => {
    mainNav.classList.toggle("open");
  });
  //جاوااسکریپت خیلی کم برای حرکت اسکرول
  const track = document.querySelector(".carousel-track");
  const prev = document.querySelector("[data-action=prev]");
  const next = document.querySelector("[data-action=next]");

  if (track) {
    // اندازه اسکرول در هر کلیلک
    const step = 250;
    prev.addEventListener("click", () => {
      track.scrollBy({ left: -step, behavior: "smooth" });
    });
    next.addEventListener("click", () => {
      track.scrollBy({ left: step, behavior: "smooth" });
    });
  }
});

// shop.html صفحه
const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".products-grid.product-card");
if (filterButtons.length) {
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.dataset.filter;

      productCards.forEach((card) => {
        if ((cat === "all", card.dataset.cat === cat)) {
          card.classList.remove("hide");
        } else {
          card.classList.add("hide");
        }
      });
    });
  });
}

// contact.html صفحه

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formMessage.textContent = "پیام شما با موفقیت ارسال شد.";
    contactForm.reset();
  });
}
