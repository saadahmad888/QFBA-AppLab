document.addEventListener("DOMContentLoaded", function () {
    const nextBtn = document.getElementById("nextBtn");
    const backBtn = document.getElementById("backBtn");
    const step1 = document.getElementById("step1");
    const step2 = document.getElementById("step2");

    nextBtn.addEventListener("click", function () {
        step1.classList.add("d-none");
        step2.classList.remove("d-none");
    });

    backBtn.addEventListener("click", function () {
        step2.classList.add("d-none");
        step1.classList.remove("d-none");
    });
});

