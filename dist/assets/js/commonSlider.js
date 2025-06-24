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
          dots: false,
          infinite: true
        });
      }
    });
  }
});
