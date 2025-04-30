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
$(function () {
    $('#date_range').daterangepicker({
      autoUpdateInput: false,
      opens: 'left',
      drops: 'down',
      locale: {
        format: 'DD-MM-YYYY',
        separator: ' - ',
        cancelLabel: 'Clear'
      }
    });
  
    $('#date_range').on('apply.daterangepicker', function(ev, picker) {
      $(this).val(picker.startDate.format('DD-MM-YYYY') + ' - ' + picker.endDate.format('DD-MM-YYYY'));
    });
  
    $('#date_range').on('cancel.daterangepicker', function(ev, picker) {
      $(this).val('');
    });
  });