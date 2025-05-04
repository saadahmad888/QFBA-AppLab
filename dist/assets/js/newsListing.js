document.addEventListener("DOMContentLoaded", function () {
    const heading = document.querySelector(".all-events-heading h2");
    const tabs = document.querySelectorAll(".nav-pills .nav-link");

    tabs.forEach(tab => {
        tab.addEventListener("shown.bs.tab", function (event) {
            let newText = event.target.innerText.trim(); 
            
            if (newText !== "All News") {
                newText += " News";
            }
            
            heading.textContent = newText;
        });
    });
});


//date range
document.addEventListener('DOMContentLoaded', function() {
  // Initialize Flatpickr
  const fp = flatpickr('#course_dates', {
      mode: 'range', // Allow range selection
      appendTo: document.querySelector(".all-news"),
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