const isRTL = document.documentElement.getAttribute('dir') === 'rtl';
$(document).ready(function () {
    $(".gallery-slider").slick({
        rtl: isRTL,
        slidesToShow: 1,
        slidesToScroll: 1,
        dots: true,
        infinite: true,
        arrows: true,
        autoplay: false,
        adaptiveHeight: true
    });
});