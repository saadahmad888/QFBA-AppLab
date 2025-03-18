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


  //upload input
  document.addEventListener("DOMContentLoaded", function () {
    const fileWrappers = document.querySelectorAll(".input-wrapper");

    fileWrappers.forEach(wrapper => {
        const fileInput = wrapper.querySelector("input[type='file']");
        const uploadBtn = wrapper.querySelector(".upload-btn");
        const uploadMessage = wrapper.querySelector(".upload-text h6");
        const uploadInput = wrapper.querySelector(".upload-input");
        const uploadIcon = wrapper.querySelector(".upload-icon img");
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

//date range picker
var separator = ' - ', dateFormat = 'YYYY/MM/DD';
var options = {
    autoUpdateInput: false,
    autoApply: true,
    locale: {
        format: dateFormat,
        separator: separator,
        applyLabel: '確認',
        cancelLabel: '取消'
    },
    minDate: moment().add(1, 'days'),
    maxDate: moment().add(359, 'days'),
    opens: "right"
};


    $('[data-datepicker=separateRange]')
        .daterangepicker(options)
        .on('apply.daterangepicker' ,function(ev, picker) {
            var boolStart = this.name.match(/value_from_start_/g) == null ? false : true;
            var boolEnd = this.name.match(/value_from_end_/g) == null ? false : true;

            var mainName = this.name.replace('value_from_start_', '');
            if(boolEnd) {
                mainName = this.name.replace('value_from_end_', '');
                $(this).closest('form').find('[name=value_from_end_'+ mainName +']').blur();
            }

            $(this).closest('form').find('[name=value_from_start_'+ mainName +']').val(picker.startDate.format(dateFormat));
            $(this).closest('form').find('[name=value_from_end_'+ mainName +']').val(picker.endDate.format(dateFormat));

            $(this).trigger('change').trigger('keyup');
        })
        .on('show.daterangepicker', function(ev, picker) {
            var boolStart = this.name.match(/value_from_start_/g) == null ? false : true;
            var boolEnd = this.name.match(/value_from_end_/g) == null ? false : true;
            var mainName = this.name.replace('value_from_start_', '');
            if(boolEnd) {
                mainName = this.name.replace('value_from_end_', '');
            }

            var startDate = $(this).closest('form').find('[name=value_from_start_'+ mainName +']').val();
            var endDate = $(this).closest('form').find('[name=value_from_end_'+ mainName +']').val();

            $('[name=daterangepicker_start]').val(startDate).trigger('change').trigger('keyup');
            $('[name=daterangepicker_end]').val(endDate).trigger('change').trigger('keyup');
            
            if(boolEnd) {
                $('[name=daterangepicker_end]').focus();
            }
        });