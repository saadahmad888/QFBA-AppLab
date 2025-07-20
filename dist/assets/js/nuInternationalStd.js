$(document).ready(function () {
    const isRTL = document.documentElement.getAttribute('dir') === 'rtl';
    const totalSlides = $(".student-testimonial-box").length;

    $(".student-testimonial-wrapper").slick({
        rtl: isRTL,
        slidesToShow: 1,
        slidesToScroll: 1,
        dots: true,
        infinite: true,
        arrows: true,
        autoplay: false,
    }).on("afterChange", function (event, slick, currentSlide) {
        const currentIndex = (currentSlide + 1).toString().padStart(2, "0");
        $("#testimonialCounter").contents().filter(function () {
            return this.nodeType === 3; // Text node
        })[0].nodeValue = `${currentIndex}/`;
    });

    // Optional: Set total count on load
    $("#testimonialCounter span").text(totalSlides.toString().padStart(2, "0"));
});
