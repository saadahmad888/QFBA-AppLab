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

//multiple uploads
//multiple uploads
Dropzone.autoDiscover = false;

const dz = new Dropzone("#my-great-dropzone", {
  url: "/", // Dummy URL — replace if needed
  previewsContainer: ".upload-content", // 👉 Inject inside .upload-content
  clickable: ".upload-btn",
  addRemoveLinks: false, // We use custom remove instead

  init: function () {
    this.on("addedfile", function (file) {
      const content = document.querySelector(".upload-content");
      if (content) {
        // Hide instructional elements
        const icon = content.querySelector(".upload-icon");
        const attach = content.querySelector(".attach-file");
        if (icon) icon.style.display = "none";
        if (attach) attach.style.display = "none";
      }

      // Add custom remove button
      setTimeout(() => {
        const preview = file.previewElement;
        if (preview) {
          // Top-right ❌ icon
          const removeX = document.createElement("span");
          removeX.innerHTML = "&times;";
          removeX.className = "custom-remove";
          removeX.style.cursor = "pointer";
          removeX.style.position = "absolute";
          removeX.style.top = "5px";
          removeX.style.right = "10px";
          removeX.style.fontSize = "24px";
          removeX.style.zIndex = "10";

          // Bottom "Remove file" button
          const removeBtn = document.createElement("span");
          removeBtn.textContent = "Remove file";
          removeBtn.className = "remove-file mt-2"; // Customize styling
          removeBtn.type = "button";

          // Append both to preview element
          preview.appendChild(removeX);
          preview.appendChild(removeBtn);

          // Unified remove handler
          const remove = () => dz.removeFile(file);

          removeX.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            remove();
          });

          removeBtn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            remove();
          });
        }
      }, 0);
    });

    this.on("removedfile", function () {
      // Restore original instructional HTML
      const content = document.querySelector(".upload-content");
      if (content) {
        content.innerHTML = `
          <div class="upload-icon"><img src="assets/images/upload-icon.svg" alt="upload-icon"></div>
          <div class="attach-file mt-1">
            <div class="upload-text" id="uploadText">
              <h6 class="h6 mb-0" id="uploadMessage1">
                Please upload your recent updated CV here <span>*</span>
              </h6>
              <p class="p">PDF, <span class="file-size">File size no more than 3 MB !</span></p>
            </div>
          </div>
        `;
      }
    });
  }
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