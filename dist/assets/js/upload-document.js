const fileInput = document.getElementById('fileUpload');
const fileName = document.getElementById('fileName');

fileInput.addEventListener('change', function () {
    if (this.files.length > 0) {
    fileName.textContent = this.files[0].name;
    } else {
    fileName.textContent = "No file chosen";
    }
});
const fileInput02 = document.getElementById('fileUpload-02');
const fileName02 = document.getElementById('fileName-02');

fileInput02.addEventListener('change', function () {
    if (this.files.length > 0) {
    fileName02.textContent = this.files[0].name;
    } else {
    fileName02.textContent = "No file chosen";
    }
});
const fileInput03 = document.getElementById('fileUpload-03');
const fileName03 = document.getElementById('fileName-03');

fileInput03.addEventListener('change', function () {
    if (this.files.length > 0) {
    fileName03.textContent = this.files[0].name;
    } else {
    fileName03.textContent = "No file chosen";
    }
});