document.addEventListener("DOMContentLoaded", function () {
  new Swiper(".simpleSwiper", {
    loop: true,
    // autoplay: {
    //   delay: 5000,
    //   disableOnInteraction: false,
    // },
    slidesPerView: 1,
    speed: 2000,
    navigation: {
      nextEl: ".swiper-button-next-custom1",
      prevEl: ".swiper-button-prev-custom2",
    },
  });

  new Swiper(".top-slider-swiper", {
    direction: "horizontal",
    slidesPerView: 1,
    loop: true,
    speed: 1000,
    autoplay: {
      delay: 2500,
      disableOnInteraction: false,
    },
    speed: 800,
  });

  // MySwiper
  new Swiper(".OurVisionServices", {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: false,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      320: { slidesPerView: 1 },
      640: { slidesPerView: 2 },
      768: { slidesPerView: 3 },
      1024: { slidesPerView: 5 },
    },
    autoplay:
      window.innerWidth < 768
        ? {
            speed: 1500,
            delay: 2500, // Adjust autoplay delay as needed
            disableOnInteraction: false,
          }
        : false, // Disable autoplay on larger screens
  });

  // Brand Slide Swiper
  new Swiper(".brand-slide", {
    slidesPerView: 5,
    spaceBetween: 85,
    loop: true,
    autoplay: {
      delay: 1000,
      disableOnInteraction: false,
    },
    allowTouchMove: false,
    speed: 1300,
    breakpoints: {
      320: {
        slidesPerView: 1,
      },
      640: {
        slidesPerView: 2,
        spaceBetween: 10,
      },
      768: { slidesPerView: 3 },
      1024: { slidesPerView: 4 },
      1511: { slidesPerView: 5 },
    },
  });

  // Testimonial Swiper
  // new Swiper(".testimonialSwiper", {
  //   loop: true,
  //   spaceBetween: 40,
  //   slidesPerView: 1.5,
  //   centeredSlides: false,
  //   navigation: {
  //     nextEl: ".swiper-button-next-custom",
  //     prevEl: ".swiper-button-prev-custom",
  //   },

  //   breakpoints: {
  //     1440: { slidesPerView: 1.5 },
  //     1025: { slidesPerView: 1 },
  //     768: { slidesPerView: 1 },
  //     320: { slidesPerView: 1 },
  //   },
  // });

  new Swiper(".testimonialSwiper", {
    loop: true,
    spaceBetween: 40,
    slidesPerView: 1.5,
    centeredSlides: false,
    direction: "horizontal",
    speed: 1200,
    navigation: {
      nextEl: ".swiper-button-next-custom",
      prevEl: ".swiper-button-prev-custom",
    },
    breakpoints: {
      1440: { slidesPerView: 1.5 },
      1025: { slidesPerView: 1 },
      768: { slidesPerView: 1 },
      320: { slidesPerView: 1 },
    },
  });
});
