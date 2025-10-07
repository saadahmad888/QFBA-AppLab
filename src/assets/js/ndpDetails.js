//scrolling to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
}

//accordian 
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

//accordian for appliction requirements
document.addEventListener("DOMContentLoaded", function () {
    const viewAllButton = document.getElementById("view-content");
    const extraItems = document.querySelectorAll(".extra-list");
  
    let isExpanded = false;
  
    function toggleItems() {
        extraItems.forEach(item => {
            item.classList.toggle("hidden");
        });
        
        viewAllButton.classList.toggle("open");
        isExpanded = !isExpanded;
        
        viewAllButton.textContent = isExpanded ? "View less" : "View all";
    }
  
    viewAllButton.addEventListener("click", toggleItems);
});

//calendar
document.addEventListener("DOMContentLoaded", function () {
    const expandBtn = document.getElementById("expand-btn");
    const expandBtn1 = document.getElementById("expand-btn1");
    const monthlyView = document.getElementById("monthly-view");
    const yearlyView = document.getElementById("yearly-view");
    const calendarLabels = document.getElementById("calendar-labels");
    const buttonsLabels = document.getElementById("buttons-labels");
    const monthButtons = document.getElementById("month-buttons");
    const calendarTitle = document.getElementById("calendar-title");
    const calendarBody = document.getElementById("calendar-body");
    const calendarDetails = document.querySelector(".calendar-details");
    const calendarWrapper = document.querySelector(".calendar-wrapper");
    const yearlyGrid = document.querySelector(".yearly-grid");
    const monthBtns = document.querySelectorAll(".month-btn");
    const prevMonthBtn = document.querySelector(".prev-month");
    const nextMonthBtn = document.querySelector(".next-month");
    const labelsWrapper = document.querySelector(".labels_wrapper");

    let isExpanded = false;
    let currentDate = new Date(); // Current date
    generateCalendar(currentDate.getMonth(), calendarBody);

    const months = [
        "January", "February", "March", "April",
        "May", "June", "July", "August",
        "September", "October", "November", "December"
    ];

    // **Generate Yearly Grid (12 months)**
    months.forEach((month, index) => {
        const monthDiv = document.createElement("div");
        monthDiv.classList.add("month");
        monthDiv.setAttribute("data-month", index);

        const monthTitle = document.createElement("h6");
        monthTitle.textContent = month + " 2024";

        const monthTable = document.createElement("table");
        monthTable.classList.add("mini-calendar");

        const thead = document.createElement("thead");
        thead.innerHTML = `
            <tr>
                <th>Mon</th><th>Tue</th><th>Wed</th><th>Thu</th><th>Fri</th><th>Sat</th><th>Sun</th>
            </tr>
        `;

        const tbody = document.createElement("tbody");
        generateCalendar(index, tbody);

        monthTable.appendChild(thead);
        monthTable.appendChild(tbody);

        monthDiv.appendChild(monthTitle);
        monthDiv.appendChild(monthTable);

        monthDiv.addEventListener("click", function () {
            showMonth(index);
            generateCalendar(index, calendarBody);
            isExpanded = false;
            monthlyView.style.display = "block";
            yearlyView.style.display = "none";
            monthButtons.style.display = "flex";
            // document.getElementById("calendar-container").style.width = "60%";
        });

        yearlyGrid.appendChild(monthDiv);
    });

    // **Expand Button Toggle**
    expandBtn.addEventListener("click", function () {
        isExpanded = true;

        monthlyView.style.display = "none";
        yearlyView.style.display = "grid";
        monthButtons.style.display = "none";
        calendarTitle.style.display = "none";
        prevMonthBtn.style.display = "none";
        nextMonthBtn.style.display = "none";
        calendarDetails.style.display = "none";
        calendarWrapper.style.flexDirection = "column";
        calendarLabels.style.display = "flex";
        // buttonsLabels.style.width = "100%";
        if(labelsWrapper){
            labelsWrapper.style.display = "none";
        }
        document.getElementById("calendar-container").style.width = "100%";

        // Hide expand-btn and show expand-btn1
        expandBtn.style.display = "none";
        expandBtn1.style.display = "inline-block";
    });

    expandBtn1.addEventListener("click", function () {
        isExpanded = false;

        monthlyView.style.display = "block";
        yearlyView.style.display = "none";
        monthButtons.style.display = "grid";
        calendarTitle.style.display = "block";
        prevMonthBtn.style.display = "flex";
        nextMonthBtn.style.display = "flex";
        calendarDetails.style.display = "block";
        calendarLabels.style.display = "none";
        // buttonsLabels.style.width = "auto";
        // Show expand-btn and hide expand-btn1
        expandBtn.style.display = "inline-block";
        calendarWrapper.style.flexDirection = "row";
        expandBtn1.style.display = "none";
        labelsWrapper.style.display = "flex";
    });

    // **Show Selected Month**
    function showMonth(monthIndex) {
        currentDate.setMonth(monthIndex);
        calendarTitle.textContent = `${months[monthIndex]} ${currentDate.getFullYear()}`;

        monthBtns.forEach(btn => {
            btn.addEventListener("click", function () {
                // Remove active class from all buttons
                monthBtns.forEach(b => b.classList.remove("active"));
                
                // Add active class to the clicked button
                this.classList.add("active");
    
                // Show the selected month
                const monthIndex = parseInt(this.getAttribute("data-month"));
                showMonth(monthIndex);
            });
        });

        generateCalendar(monthIndex, calendarBody);
    }

    // **Generate Calendar Days**
    function generateCalendar(month, container) {
        if (!container) return;
        container.innerHTML = "";

        let firstDay = new Date(currentDate.getFullYear(), month, 1).getDay();
        let daysInMonth = new Date(currentDate.getFullYear(), month + 1, 0).getDate();
        let prevMonthDays = new Date(currentDate.getFullYear(), month, 0).getDate();

        let row = document.createElement("tr");

        // **Previous Month's Disabled Days**
        for (let i = firstDay - 1; i >= 0; i--) {
            let cell = document.createElement("td");
            cell.textContent = prevMonthDays - i;
            cell.classList.add("disabled-day");
            row.appendChild(cell);
        }

        // **Current Month's Days**
        for (let day = 1; day <= daysInMonth; day++) {
            let cell = document.createElement("td");
            cell.textContent = day;

            // Assign availability classes
            let priorityClasses = ["available", "not-available", "primary", "secondary", "best"];
            let randomPriority = priorityClasses[Math.floor(Math.random() * priorityClasses.length)];
            cell.classList.add(randomPriority);

            row.appendChild(cell);

            if ((firstDay + day - 1) % 7 === 6) {
                container.appendChild(row);
                row = document.createElement("tr");
            }
        }

        // **Next Month's Disabled Days**
        let remainingCells = (7 - ((firstDay + daysInMonth) % 7)) % 7;
        for (let i = 1; i <= remainingCells; i++) {
            let cell = document.createElement("td");
            cell.textContent = i;
            cell.classList.add("disabled-day");
            row.appendChild(cell);
        }

        container.appendChild(row);
    }

    // **Month Navigation Buttons**
    prevMonthBtn.addEventListener("click", () => {
        currentDate.setMonth(currentDate.getMonth() - 1);
        showMonth(currentDate.getMonth());
    });

    nextMonthBtn.addEventListener("click", () => {
        currentDate.setMonth(currentDate.getMonth() + 1);
        showMonth(currentDate.getMonth());
    });

    // **Initialize Calendar**
    showMonth(currentDate.getMonth());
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
                if(currentStep == 1){
                    console.log($('.progress-content span').eq(0).text("✓"));
                    console.log($('.progress-content span').eq(0).css("transform","rotate(13deg)"));
                    
                }else if(currentStep == 2){
                    console.log($('.progress-content span').eq(0).text("✓"));
                    console.log($('.progress-content span').eq(1).text("✓"));
                    console.log($('.progress-content span').eq(0).css("transform","rotate(13deg)"));
                    console.log($('.progress-content span').eq(1).css("transform","rotate(13deg)"));
                }else{

                    console.log(currentStep);
                }
                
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

//number input 
document.addEventListener('DOMContentLoaded', () => {
    const phoneInput = document.querySelector('#phoneNum-input');
  
    // Initialize intl-tel-input
    window.intlTelInput(phoneInput, {
      initialCountry: "qa", // Default country
      separateDialCode: true, // Separate dial code from the number
      utilsScript: "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js",
    });
  });


  //upload input
  document.addEventListener("DOMContentLoaded", function () {
    const fileWrappers = document.querySelectorAll(".input-wrapper");

    fileWrappers.forEach(wrapper => {
        const fileInput = wrapper.querySelector("input[type='file']");
        const uploadBtn = wrapper.querySelector(".upload-btn");
        const uploadMessage = wrapper.querySelector(".upload-text h6");
        const uploadInput = wrapper.querySelector(".upload-input");
        const uploadIcon = wrapper.querySelector(".upload-icon");
        const fileIcon = wrapper.querySelector(".file-icon");

        if (!(fileInput && uploadBtn && uploadMessage && uploadInput && uploadIcon && fileIcon)) {
            return;
        }

        // Prevent scrolling when clicking the button
        uploadBtn.addEventListener("click", function (event) {
            event.preventDefault();
            uploadBtn.blur();

            if (uploadBtn.textContent === "Select File") {
                fileInput.click();
            } else {
                // Reset file input
                fileInput.value = "";
                uploadMessage.innerHTML = `Please upload your recent updated CV here <span>*</span>`;
                uploadBtn.textContent = "Select File";
                uploadBtn.classList.remove("remove");
                uploadInput.classList.remove("bg-white");

                // Show upload image & hide file icon
                uploadIcon.style.display = "block";
                fileIcon.style.display = "none";
            }
        });

        // When a file is selected
        fileInput.addEventListener("change", function () {
            if (fileInput.files.length > 0) {
                const fileName = fileInput.files[0].name;
                uploadMessage.textContent = fileName;
                uploadBtn.textContent = "Remove";
                uploadBtn.classList.add("remove");
                uploadInput.classList.add("bg-white");

                // Hide upload image & show file icon
                uploadIcon.style.display = "none";
                fileIcon.style.display = "block";
            }
        });
    });
});


//select 2
document.addEventListener("DOMContentLoaded", function () {
  const $select = $('.select2-multiple');

  $select.select2({
    placeholder: "Select all that apply",
    allowClear: false,
    width: '100%',
  });

  // On change, check if anything is selected
  $select.on('change', function () {
    const hasValue = $(this).val() && $(this).val().length > 0;
    const $selectContainer = $(this).closest('.custom-select2');

    if (hasValue) {
      $selectContainer.addClass('has-selection');
    } else {
      $selectContainer.removeClass('has-selection');
    }
  });
});

  