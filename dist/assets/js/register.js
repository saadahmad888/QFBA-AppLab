document.addEventListener("DOMContentLoaded", function () {
    const nextBtn = document.getElementById("nextBtn");
    const backBtn = document.getElementById("backBtn");
    const step1 = document.getElementById("step1");
    const step2 = document.getElementById("step2");

    nextBtn.addEventListener("click", function () {
        step1.classList.add("d-none");
        step2.classList.remove("d-none");
    });

    backBtn.addEventListener("click", function () {
        step2.classList.add("d-none");
        step1.classList.remove("d-none");
    });
});


//phone number
document.addEventListener('DOMContentLoaded', () => {
    const phoneInput = document.querySelector('#phoneNum-input');
  
    // Initialize intl-tel-input
    window.intlTelInput(phoneInput, {
      initialCountry: "qa", // Default country
      separateDialCode: true, // Separate dial code from the number
      utilsScript: "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js",
    });
  });

// Password Show/Hide Function
$(".toggle-password").click(function () {
    const wrapper = $(this).closest(".password-wrapper");
    const input = wrapper.find("input");
    const showIcon = $(this).find(".show-icon");
    const hideIcon = $(this).find(".hide-icon");
  
    input.attr("type", input.attr("type") === "password" ? "text" : "password");
    showIcon.toggle();
    hideIcon.toggle();
  });
  
