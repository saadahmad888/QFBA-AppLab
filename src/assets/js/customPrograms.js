$(document).ready(function () {

    let direction = 1; // 1 for forward, -1 for reverse
    let currentIndex = 0;
    const isRTL = document.documentElement.getAttribute('dir') === 'rtl';
    const clientSlider = $('.clients-slider');

    clientSlider.slick({
        rtl: isRTL,
        slidesToShow: 7,
        slidesToScroll: 7,
        speed: 2000,
        autoplay: true,
        arrows: false,

        responsive: [
            {

                breakpoint: 1800,
                settings: {
                    slidesToShow: 6,
                    slidesToScroll: 6,
                },
            },
            {
                breakpoint: 1600,
                settings: {
                    slidesToShow: 5,
                    slidesToScroll: 5,
                },
            },

            {
                breakpoint: 1500,
                settings: {
                    slidesToShow: 6,
                    slidesToScroll: 5,
                },
            },

            {
                breakpoint: 1100,
                settings: {
                    slidesToShow: 4,
                    slidesToScroll: 4,
                },
            },
            {
                breakpoint: 767,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                },
            },
            {
                breakpoint: 650,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                },
            },
            {
                breakpoint: 430,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                },
            },
        ],
    });

    function autoplayAlternate() {
        const totalSlides = clientSlider.slick('getSlick').slideCount;

        // Move to the next slide based on direction
        currentIndex += direction;

        // Reverse direction if at the last or first slide
        if (currentIndex === totalSlides - 1 || currentIndex === 0) {
            direction *= -1;
        }

        // Go to the calculated slide
        clientSlider.slick('slickGoTo', currentIndex);
    }

    // Set up an interval for autoplay
    if ($(window).width() >= 1200) {

        setInterval(autoplayAlternate, 500); // Adjust the interval speed as needed


    }


})

//view more and less data 
document.addEventListener("DOMContentLoaded", function () {
    const toggleButton = document.getElementById("toggle-button");
    const viewAllSpan = document.getElementById("view-all");
    const extraItems = document.querySelectorAll(".extra-item");

    let isExpanded = false;

    function toggleItems() {
        isExpanded = !isExpanded;

        extraItems.forEach(item => {
            item.classList.toggle("show", isExpanded);
        });

        toggleButton.classList.toggle("open", isExpanded);
        if (viewAllSpan) {
            viewAllSpan.textContent = isExpanded ? "View less" : "View all";
        }
    }

    if (toggleButton) {
        toggleButton.addEventListener("click", toggleItems);
    }
});
