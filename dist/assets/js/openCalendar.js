const isRTL = document.documentElement.getAttribute('dir') === 'rtl';
$(document).ready(function () {
    $(".slider-container").slick({
        rtl: isRTL,
        slidesToShow: 1,
        slidesToScroll: 1,
        dots: true,
        infinite: true,
        arrows: false,
        autoplay: true,
        autoplaySpeed: 3000,
        fade: true,
        cssEase: 'linear'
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

//custom date picker
$(document).ready(function () {
    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    let selectedYear = new Date().getFullYear();
    let selectedMonth = new Date().getMonth();

    function updateHeader() {
        $('#current-year-month').text(`${monthNames[selectedMonth]} ${selectedYear}`);
    }

    function showCalendar() {
        $('.calendar .dropdown-menu').addClass('show');
        $('.calendar-overlay').fadeIn(); // Show overlay with blur effect
        updateHeader();
    }

    function hideCalendar() {
        $('.calendar .dropdown-menu').removeClass('show');
        $('.calendar-overlay').fadeOut(); // Hide overlay with fade effect
    }

    function createMonthDropdown(year) {
        const $monthSection = $('<div class="month-section"></div>');
        monthNames.forEach((month, index) => {
            const $month = $(`<div class="month" data-month="${index}">${month.slice(0, 3)}</div>`);

            if (selectedYear === year && selectedMonth === index) {
                $month.addClass('selected');
            }

            $month.on('click', function (event) {
                event.stopPropagation(); // Keep dropdown open
                $('.calendar .dropdown-menu').addClass('show'); // Ensure dropdown stays open
                $('.month').removeClass('selected');
                $(this).addClass('selected');

                selectedYear = year;
                selectedMonth = index;
                updateHeader();
            });

            $monthSection.append($month);
        });
        return $monthSection;
    }

    // Prevent dropdown from closing when clicking inside
    $('.calendar .dropdown-menu').on('click', function (event) {
        event.stopPropagation();
        $(this).addClass('show'); // Keep it open
    });

    // Open dropdown and show overlay when clicking input
    $('.calendar-content').on('click', function (event) {
        event.stopPropagation();
        showCalendar();
    });

    // Initialize default active year and month
    $('.year').each(function () {
        const year = $(this).data('year');
        if (year === selectedYear) {
            $(this).addClass('active');
            $(this).append(createMonthDropdown(year));
        }
    });

    $('.year').on('click', function (event) {
        event.stopPropagation();
        $('.calendar .dropdown-menu').addClass('show'); // Keep dropdown open
        const $yearEl = $(this);

        $('.year.active').not($yearEl).removeClass('active').find('.month-section').remove();

        if ($yearEl.hasClass('active')) {
            $yearEl.removeClass('active');
            $yearEl.find('.month-section').remove();
        } else {
            $yearEl.addClass('active');
            const year = $yearEl.data('year');
            $yearEl.append(createMonthDropdown(year));
        }
    });

    // Submit button closes dropdown and hides overlay
    $('#submit-button').on('click', function (event) {
        event.preventDefault(); // Prevent form submission
        event.stopPropagation();

        if (selectedYear !== null && selectedMonth !== null) {
            const selectedDate = `${monthNames[selectedMonth]} ${selectedYear}`;
            $('.calendar input').val(selectedDate);
            hideCalendar();
        } else {
            alert('Please select a year and month.');
        }
    });

    // Close dropdown when clicking outside
    $('.calendar-overlay').on('click', function () {
        hideCalendar();
    });

    $(document).on('click', function (event) {
        if (!$(event.target).closest('.calendar .dropdown-menu, .calendar-content').length) {
            hideCalendar();
        }
    });
});









