// for slick slider in hero section
// const isRTL = document.documentElement.getAttribute('dir') === 'rtl';

// const sliderFor = $(".slider-for");
// const sliderNav = $(".slider-nav");


// const origFor = sliderFor.children().length;
// const origNav = sliderNav.children().length;
// const orig = Math.min(origFor || 0, origNav || 0);


// const targetNav = Math.max(5, Math.ceil(Math.max(orig, 1) / 4) * 4);
// const targetFor = targetNav;

// function padClones($container, target) {
//   if ($container.children().length >= target) return;
//   const $base = $container.children().clone(true, true);

//   while ($container.children().length < target) {

//     $base.each(function () {
//       $container.append($(this).clone(true, true));
//       if ($container.children().length >= target) return false;
//     });
//   }
// }

// if (orig > 0) {
//   padClones(sliderFor, targetFor);
//   padClones(sliderNav, targetNav);
// }


// const autoplaySpeed = 3000;
// const progressBar = $('<div class="progress"></div>');
// $(".progress-bar").empty().append(progressBar);
// function startProgress() {
//   progressBar.css({ transition: "none", width: "0%" });
//   void progressBar[0].offsetWidth;
//   progressBar.css({ transition: `width ${autoplaySpeed}ms linear`, width: "100%" });
// }


// sliderFor.on("init", () => startProgress());
// sliderFor.slick({
//   rtl: isRTL,
//   slidesToShow: 1,
//   slidesToScroll: 1,
//   arrows: false,
//   fade: true,
//   autoplay: true,
//   autoplaySpeed,
//   speed: 1000,
//   infinite: true,
//   pauseOnHover: false,
//   asNavFor: sliderNav,
// });

// sliderFor.on("beforeChange", () => {
//   progressBar.css({ transition: "none", width: "0%" });
//   void progressBar[0].offsetWidth;
// });
// sliderFor.on("afterChange", () => startProgress());


// function updateNavVisibleClasses() {
//   if (!sliderNav.hasClass('slick-initialized')) return;
//   const $slides = sliderNav.find(".slick-slide");
//   $slides.removeClass("first-visible last-visible");
//   const $visible = sliderNav.find(".slick-slide.slick-active");
//   $visible.first().addClass("first-visible");
//   $visible.last().addClass("last-visible");
// }

// sliderNav.on("init", updateNavVisibleClasses);
// sliderNav.on("afterChange", updateNavVisibleClasses);

// sliderNav.slick({
//   rtl: isRTL,
//   slidesToShow: 4,
//   slidesToScroll: 1,
//   arrows: true,
//   dots: false,
//   infinite: true,
//   pauseOnHover: false,
//   focusOnSelect: true,
//   responsive: [
//     { breakpoint: 1512, settings: { slidesToShow: 3 } },
//     { breakpoint: 1100, settings: { slidesToShow: 2 } },
//     { breakpoint: 745, settings: { slidesToShow: 1 } }
//   ],
//   asNavFor: sliderFor,
// });

// --- old code ---
// const isRTL = document.documentElement.getAttribute('dir') === 'rtl';
// const autoplaySpeed = 3000;

// const $progressBar = $('<div class="progress"></div>');
// $(".progress-bar").empty().append($progressBar);

// function startProgress() {
//   $progressBar.css({ transition: "none", width: "0%" });
//   void $progressBar[0].offsetWidth; // force reflow
//   $progressBar.css({ transition: `width ${autoplaySpeed}ms linear`, width: "100%" });
// }

// // MAIN SLIDER
// const $sliderFor = $(".slider-for").on("init", startProgress);
// $sliderFor.slick({
//   rtl: isRTL,
//   slidesToShow: 1,
//   slidesToScroll: 1,
//   arrows: false,
//   fade: true,
//   autoplay: true,
//   autoplaySpeed,
//   speed: 1000,
//   infinite: true,
//   pauseOnHover: false,
//   asNavFor: ".slider-nav"
// }).on("beforeChange", () => {
//   $progressBar.css({ transition: "none", width: "0%" });
//   void $progressBar[0].offsetWidth;
// }).on("afterChange", startProgress);

// // NAV SLIDER
// const $sliderNav = $(".slider-nav");
// function updateNavVisibleClasses() {
//   const $slides = $sliderNav.find(".slick-slide");
//   $slides.removeClass("first-visible last-visible");
//   const $visible = $sliderNav.find(".slick-slide.slick-active");
//   $visible.first().addClass("first-visible");
//   $visible.last().addClass("last-visible");
// }
// $sliderNav.on("init afterChange", updateNavVisibleClasses);

// $sliderNav.slick({
//   rtl: isRTL,
//   slidesToShow: 4,
//   slidesToScroll: 1,
//   arrows: true,
//   dots: false,
//   infinite: true,
//   pauseOnHover: false,
//   focusOnSelect: true,
//   asNavFor: ".slider-for",
//   responsive: [
//     { breakpoint: 1512, settings: { slidesToShow: 3 } },
//     { breakpoint: 1100, settings: { slidesToShow: 2 } },
//     { breakpoint: 745, settings: { slidesToShow: 1 } }
//   ]
// });

// --- old code end ---

// --- new code ---

(function () {
  const isRTL = document.documentElement.getAttribute('dir') === 'rtl';
  const autoplaySpeed = 3000;

  const $barHost = $(".progress-bar");
  if ($barHost.length && !$barHost.data("wired")) {
    $barHost.data("wired", true).empty().append('<div class="progress"></div>');
  }
  const $progressBar = $barHost.find(".progress");

  function startProgress() {
    if (!$progressBar.length) return;

    const isSmall = window.matchMedia("(max-width: 991.98px)").matches;
    if (!isSmall) {
      $progressBar.css({ transition: "none", width: "0%" });
      return;
    }

    $progressBar.css({ transition: "none", width: "0%" });
    void $progressBar[0].offsetWidth;
    $progressBar.css({ transition: `width ${autoplaySpeed}ms linear`, width: "100%" });
  }

  const $sliderNav = $(".slider-nav");
  const $sliderFor = $(".slider-for");

  if (!$sliderNav.length || !$sliderFor.length) return;

  if ($sliderNav.hasClass("slick-initialized")) $sliderNav.slick("unslick");
  if ($sliderFor.hasClass("slick-initialized")) $sliderFor.slick("unslick");

  // NAV
  $sliderNav.slick({
    rtl: isRTL,
    mobileFirst: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    dots: false,
    infinite: false,
    pauseOnHover: false,
    focusOnSelect: true,
    asNavFor: ".slider-for",
    draggable: false, swipe: false, touchMove: false, swipeToSlide: false,
    accessibility: true,
    initialSlide: 0,
    responsive: [
      { breakpoint: 745, settings: { slidesToShow: 2 } },
      { breakpoint: 992, settings: { slidesToShow: 3 } },
      { breakpoint: 1200, settings: { slidesToShow: 4 } }
    ]
  });

  $sliderNav.on("click", ".slick-slide a, .slick-slide button", function (e) {
    e.preventDefault();
    e.stopPropagation();
    $(this).closest(".slick-slide").trigger("click");
  });

  // MAIN
  $sliderFor.on("init", startProgress);
  $sliderFor.slick({
    rtl: isRTL,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    fade: true,
    autoplay: false,
    autoplaySpeed,
    speed: 1000,
    infinite: true,
    pauseOnHover: false,
    draggable: false, swipe: false, touchMove: false, swipeToSlide: false,
    waitForAnimate: false,
    initialSlide: 0,
    asNavFor: ".slider-nav",
    responsive: [
      { breakpoint: 992, settings: { autoplay: true, slidesToShow: 1, slidesToScroll: 1 } }
    ]
  })
    .on("beforeChange", () => {
      if ($progressBar.length) {
        $progressBar.css({ transition: "none", width: "0%" });
        void $progressBar[0].offsetWidth;
      }
    })
    .on("afterChange", function (_e, slick, current) {
      startProgress();


      if ($sliderNav.hasClass("slick-initialized")) {
        $sliderNav.slick('slickGoTo', current, true);
      }


      const $nav = $sliderNav;
      $nav.find(".slick-slide").removeClass("slick-current-custom");
      $nav.find(`.slick-slide[data-slick-index="${current}"]`).addClass("slick-current-custom");

      const $slides = $nav.find(".slick-slide");
      $slides.removeClass("first-visible last-visible");
      const $visible = $nav.find(".slick-slide.slick-active");
      $visible.first().addClass("first-visible");
      $visible.last().addClass("last-visible");
    });

  $sliderNav.on("click", ".slick-slide", function () {
    const idx = parseInt($(this).attr("data-slick-index"), 10);
    if (Number.isFinite(idx)) {
      $sliderFor.slick("slickGoTo", idx);
    }
  });

  window.addEventListener("load", function () {
    if ($sliderFor.hasClass("slick-initialized")) $sliderFor.slick("setPosition");
    if ($sliderNav.hasClass("slick-initialized")) {
      $sliderNav.slick("setPosition").slick("resize");
      if (window.matchMedia("(max-width: 744px)").matches) {
        $sliderNav.slick('slickSetOption', 'slidesToShow', 1, true);
        $sliderNav.slick("setPosition");
      }
    }
  });

  let t;
  window.addEventListener("resize", rebalance, { passive: true });
  window.addEventListener("orientationchange", rebalance, { passive: true });
  function rebalance() {
    clearTimeout(t);
    t = setTimeout(() => {
      if ($sliderNav.hasClass("slick-initialized")) {
        $sliderNav.slick("resize");
        if (window.matchMedia("(max-width: 744px)").matches) {
          $sliderNav.slick('slickSetOption', 'slidesToShow', 1, true);
        }
        $sliderNav.slick("setPosition");
      }
      if ($sliderFor.hasClass("slick-initialized")) {
        $sliderFor.slick("setPosition");
      }
    }, 120);
  }
})();


// --- new code end ---




// js for couting section
$(document).ready(function () {
  function animateCounter(element, targetCount, duration) {
    const startCount = 0;
    const increment = Math.ceil(targetCount / (duration / 50)); // Update every 50ms
    let currentCount = startCount;

    const counterInterval = setInterval(() => {
      currentCount += increment;
      if (currentCount >= targetCount) {
        clearInterval(counterInterval);
        currentCount = targetCount;
        element.text(currentCount + " +"); // Add the "+" after completion
      } else {
        element.text(currentCount); // Update without the "+"
      }
    }, 50);
  }

  // Function to check if an element is in the viewport
  function isInViewport(element) {
    const elementTop = element.offset().top;
    const elementBottom = elementTop + element.outerHeight();
    const viewportTop = $(window).scrollTop();
    const viewportBottom = viewportTop + $(window).height();
    return elementBottom > viewportTop && elementTop < viewportBottom;
  }

  let animationTriggered = false; // Prevent multiple animations

  $(window).on("scroll", function () {
    if (!animationTriggered) {
      const countingWrapper = $(".counting-wrapper");

      if (isInViewport(countingWrapper)) {
        animationTriggered = true; // Ensure animation runs only once

        $(".counting-content h3").each(function () {
          const element = $(this);
          const targetCount = parseInt(element.data("count"), 10);
          animateCounter(element, targetCount, 2000); // Duration: 2000ms
        });
      }
    }
  });
});

let progressCircle = document.querySelector(".progress-circle-bar");
let circlebtn = document.querySelector(".circle-btn .next-N");
let circlebtnNegative = document.querySelector(".circle-btn .prev-N");
let slideNum = document.querySelector(".circle-btn .counter span");

let radius = progressCircle.r.baseVal.value;

let circumference = radius * 2 * Math.PI;

progressCircle.style.strokeDasharray = circumference;
let a = 0;
//  0 - 100
setProgress(a);
let numberslide = Number(slideNum.textContent);

circlebtnNegative.addEventListener("click", function () {
  a += 10; // Increment l by 10

  if (a == 110) {
    a = 0;
  }
  setProgress(a); // Update progress with the incremented value
  if (a > 0) {
    circlebtn.classList.remove("disabled");
    numberslide = numberslide + 1;
    if (numberslide <= 9) {
      slideNum.textContent = `0${numberslide}`;
    } else if (numberslide == 10) {
      slideNum.textContent = `${numberslide}`;
      numberslide = 0;
    } else if (numberslide == 11) {
      console.log(numberslide);
      numberslide = 0;
      slideNum.textContent = `${numberslide}`;
    } else {
    }
  } else {
    circlebtn.classList.add("disabled");
  }
});
circlebtn.addEventListener("click", function () {
  if (a > 0) {
    a -= 10; // deccrement a by 10
    numberslide = numberslide - 1;
    if (numberslide <= 9) {
      slideNum.textContent = `0${numberslide}`;
    } else if (numberslide == 10) {
      slideNum.textContent = `${numberslide}`;
      // numberslide = 0;
    } else if (numberslide == 11) {
      console.log(numberslide);
      numberslide = 0;
      slideNum.textContent = `${numberslide}`;
    } else {
    }
  }

  if (a == 0) {
    circlebtn.classList.add("disabled");
    // circlebtn.classList.add("disabled");
    a = 0;
    // Update progress with the incremented value
    setProgress(a);
  } else {
    setProgress(a);
  }
});

function setProgress(percent) {
  progressCircle.style.strokeDashoffset = -(
    circumference -
    (percent / 100) * circumference
  );
}

$(document).ready(function () {
  var $slider = $(".slider");
  var $progressBar = $(".progress");
  var $progressBarLabel = $(".slider__label");

  $slider.on("beforeChange", function (event, slick, currentSlide, nextSlide) {
    var calc = (nextSlide / (slick.slideCount - 1)) * 100;

    $progressBar
      .css("background-size", calc + "% 100%")
      .attr("aria-valuenow", calc);

    $progressBarLabel.text(calc + "% completed");
  });

  $slider.slick({
    rtl: isRTL,
    slidesToShow: 4.5,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    speed: 400,
    infinite: true,
    responsive: [
      {
        breakpoint: 1800,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 1600,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 1100,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  });
});

//national-development section circle slider

// Core
function initCarousel(options) {
  function CustomCarousel(options) {
    this.init(options);
    this.addListeners();
    return this;
  }

  CustomCarousel.prototype.setSlide = function (slideN) {
    const totalSlides = this.slidesN;
    const forwardButton = this.node.querySelector(
      ".circle-btn span:nth-child(2)"
    );
    const backwardButton = this.node.querySelector(
      ".circle-btn span:nth-child(3)"
    );

    this.slides[this.activeN].classList.remove("active");
    if (this.dots[this.activeN])
      this.dots[this.activeN].classList.remove("active");

    this.prevN = this.activeN;
    this.activeN = slideN;
    if (this.activeN < 0) this.activeN = totalSlides - 1;
    else if (this.activeN >= totalSlides) this.activeN = 0;

    this.slides[this.activeN].classList.add("active");
    if (this.dots[this.activeN])
      this.dots[this.activeN].classList.add("active");

    const currentSlideNumber = this.activeN + 1;
    const nextSlideNumber = ((this.activeN + 1) % totalSlides) + 1;
    const prevSlideNumber = ((this.activeN - 1 + totalSlides) % totalSlides) + 1;

    forwardButton.textContent = nextSlideNumber.toString().padStart(2, "0");
    backwardButton.textContent = prevSlideNumber.toString().padStart(2, "0");

    this.rotate();
    this.updateProgressBar(); // <- 🔥 Add this line
  };

  CustomCarousel.prototype.init = function (options) {
    this.node = options.node;
    this.node.slider = this;
    this.slides = this.node.querySelector(".slides-N").children;
    this.slidesN = this.slides.length;
    this.pagination = this.node.querySelector(".pagination-N");
    this.pagTransf = "translate( -50%, -50% )";
    this.dots = this.pagination.children;
    this.dotsN = this.dots.length;
    this.step = -360 / this.dotsN;
    this.angle = -90;
    this.next = this.node.querySelector(".next-N");
    this.prev = this.node.querySelector(".prev-N");
    this.activeN = options.activeN || 0;
    this.prevN = this.activeN;
    this.speed = options.speed || 300;
    this.autoplay = false;
    this.autoplayId = null;

    this.setSlide(this.activeN);
    this.arrangeDots();
    this.pagination.style.transitionDuration = this.speed + "ms";
    if (this.autoplay) this.startAutoplay();
  };

  CustomCarousel.prototype.addListeners = function () {
    var slider = this;

    if (this.next) {
      this.next.addEventListener("click", function () {
        slider.setSlide(slider.activeN + 1);
      });
    }

    if (this.prev) {
      this.prev.addEventListener("click", function () {
        slider.setSlide(slider.activeN - 1);
      });
    }

    for (var i = 0; i < this.dots.length; i++) {
      this.dots[i].addEventListener(
        "click",
        (function (i) {
          return function () {
            slider.setSlide(i);
          };
        })(i)
      );
    }

    if (this.autoplay) {
      this.node.addEventListener("mouseenter", function () {
        slider.stopAutoplay();
      });

      this.node.addEventListener("mouseleave", function () {
        slider.startAutoplay();
      });
    }
  };

  CustomCarousel.prototype.setSlide = function (slideN) {
    this.slides[this.activeN].classList.remove("active");
    if (this.dots[this.activeN])
      this.dots[this.activeN].classList.remove("active");

    this.prevN = this.activeN;
    this.activeN = slideN;
    if (this.activeN < 0) this.activeN = this.slidesN - 1;
    else if (this.activeN >= this.slidesN) this.activeN = 0;

    this.slides[this.activeN].classList.toggle("active");
    if (this.dots[this.activeN])
      this.dots[this.activeN].classList.toggle("active");

    this.rotate();
  };

  CustomCarousel.prototype.rotate = function () {
    if (this.activeN < this.dotsN) {
      this.angle += (function (dots, next, prev, step) {
        var inc,
          half = dots / 2;
        if (prev > dots) prev = dots - 1;
        if (Math.abs((inc = next - prev)) <= half) return step * inc;
        if (Math.abs((inc = next - prev + dots)) <= half) return step * inc;
        if (Math.abs((inc = next - prev - dots)) <= half) return step * inc;
      })(this.dotsN, this.activeN, this.prevN, this.step);

      this.pagination.style.transform =
        this.pagTransf + "rotate(" + this.angle + "deg)";
    }
  };

  CustomCarousel.prototype.startAutoplay = function () {
    var slider = this;

    this.autoplayId = setInterval(function () {
      slider.setSlide(slider.activeN + 1);
    }, this.autoplay);
  };

  CustomCarousel.prototype.stopAutoplay = function () {
    clearInterval(this.autoplayId);
  };

  CustomCarousel.prototype.arrangeDots = function () {
    for (var i = 0; i < this.dotsN; i++) {
      this.dots[i].style.transform =
        "rotate(" + (360 / this.dotsN) * i + "deg)";
    }
  };

  return new CustomCarousel(options);
}

// Init
var plugins = {
  customCarousel: document.querySelectorAll(".circle-carousel-N"),
};

document.addEventListener("DOMContentLoaded", function () {
  if (plugins.customCarousel.length) {
    for (var i = 0; i < plugins.customCarousel.length; i++) {
      var carousel = initCarousel({
        node: plugins.customCarousel[i],
        speed: plugins.customCarousel[i].getAttribute("data-speed"),
        autoplay: plugins.customCarousel[i].getAttribute("data-autoplay"),
      });
    }
  }
});

//sponser logo
document.addEventListener("DOMContentLoaded", () => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          startSponserAnimation();
        }
      });
    },
    { threshold: 0.5 }
  );

  const aboutQfbaSection = document.querySelector(".about-qfba");
  observer.observe(aboutQfbaSection);

  function startSponserAnimation() {
    const leftLogos = document.querySelectorAll(".sponser-logo.left");
    const rightLogos = document.querySelectorAll(".sponser-logo.right");

    let delay = 0;

    // Repeat animation cycle
    const animateCycle = () => {
      leftLogos.forEach((logo) => {
        setTimeout(() => {
          logo.classList.add("animate-slide-down");
          setTimeout(() => logo.classList.remove("animate-slide-down"), 1500);
        }, delay);
      });

      rightLogos.forEach((logo) => {
        setTimeout(() => {
          logo.classList.add("animate-slide-up");
          setTimeout(() => logo.classList.remove("animate-slide-up"), 1500);
        }, delay);
      });

      delay += 2500;
      setTimeout(animateCycle, 2500);
    };

    animateCycle();
  }
});

$(document).ready(function () {
  let direction = 1; // 1 for forward, -1 for reverse
  let currentIndex = 0;

  const clientSlider = $(".clients-slider");

  clientSlider.slick({
    slidesToShow: 7,
    slidesToScroll: 7,
    speed: 2000,
    autoplay: true,

    responsive: [
      // {
      //   breakpoint: 1800,
      //   settings: {
      //     slidesToShow: 6,
      //     slidesToScroll: 6,
      //   },
      // },
      {
        breakpoint: 1600,
        settings: {
          slidesToShow: 6,
          slidesToScroll: 6,
        },
      },

      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 5,
          slidesToScroll: 5,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 4,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          dots: true,
        },
      },
      {
        breakpoint: 380,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          dots: true,
        },
      },
    ],
  });

  var swiper = new Swiper(".swiper-container", {
    slidesPerView: 4.5,
    scrollbar: {
      el: ".swiper-scrollbar",
      hide: false,
      draggable: true,
    },
    // Responsive breakpoints
    breakpoints: {
      1740: {
        slidesPerView: 4,
      },
      1601: {
        slidesPerView: 3.5,
      },
      1451: {
        slidesPerView: 4,
      },
      1200: {
        slidesPerView: 2.5,
      },
      991: {
        slidesPerView: 2.4,
      },
      930: {
        slidesPerView: 2.3,
      },
      900: {
        slidesPerView: 2.2,
      },
      831: {
        slidesPerView: 2.1,
      },
      793: {
        slidesPerView: 2,
      },
      742: {
        slidesPerView: 1.5,
      },
      641: {
        slidesPerView: 2,
      },
      557: {
        slidesPerView: 1.4,
      },
      520: {
        slidesPerView: 1.2,
      },
      446: {
        slidesPerView: 1,
      },
    },
  });

  function autoplayAlternate() {
    const totalSlides = clientSlider.slick("getSlick").slideCount;

    // Move to the next slide based on direction
    currentIndex += direction;

    // Reverse direction if at the last or first slide
    if (currentIndex === totalSlides - 1 || currentIndex === 0) {
      direction *= -1;
    }

    // Go to the calculated slide
    clientSlider.slick("slickGoTo", currentIndex);
  }

  // Set up an interval for autoplay
  if ($(window).width() >= 1200) {
    setInterval(autoplayAlternate, 500); // Adjust the interval speed as needed
  }
});

const circularSlider = document.querySelector(
  ".container-N .pagination-N .item-N .dot-N"
);
const sliderActive = document.querySelector(
  ".container-N .pagination-N .item-N.active .dot-N"
);

circularSlider.classList.add("disabled");

console.log();

circularSlider.addEventListener("click", function (e) {
  e.preventDefault();
  console.log(sliderActive);
});

$(document).ready(function () {
  let direction = 1; // 1 for forward, -1 for reverse
  let currentIndex = 0;

  let uniSlider = $(".uni-slider");

  uniSlider.slick({
    rtl: isRTL,
    slidesToShow: 3,
    slidesToScroll: 3,
    speed: 2000,
    autoplay: true,
    responsive: [
      {
        breakpoint: 650,
        settings: {
          slidesToShow: 1.8,
          slidesToScroll: 1,
          dots: true,
        },
      },
      {
        breakpoint: 400,
        settings: {
          slidesToShow: 1.8,
          slidesToScroll: 1,
          dots: true,
        },
      },
    ],
  });

  function autoplayAlternate() {
    const totalSlides = uniSlider.slick("getSlick").slideCount;

    // Move to the next slide based on direction
    currentIndex += direction;

    // Reverse direction if at the last or first slide
    if (currentIndex === totalSlides - 1 || currentIndex === 0) {
      direction *= -1;
    }

    // Go to the calculated slide
    uniSlider.slick("slickGoTo", currentIndex);
  }

  // Set up an interval for autoplay
  if ($(window).width() >= 1200) {
    setInterval(autoplayAlternate, 1000); // Adjust the interval speed as needed
  }

  var sliderpartner = $(".sponser-logo-wrapper .myPartnerabout");
  sliderpartner.slick({
    vertical: true,
    // rtl: isRTL,
    slidesToShow: 3,
    slidesToScroll: 3,
    infinite: true,
    autoplay: true,
    speed: 3000,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          vertical: false,
        },
      },
      {
        breakpoint: 480,
        settings: {
          vertical: false,
          slidesToShow: 2,
          rtl: isRTL,
        },
      },
    ],
  });

  var sliderAcademic = $(".academicabout");
  sliderAcademic.slick({
    vertical: true,
    // rtl: isRTL,
    slidesToShow: 3,
    slidesToScroll: 3,
    infinite: true,
    autoplay: true,
    speed: 3000,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          vertical: false,
        },
      },
      {
        breakpoint: 480,
        settings: {
          vertical: false,
          slidesToShow: 2,
          rtl: isRTL,
        },
      },
    ],
  });

  let isReversed = false; // Flag to track direction
  let counter = 0; // Counter to track slide changes
  const numberOfSlides = sliderAcademic.slick("getSlick").slideCount; // Total number of slides

  // Function to move sliders
  const moveSliders = () => {
    if (!isReversed) {
      sliderpartner.slick("slickNext"); // Move down
      sliderAcademic.slick("slickPrev"); // Move up
    } else {
      sliderpartner.slick("slickPrev"); // Move up
      sliderAcademic.slick("slickNext"); // Move down
    }

    counter++; // Increment the counter

    // Reverse direction after 9 slides
    if (counter === numberOfSlides) {
      isReversed = !isReversed; // Toggle direction
      counter = 0; // Reset counter
    }
  };

  // Set interval to autoplay sliders
  setInterval(moveSliders, 2000);
});


//common slider
$(document).ready(function () {
  $(".common-slider").slick({
    rtl: isRTL,
    slidesToShow: 1,
    slidesToScroll: 1,
    dots: false,
    infinite: true,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 641,
        settings: {
          // slidesToShow: 2,
          dots: true,
          arrows: false,
        },
      },
    ],
  });
});

(function () {
  function movePrimaryBtn() {
    const wrapper = document.querySelector(".custom-program-wrapper .custom-programs");
    if (!wrapper) return;

    const btn = wrapper.querySelector(".primary-btn");
    const figure = wrapper.querySelector("figure");

    if (!btn || !figure) return;

    if (window.innerWidth < 576) {
      if (figure.nextElementSibling !== btn) {
        figure.insertAdjacentElement("afterend", btn);
      }
    } else {
      const content = wrapper.querySelector(".custom-programs-content");
      if (content && !content.contains(btn)) {
        content.appendChild(btn);
      }
    }
  }

  function moveAboutImg() {
    const wrapper = document.querySelector(".about-qfba");
    if (!wrapper) return;

    const aboutImg = wrapper.querySelector(".about-img");
    const aboutContent = wrapper.querySelector(".about-content");
    const h3 = aboutContent ? aboutContent.querySelector("h3") : null;

    if (!aboutImg || !aboutContent || !h3) return;

    if (window.innerWidth < 1200) {
      if (h3.nextElementSibling !== aboutImg) {
        h3.insertAdjacentElement("afterend", aboutImg);
      }
    } else {
      // put image back before content if screen larger
      if (aboutContent.nextElementSibling !== aboutImg) {
        aboutContent.insertAdjacentElement("afterend", aboutImg);
      }
    }
  }

  function handleResize() {
    movePrimaryBtn();
    moveAboutImg();
  }

  document.addEventListener("DOMContentLoaded", handleResize);
  window.addEventListener("resize", handleResize);

})();
