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
  
//date range
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Flatpickr
    const fp = flatpickr('#course_dates', {
        mode: 'range', // Allow range selection
        dateFormat: 'Y-m-d', // Format as YYYY-MM-DD
        minDate: 'today', // No past dates
        showMonths: 1, // Single-month view
        static: false, // Allow positioning
        appendTo: document.body, // Append to body for z-index
        closeOnSelect: false, // Prevent closing on selection
        position: 'auto right',
        // Prevent auto-apply and outside click closing
        onClose: function(selectedDates, dateStr, instance) {
            // Prevent closing unless triggered by buttons
            instance._preventClose = true;
        },
        // Custom buttons
        onOpen: function(selectedDates, dateStr, instance) {
            // Create Apply and Cancel buttons only if not present
            if (!instance.calendarContainer.querySelector('.flatpickr-confirm')) {
                const buttonContainer = document.createElement('div');
                buttonContainer.style.textAlign = 'center';
                buttonContainer.style.padding = '10px';
  
                const applyBtn = document.createElement('button');
                applyBtn.type = 'button';
                applyBtn.className = 'flatpickr-confirm';
                applyBtn.innerText = 'Apply';
                applyBtn.disabled = true; // Initially disabled
                buttonContainer.appendChild(applyBtn);
  
                const cancelBtn = document.createElement('button');
                cancelBtn.type = 'button';
                cancelBtn.className = 'flatpickr-cancel';
                cancelBtn.innerText = 'Cancel';
                buttonContainer.appendChild(cancelBtn);
  
                instance.calendarContainer.appendChild(buttonContainer);
  
                // Apply button logic
                applyBtn.addEventListener('click', function() {
                    if (instance.selectedDates.length >= 1) {
                        if (instance.selectedDates.length === 1) {
                            // Single date
                            instance.element.value = instance.formatDate(instance.selectedDates[0], 'Y-m-d');
                            console.log('Applied single date:', instance.element.value);
                        } else {
                            // Range: Check if dates are the same
                            const startDate = instance.selectedDates[0];
                            const endDate = instance.selectedDates[1];
                            if (startDate.getTime() === endDate.getTime()) {
                                // Same date, show single value
                                instance.element.value = instance.formatDate(startDate, 'Y-m-d');
                                console.log('Applied single date:', instance.element.value);
                            } else {
                                // Different dates, show range
                                instance.element.value = instance.formatDate(startDate, 'Y-m-d') + ' - ' + 
                                                        instance.formatDate(endDate, 'Y-m-d');
                                console.log('Applied range:', instance.formatDate(startDate, 'Y-m-d'), 
                                            'to', instance.formatDate(endDate, 'Y-m-d'));
                            }
                        }
                        instance._preventClose = false; // Allow closing
                        instance.close();
                    }
                });
  
                // Cancel button logic
                cancelBtn.addEventListener('click', function() {
                    instance.clear();
                    instance._preventClose = false; // Allow closing
                    instance.close();
                });
            }
        },
        onChange: function(selectedDates, dateStr, instance) {
            // Enable Apply button when at least one date is selected
            const applyBtn = instance.calendarContainer.querySelector('.flatpickr-confirm');
            if (applyBtn) {
                applyBtn.disabled = selectedDates.length === 0;
            }
            // Prevent input update until Apply is clicked
            instance.element.value = instance._previousValue || '';
        },
        onReady: function(selectedDates, dateStr, instance) {
            // Store previous input value to restore on change
            instance._previousValue = instance.element.value;
        }
    });
  });