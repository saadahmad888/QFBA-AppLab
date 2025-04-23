$(document).ready(function () {
    let direction = 1; // 1 for forward, -1 for reverse
    let currentIndex = 0;
    const rankingSlider = $('.sl-slider');
    const isRTL = document.documentElement.getAttribute('dir') === 'rtl';

    rankingSlider.slick({
        rtl: isRTL,
        slidesToShow: 4,
        slidesToScroll: 1,
        speed: 2000,
        autoplay: true,
        arrows: false,

        responsive: [
            {
                breakpoint: 767,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                },
            },
            {
                breakpoint: 650,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                },
            },
            {
                breakpoint: 440,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    dots: true,
                },
            },
        ],
    });

    function autoplayAlternate() {
        const totalSlides = rankingSlider.slick('getSlick').slideCount;

        // Move to the next slide based on direction
        currentIndex += direction;

        // Reverse direction if at the last or first slide
        if (currentIndex === totalSlides - 1 || currentIndex === 0) {
            direction *= -1;
        }

        // Go to the calculated slide
        rankingSlider.slick('slickGoTo', currentIndex);
    }
    // Set up an interval for autoplay
    if ($(window).width() >= 1200) {
        setInterval(autoplayAlternate, 500); // Adjust the interval speed as needed
    }
})

//campus expendable grid
const boxes = document.querySelectorAll(".campus-ex-grid-item");

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    boxes.forEach((b) => b.classList.remove("active"));
    box.classList.add("active");
  });
});
  
//select 2
$(document).ready(function () {
    // Initialize Certificate Select2
    $('#internship-type').select2({
        placeholder: 'Internship Type',
        allowClear: false,
        minimumResultsForSearch: Infinity,
        dropdownParent: $('.certificate-wrapper'),
    });
  
  
    // Initialize Knowledge Select2
    $('#knowledge-select').select2({
        placeholder: 'Knowledge Area',
        allowClear: false,
        minimumResultsForSearch: Infinity,
        dropdownParent: $('.knowledge-wrapper'),
        closeOnSelect: false,
        templateResult: formatOption,
        templateSelection: formatSelection,
    });
  
    function formatOption(option) {
      if (!option.id) return option.text; // Keep default for placeholders
      return $(`<span><input type="checkbox" class="select2-checkbox"/> ${option.text}</span>`);
      }
  
      // Function to format selected options
      function formatSelection(selected) {
          return selected.text;
      }
      $('#knowledge-select').on('select2:select select2:unselect', function (e) {
          let $element = $(e.params.data.element);
          let $checkbox = $element.closest('.select2-results__option').find('.select2-checkbox');
  
          if ($checkbox.length) {
              $checkbox.prop('checked', !$checkbox.prop('checked'));
          }
      });
  
    $('.select2-container .select2-selection__arrow').hide();
    $('.arrow-icon img').each(function () {
        $(this).appendTo($(this).closest('.name-input-wrapper').find('.select2-selection'));
    });
  
  });

  //Padel Club -- view more -- view less
  document.addEventListener("DOMContentLoaded", function () {
    const viewAllButtons = document.querySelectorAll("#view-more");

    viewAllButtons.forEach(button => {
        let isExpanded = false;

        button.addEventListener("click", function (e) {
            e.preventDefault();

            const pedalClub = e.target.closest(".pedal-club");
            const extraItems = pedalClub.querySelectorAll(".extra-content");
            const largeImages = pedalClub.querySelectorAll(".sc-row-img.lg");
            const smallImages = pedalClub.querySelectorAll(".sc-row-img.sm");
            const largeText = pedalClub.querySelector(".sc-row-content");

            extraItems.forEach(item => item.classList.toggle("show"));
            largeImages.forEach(img => img.classList.toggle("show"));
            smallImages.forEach(img => img.classList.toggle("hide"));

            if (largeText) {
                largeText.classList.toggle("large");
            }

            isExpanded = !isExpanded;
            e.target.textContent = isExpanded ? "View Less" : "View More";

            if (isExpanded && extraItems.length > 0) {
                const rect = extraItems[0].getBoundingClientRect();
                const inView = rect.top >= 0 && rect.bottom <= window.innerHeight;

                if (!inView) {
                    setTimeout(() => {
                        extraItems[0].scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        });
                    }, 300);
                }
            }
        });
    });
});





