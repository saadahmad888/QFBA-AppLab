const isRTL = document.documentElement.getAttribute('dir') === 'rtl';
$(document).ready(function () {
    $(".slider-container").slick({
      rtl: isRTL,
      // slidesToShow: 5,
      variableWidth: true,
      slidesToScroll: 1,
      dots: false,
      infinite: true,
      arrows: false,
      autoplay: true,
      autoplaySpeed: 0, 
      speed: 4000, 
      cssEase: "linear",
      // responsive: [
      //   { breakpoint: 1740, settings: { slidesToShow: 4, slidesToScroll: 1, variableWidth: false, } },
      //   { breakpoint: 1440, settings: { slidesToShow: 3, slidesToScroll: 1, variableWidth: false, } },
      //   { breakpoint: 1100, settings: { slidesToShow: 2, slidesToScroll: 1, variableWidth: false, } },
      //   { breakpoint: 745, settings: { slidesToShow: 1, slidesToScroll: 1, variableWidth: false, } },
      // ],
    });
  });
  