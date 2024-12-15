
  // for slick slider in hero section
  $(document).ready(function () {
    // Main slider (content display)
    $('.slider-for').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false, // No arrows for main slider
        fade: true, // Fade effect
        asNavFor: '.slider-nav' // Link with navigation slider
    });

    // Navigation slider (thumbnails or navigation dots)
    $('.slider-nav').slick({
        slidesToShow: 4, // Show 4 items at a time
        slidesToScroll: 1,
        infinite: false, // Do not loop items
        dots: false,
        arrows: true,
        focusOnSelect: true,
        asNavFor: '.slider-for',
        responsive: [
          {
            breakpoint: 1440, // Large screens
            settings: {
              slidesToShow: 3,
            },
          },
          {
            breakpoint: 992, // Medium screens
            settings: {
              slidesToShow: 2,
            },
          },
          {
            breakpoint: 576, // Small screens
            settings: {
              slidesToShow: 1,
            },
          },
        ],
      });
      
});



// const ulElement = document.querySelector('ul.slick-dots');

// // Create a new enclosing element
// const enclosingElement = document.createElement('div');

// // Add a class or id to the new enclosing element (optional)
// enclosingElement.classList.add('wrapper');

// // Move the <ul> inside the new enclosing element
// ulElement.parentNode.insertBefore(enclosingElement, ulElement);
// enclosingElement.appendChild(ulElement);



// js for couting section
document.addEventListener("DOMContentLoaded", function () {
    const counters = document.querySelectorAll(".counting-content h3");

    // Function to animate the counter character-by-character
    const animateCounter = (element, fullText) => {
        let currentIndex = 0;
        const updateCounter = () => {
            if (currentIndex <= fullText.length) {
                element.textContent = fullText.substring(0, currentIndex);
                currentIndex++;
                setTimeout(updateCounter, 300); // Adjust the speed of animation
            }
        };
        updateCounter();
    };

    // Intersection Observer to trigger animation on scroll
    const observer = new IntersectionObserver(
        (entries, observerInstance) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    const fullText = target.textContent.trim(); // Get the full text
                    animateCounter(target, fullText);
                    observerInstance.unobserve(target); // Stop observing after animation
                }
            });
        },
        { threshold: 0.5 } // Trigger when 50% of the element is in the viewport
    );

    counters.forEach((counter) => observer.observe(counter));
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