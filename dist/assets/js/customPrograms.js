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
                breakpoint: 400,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    dots: true,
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