const isRTL = document.documentElement.getAttribute('dir') === 'rtl';

document.addEventListener("DOMContentLoaded", function () {
    const toggleButton = document.getElementById("toggle-button");
    const viewAllButton = document.getElementById("view-all");
    const extraItems = document.querySelectorAll(".extra-item");

    let isExpanded = false;

    function toggleItems() {
        extraItems.forEach(item => {
            item.classList.toggle("show");
        });

        toggleButton.classList.toggle("open");
        isExpanded = !isExpanded;
        viewAllButton.textContent = isExpanded ? "View less" : "View all";
    }

    if (toggleButton) {
        toggleButton.addEventListener("click", toggleItems);
    }

    if (viewAllButton) {
        viewAllButton.addEventListener("click", toggleItems);
    }
});

  
  //video slider
  $(document).ready(function () {
  const $slider = $('.video-slider');
  const slideCount = $slider.find('.video-slide').length;

  $slider.slick({
    rtl: isRTL,
    slidesToShow: 2,
    slidesToScroll: 1,
    arrows: true,
    autoplay: false,
    infinite: slideCount > 1, // disable infinite for single item
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          arrows: false,
          dots: true,
        },
      },
    ],
  });

  // Add a class when only one slide exists
  if (slideCount === 1) {
    $slider.addClass('single-slide');
  }
});

  // $(document).ready(function () {
  //   //if ($('.video-slider .video-slide').length > 2) {
  //     $('.video-slider').slick({
  //       rtl: isRTL,
  //       slidesToShow: 2,
  //       slidesToScroll: 1,
  //       arrows: true,
  //       autoplay: false,
  //       infinite:true,
  //       // autoplaySpeed: 3000,
  //       responsive: [
  //         {
  //           breakpoint: 1200,
  //           settings:{
  //             slidesToShow: 3,
  //           }
  //         },
  //         {
  //           breakpoint: 1024,
  //           settings:{
  //             slidesToShow: 2,
  //           }

  //         },
  //         {
  //           breakpoint: 600,
  //           settings: {
  //             slidesToShow: 1,
  //             arrows: false,
  //             dots: true,
  //           },
  //         },
  //       ],
  //     });
  //   //}
  // });
   
  

  //related courses
  $(document).ready(function () {
    $(".courses-slider").slick({
        rtl: isRTL,
        slidesToShow: 2,
        slidesToScroll: 1,
        dots: false,
        infinite: false,
        arrows: true,
        autoplay: false,
        // autoplaySpeed: 3000,
        responsive: [
        //   {
        //     breakpoint: 1400,
        //     settings:{
        //       slidesToShow: 3,
        //     }
  
        //   },
        //     {
        //   breakpoint: 1240,
        //   settings:{
        //     slidesToShow: 2,
        //   }

        // },
          {
            breakpoint: 680,
            settings: {
              slidesToShow: 1,
              arrows: true,
            dots: true,
            },
          },
        ],
    });
});

//video popup
document.addEventListener("DOMContentLoaded", function () {
  var videoModal = document.getElementById("videoModal");
  var videoPlayer = document.getElementById("videoPlayer");
  var videoTitle = document.getElementById("videoModalLabel");

  document.querySelectorAll(".video-slide").forEach(function (slide) {
      slide.addEventListener("click", function () {
          var videoSrc = slide.querySelector(".video-wrapper").getAttribute("data-video");
          var titleText = slide.querySelector(".video-title").innerText;

          videoPlayer.src = videoSrc;
          videoPlayer.play();
          videoTitle.innerText = titleText;
      });
  });
  if (typeof videoModal != 'undefined' && videoModal) {
    videoModal.addEventListener("hidden.bs.modal", function () {
        videoPlayer.pause();
        videoPlayer.src = "";
    });
  }
});


//phone number
document.addEventListener('DOMContentLoaded', () => {
  const phoneInput = document.querySelector('#phoneNum-input');

  // Initialize intl-tel-input
  if (phoneInput) { 
        window.intlTelInput(phoneInput, {
      initialCountry: "qa", // Default country
      separateDialCode: true, // Separate dial code from the number
      utilsScript: "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js",
    });
  }
});

$(function () {
  $('#date_range').daterangepicker({
    autoUpdateInput: false,
    locale: {
      format: 'DD-MM-YYYY',
      separator: ' - ',
      cancelLabel: 'Clear'
    }
  });

  $('#date_range').on('apply.daterangepicker', function(ev, picker) {
    $(this).val(picker.startDate.format('DD-MM-YYYY') + ' - ' + picker.endDate.format('DD-MM-YYYY'));
  });

  $('#date_range').on('cancel.daterangepicker', function(ev, picker) {
    $(this).val('');
  });
});

