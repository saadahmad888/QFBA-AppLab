// const { divide } = require("lodash");

document.addEventListener('DOMContentLoaded', () => {
    const langSwitcher = document.querySelector('.lang-switcher');
    const langAr = langSwitcher.querySelector('.lang-ar');
    const langEn = langSwitcher.querySelector('.lang-en');
  
    langSwitcher.addEventListener('click', (e) => {
      e.preventDefault();
      if (!langAr.classList.contains('d-none')) {
        langAr.classList.add('d-none');
        setTimeout(langAr.classList.remove('visible'), 500);
        langEn.classList.remove('d-none');
        setTimeout(langEn.classList.add('visible'), 500);
      } else {
        langAr.classList.remove('d-none');
        setTimeout(langAr.classList.add('visible'), 500);
        langEn.classList.add('d-none');
        setTimeout(langEn.classList.remove('visible'), 500);
        
      }

    });
  });

  document.addEventListener('DOMContentLoaded', () => {
    const fontSwitcher = document.querySelector('.font-sizing');
    const fontClose = fontSwitcher.querySelector('.font-close');
    const fontOpen = fontSwitcher.querySelector('.font-open');
  
    fontSwitcher.addEventListener('click', (e) => {
      e.preventDefault();
      if (!fontClose.classList.contains('d-none')) {
        fontClose.classList.add('d-none');
        fontOpen.classList.remove('d-none');
      } else {
        fontClose.classList.remove('d-none');
        fontOpen.classList.add('d-none');
      }
    });
  });
  

  document.addEventListener("DOMContentLoaded", () => {
    const navToggler = document.querySelector(".nav-toggler");
    const headerContent = document.querySelector(".header-content");
    navToggler.addEventListener("click", () => {
      headerContent.classList.toggle("expanded");
    });
  });

document.querySelectorAll('.outerLi.has-dropdown').forEach((item) => {
  const link = item.querySelector('a');

  link.addEventListener('click', function (e) {
    e.preventDefault();

    // Close other dropdowns
    document.querySelectorAll('.outerLi.has-dropdown').forEach((otherItem) => {
      if (otherItem !== item) {
        otherItem.classList.remove('open');
      }
    });

    // Toggle this dropdown
    item.classList.toggle('open');
  });
});

// Close dropdown on outside click
document.addEventListener('click', function (e) {
  document.querySelectorAll('.outerLi.has-dropdown').forEach((item) => {
    if (!item.contains(e.target)) {
      item.classList.remove('open');
    }
  });
});




  // $(".nav-toggler").on("click", function(){

  //   $(".mobile-box").toggleClass("d-none");

  // })


//toggele icon
// document.addEventListener("DOMContentLoaded", function () {
//   const dropdownToggle = document.querySelector("#dropdownUser2");
//   const closeIcon = document.querySelector("#closeDropdown");

//   dropdownToggle.addEventListener("click", function () {
//     toggleIcon(this);
//   });


//   closeIcon.addEventListener("click", function () {
//     // Trigger the dropdown toggle to close
//     dropdownToggle.click();
//   });

//   function toggleIcon(toggleElement) {
//     const icon = toggleElement.querySelector(".toggle-icon");

//     if (icon.classList.contains("fa-angle-down")) {
//       // Replace with up arrow
//       icon.classList.remove("fa-angle-down");
//       icon.classList.add("fa-angle-up");
//     } else {
//       // Replace with down arrow
//       icon.classList.remove("fa-angle-up");
//       icon.classList.add("fa-angle-down");
      
//     }
//   }
// });

$(document).ready(function () {
  const $dropdownToggle = $('#dropdownUser2');
  const $closeIcon = $('#closeDropdown');

  $('.bg-blur').on('click', function(){
    $('.bg-blur').toggleClass('d-none');
  })

  $dropdownToggle.on('click', function () {
      $('.bg-blur').toggleClass("d-none"); 
      toggleIcon($(this));
  });

  $closeIcon.on('click', function () {
    // Trigger the dropdown toggle to close
    $dropdownToggle.click();
  });

  function toggleIcon($toggleElement) {
    const $icon = $toggleElement.find('.toggle-icon');

    if ($icon.hasClass('fa-angle-down')) {
      // Replace with up arrow
      $icon.removeClass('fa-angle-down').addClass('fa-angle-up');
    } else {
      // Replace with down arrow
      $icon.removeClass('fa-angle-up').addClass('fa-angle-down');
    }
  }
});





//phone input with flag
document.addEventListener('DOMContentLoaded', () => {
  const phoneInput = document.querySelector('#phone-input');

  // Initialize intl-tel-input
  window.intlTelInput(phoneInput, {
    initialCountry: "qa", // Default country
    separateDialCode: true, // Separate dial code from the number
    utilsScript: "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js",
  });
}); 

//phone input with flag
document.addEventListener('DOMContentLoaded', () => {
  const phoneInput = document.querySelector('#phone-input-sm');

  // Initialize intl-tel-input
  window.intlTelInput(phoneInput, {
    initialCountry: "qa", // Default country
    separateDialCode: true, // Separate dial code from the number
    utilsScript: "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js",
  });
});

//search dropdown
document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("searchInput");
    const dropdown = document.getElementById("searchDropdown");

    searchInput.addEventListener("focus", function () {
        dropdown.classList.add("show");
    });

    document.addEventListener("click", function (e) {
        if (!searchInput.contains(e.target) && !dropdown.contains(e.target)) {
            dropdown.classList.remove("show");
        }
    });
});


