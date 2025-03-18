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

  //form style
document.addEventListener("DOMContentLoaded", function () {
  const steps = document.querySelectorAll(".form-step");
  const stepIndicators = document.querySelectorAll(".progress-content");
  const progressLines = document.querySelectorAll(".progress-line");
  const nextButtons = document.querySelectorAll(".next-btn");
  const prevButtons = document.querySelectorAll(".prev-btn");
  const check = document.querySelectorAll(".check");

  let currentStep = 0;

  function updateForm() {
      steps.forEach((step, index) => {
          step.classList.toggle("active", index === currentStep);
      });

      stepIndicators.forEach((indicator, index) => {
          indicator.classList.toggle("active", index <= currentStep);
      });

      progressLines.forEach((line, index) => {
          line.classList.toggle("active", index <= currentStep);
      });
  }

  nextButtons.forEach(button => {
      button.addEventListener("click", () => {
          if (currentStep < steps.length - 1) {
              currentStep++;
              updateForm();
          }
      });
  });

  prevButtons.forEach(button => {
      button.addEventListener("click", () => {
          if (currentStep > 0) {
              currentStep--;
              updateForm();
          }
      });
  });

  updateForm();
});