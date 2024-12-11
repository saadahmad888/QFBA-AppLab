
  // for slick slider in hero section
  $(document).ready(function () {
    $('.pages-list').slick({
        slidesToShow: 4, // Number of items visible on large screens
        slidesToScroll: 1, // Number of items to scroll on arrow click
        infinite: true, // Enable infinite scrolling
        arrows: true, // Display navigation arrows
        prevArrow: $('.prev-arrow'),
        nextArrow: $('.next-arrow'),
        responsive: [
            {
                breakpoint: 1024, // Medium screens (e.g., tablets)
                settings: {
                    slidesToShow: 3, // Show 3 items
                }
            },
            {
                breakpoint: 768, // Small screens (e.g., landscape phones)
                settings: {
                    slidesToShow: 2, // Show 2 items
                }
            },
            {
                breakpoint: 576, // Extra small screens (e.g., portrait phones)
                settings: {
                    slidesToShow: 1, // Show 1 item
                }
            }
        ]
    });
});



// js for couting section
document.addEventListener("DOMContentLoaded", () => {
  const countingElements = document.querySelectorAll(".counting-content h3");

  countingElements.forEach((element) => {
      const originalText = element.textContent.trim(); 
      const digits = [...originalText]; 
      let index = 0;

      setInterval(() => {
          element.textContent = digits.slice(0, index + 1).join("");

          if (index === digits.length - 1) {
              setTimeout(() => {
                  element.textContent = digits.slice(0, -1 - (digits.length - 1 - index)).join("");
                  index = (index + 1) % digits.length; 
              }, 800); 
          } else {
              index = (index + 1) % digits.length; 
          }
      }, 800);
  });
});

//features images scrolling bar
document.addEventListener("DOMContentLoaded", () => {
  const wrapper = document.querySelector(".cards-wrapper");
  const scrollbar = document.querySelector(".slider-border .scrollbar");
  const sliderBorder = document.querySelector(".slider-border");

  wrapper.addEventListener("scroll", () => {
      const maxScrollLeft = wrapper.scrollWidth - wrapper.clientWidth; 
      const scrollPosition = wrapper.scrollLeft; 
      const sliderBorderWidth = sliderBorder.offsetWidth; 

      const maxTranslate = sliderBorderWidth - 185; 
      const translateX = (scrollPosition / maxScrollLeft) * maxTranslate;

      scrollbar.style.transform = `translateX(${translateX}px)`;
  });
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