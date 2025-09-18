const isRTL = document.documentElement.getAttribute('dir') === 'rtl';
$(document).ready(function () {
  $(".courses-slider").slick({
      rtl: isRTL,
      slidesToShow: 2,
      slidesToScroll: 1,
      dots: false,
      infinite: true,
      arrows: true,
      autoplay: true,
      autoplaySpeed: 3000,
      responsive: [
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 1,
            arrows: true,
            dots: true,
          },
        },
      ],
  });
});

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