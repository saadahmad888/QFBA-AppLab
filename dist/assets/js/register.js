document.addEventListener("DOMContentLoaded", function () {
  const steps = document.querySelectorAll(".step"); // Select all steps dynamically
  const nextBtns = document.querySelectorAll(".next-btn"); // Select all "Next" buttons
  const backBtns = document.querySelectorAll(".back-btn"); // Select all "Back" buttons

  let currentStep = 0;

  function showStep(stepIndex) {
      steps.forEach((step, index) => {
          step.classList.toggle("d-none", index !== stepIndex);
      });
  }

  nextBtns.forEach((btn) => {
      btn.addEventListener("click", function () {
          if (currentStep < steps.length - 1) {
              currentStep++;
              showStep(currentStep);
          }
      });
  });

  backBtns.forEach((btn) => {
      btn.addEventListener("click", function () {
          if (currentStep > 0) {
              currentStep--;
              showStep(currentStep);
          }
      });
  });

  showStep(currentStep); // Show the first step initially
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
  
