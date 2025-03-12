//sticky menu 
document.addEventListener("DOMContentLoaded", function () {
    const hamburger = document.querySelector(".hamburger a");
    const closeBtn = document.querySelector(".close a");
    const menu = document.querySelector(".sticky-menu");
  
    if (hamburger && closeBtn && menu) {
      hamburger.addEventListener("click", (e) => {
        e.preventDefault();
        menu.classList.add("collapsed");
        menu.classList.add("show");
      });
  
      closeBtn.addEventListener("click", (e) => {
        e.preventDefault();
        menu.classList.remove("collapsed");
        setTimeout(() => {
          menu.classList.remove("show");
        }, 500); // Wait for animation to complete
      });
    }
  });