//Academic Program testimonial
const isRTL = document.documentElement.getAttribute('dir') === 'rtl';
$(document).ready(function () {
    let totalSlides = $(".student-testimonial-box").length;
    $(".student-testimonial-wrapper").on("init", function () {
        // Append the counter inside the slick dots
        $(".student-testimonial-wrapper").append('<div class="student-testimonial-counter"><span id="testimonialCounter">01/' + totalSlides.toString().padStart(2, "0") + '</span></div>');
    });

    $(".student-testimonial-wrapper").slick({
        rtl: isRTL,
        slidesToShow: 1,
        slidesToScroll: 1,
        dots: true,
        infinite: true,
        arrows: true,
        autoplay: false,
    }).on("afterChange", function (event, slick, currentSlide) {
        let currentIndex = (currentSlide + 1).toString().padStart(2, "0");
        $("#testimonialCounter").text(`${currentIndex}/${totalSlides.toString().padStart(2, "0")}`);
    });

    
    $(".marquee").slick({
        rtl: isRTL,
        slidesToShow: 1,
        slidesToScroll: 1,
        dots: false,
        infinite: true,
        arrows: false,
        autoplay: true,
        vertical: true,
        verticalScrolling: true,
        speed: 1000,
        autoplaySpeed: 2000,
        useTransform: true,
        cssEase: 'cubic-bezier(0.645, 0.045, 0.355, 1.000)',
        adaptiveHeight: true
    })

});


  
  