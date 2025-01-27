document.addEventListener("DOMContentLoaded", function () {
    const toggleButton = document.getElementById("toggle-button");
    const viewAllButton = document.getElementById("view-all");
    const extraItems = document.querySelectorAll(".extra-item");
  
    let isExpanded = false;
  
    function toggleItems() {
      extraItems.forEach(item => {
        item.classList.toggle("hidden");
      });
      toggleButton.classList.toggle("open");
      isExpanded = !isExpanded;
      viewAllButton.textContent = isExpanded ? "View less" : "View all";
    }
  
    toggleButton.addEventListener("click", toggleItems);
    viewAllButton.addEventListener("click", toggleItems);
  });
  
  //video slider
  $(document).ready(function () {
    $('.video-slider').slick({
      slidesToShow: 2,
      slidesToScroll: 1,
      arrows: true,
      autoplay: true,
      infinite:true,
      autoplaySpeed: 3000,
      responsive: [
        {
          breakpoint: 1400,
          settings:{
            slidesToShow: 3,
          }
        },
        {
          breakpoint: 1240,
          settings:{
            slidesToShow: 2,
          }

        },
        {
          breakpoint: 850,
          settings: {
            slidesToShow: 1,
            arrows: false,
          },
        },
      ],
    });
  });
  

  //related courses
  $(document).ready(function () {
    $(".courses-slider").slick({
        slidesToShow: 2,
        slidesToScroll: 1,
        dots: false,
        infinite: true,
        arrows: true,
        autoplay: true,
        autoplaySpeed: 3000,
        responsive: [
          {
            breakpoint: 1400,
            settings:{
              slidesToShow: 3,
            }
  
          },
            {
          breakpoint: 1240,
          settings:{
            slidesToShow: 2,
          }

        },
          {
            breakpoint: 850,
            settings: {
              slidesToShow: 1,
              arrows: false,
            },
          },
        ],
    });
});

//video popup
document.addEventListener("DOMContentLoaded", function () {
  var videoModal = document.getElementById("videoModal");
  var videoFrame = document.getElementById("videoFrame");
  var videoTitle = document.getElementById("videoModalLabel");

  document.querySelectorAll(".video-slide").forEach(function (slide) {
    slide.addEventListener("click", function () {
      var videoSrc = slide.querySelector(".video-wrapper").getAttribute("data-video");
      var titleText = slide.querySelector(".video-title").innerText; // Get video title

      videoFrame.src = videoSrc + "?autoplay=1"; 
      videoTitle.innerText = titleText; // Update modal title
    });
  });

  videoModal.addEventListener("hidden.bs.modal", function () {
    videoFrame.src = ""; // Stop video when modal closes
  });
});

