document.addEventListener("DOMContentLoaded", function () {
    const select = document.getElementById("sponsored");
    const sponsorSelect = document.getElementById("sponsor-select");
    const otherSponsor = document.getElementById("other-sponsor");
    const noInput = document.getElementById("no-input");

    select.addEventListener("change", function () {
      if (this.value === "yes") {
        sponsorSelect.classList.remove("d-none");
        otherSponsor.classList.remove("d-none");
        noInput.classList.add("d-none");
      } else if (this.value === "no") {
        sponsorSelect.classList.add("d-none");
        otherSponsor.classList.add("d-none");
        noInput.classList.remove("d-none");
      } else {
        sponsorSelect.classList.add("d-none");
        otherSponsor.classList.add("d-none");
        noInput.classList.add("d-none");
      }
    });
  });

//select 2
$(document).ready(function () {
    // Initialize Certificate Select2
    $('#certificate-select').select2({
        placeholder: 'Certificate Type',
        allowClear: false,
        minimumResultsForSearch: Infinity,
        dropdownParent: $('.certificate-wrapper'),
    });
  
    // Initialize Country Select2 with
    $('#country-select').select2({
        placeholder: 'Language',
        allowClear: false,
        templateResult: formatCountry,
        templateSelection: formatCountry, 
        minimumResultsForSearch: Infinity,
        dropdownParent: $('.language-wrapper'),
    });
  
    // Initialize Knowledge Select2
    $('#knowledge-select').select2({
        placeholder: 'Knowledge Area',
        allowClear: false,
        minimumResultsForSearch: Infinity,
        dropdownParent: $('.knowledge-wrapper'),
        closeOnSelect: false,
        templateResult: formatOption,
        templateSelection: formatSelection,
    });
  
    function formatOption(option) {
      if (!option.id) return option.text; // Keep default for placeholders
      return $(`<span><input type="checkbox" class="select2-checkbox"/> ${option.text}</span>`);
      }
  
      // Function to format selected options
      function formatSelection(selected) {
          return selected.text;
      }
      $('#knowledge-select').on('select2:select select2:unselect', function (e) {
          let $element = $(e.params.data.element);
          let $checkbox = $element.closest('.select2-results__option').find('.select2-checkbox');
  
          if ($checkbox.length) {
              $checkbox.prop('checked', !$checkbox.prop('checked'));
          }
      });
  
    $('.select2-container .select2-selection__arrow').hide();
    $('.arrow-icon img').each(function () {
        $(this).appendTo($(this).closest('.name-input-wrapper').find('.select2-selection'));
    });
  
    // Function for formatting dropdown options with flags
    function formatCountry(country) {
        if (!country.id) return country.text; 
        const imageUrl = $(country.element).data('image');
        return $('<span><img src="' + imageUrl + '" class="flag-icon" /> ' + country.text + '</span>');
    }
  });