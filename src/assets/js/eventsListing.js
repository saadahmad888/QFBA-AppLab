document.addEventListener("DOMContentLoaded", function () {
    const heading = document.querySelector(".all-events-heading h2");
    const tabs = document.querySelectorAll(".nav-pills .nav-link");

    tabs.forEach(tab => {
        tab.addEventListener("shown.bs.tab", function (event) {
            let newText = event.target.innerText.trim(); 
            
            if (newText !== "All Events") {
                newText += " Events";
            }
            
            heading.textContent = newText;
        });
    });
});

