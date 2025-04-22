//sticky menu 
document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.querySelector(".hamburger a");
  const closeBtn = document.querySelector(".close a");
  const menu = document.querySelector(".sticky-menu");

  if (hamburger && closeBtn && menu) {
    // Initially show the large menu
    menu.classList.add("collapsed");

    hamburger.addEventListener("click", (e) => {
      e.preventDefault();
      menu.classList.add("collapsed"); // Show large menu
    });

    closeBtn.addEventListener("click", (e) => {
      e.preventDefault();
      menu.classList.remove("collapsed"); // Show small menu
    });
  }
});
