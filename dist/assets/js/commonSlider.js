  //common slider
document.addEventListener("DOMContentLoaded", function () {
  const isRTL = document.documentElement.getAttribute('dir') === 'rtl';

  if (window.innerWidth < 576) {
    const sliders = document.querySelectorAll('.common-slider');

    sliders.forEach((slider) => {
      if (!$(slider).hasClass('slick-initialized')) {
        $(slider).slick({
          rtl: isRTL,
          slidesToShow: 1,
          arrows: false,
          dots: true,
          infinite: true
        });
      }
    });
  }
});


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