document.addEventListener('DOMContentLoaded', () => {
    const langSwitcher = document.querySelector('.lang-switcher');
    const langAr = langSwitcher.querySelector('.lang-ar');
    const langEn = langSwitcher.querySelector('.lang-en');
  
    langSwitcher.addEventListener('click', (e) => {
      e.preventDefault();
      if (!langAr.classList.contains('d-none')) {
        langAr.classList.add('d-none');
        langEn.classList.remove('d-none');
      } else {
        langAr.classList.remove('d-none');
        langEn.classList.add('d-none');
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

  document.getElementById('dropdownLink').addEventListener('click', function (e) {
    e.preventDefault();
    const dropdown = this.nextElementSibling;
    dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
  });

  $(".nav-toggler").on("click", function(){

    $(".mobile-box").toggleClass("d-none");

  })
