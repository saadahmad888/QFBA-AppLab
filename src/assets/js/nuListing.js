$(document).ready(function () {
    let direction = 1; // 1 for forward, -1 for reverse
    let currentIndex = 0;
    const rankingSlider = $('.ranking-slider');

    rankingSlider.slick({
        slidesToShow: 3,
        slidesToScroll: 3,
        speed: 2000,
        autoplay: true,
        arrows: false,

        responsive: [
            {
                breakpoint: 767,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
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

//student testimonial
$(document).ready(function () {
    $(".student-testimonial-wrapper").slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        dots: true,
        infinite: true,
        arrows: true,
        autoplay: false,
    });
});