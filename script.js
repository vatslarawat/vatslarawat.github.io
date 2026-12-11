// Dissertation Screenshot Gallery

const dissertationSlides = [
    {
        src: "images/dissertation.png",
        caption: "AKIEC Classification"
    },
    {
        src: "images/akiec-saliency.png",
        caption: "AKIEC Saliency Heatmap"
    },
    {
        src: "images/df-prediction.png",
        caption: "Dermatofibroma Classification"
    },
    {
        src: "images/df-saliency.png",
        caption: "Dermatofibroma Saliency Heatmap"
    },
    {
        src: "images/vasc-prediction.png",
        caption: "Vascular Lesion Classification"
    }
];

let currentSlide = 0;

// Change screenshot
function changeSlide(direction) {

    currentSlide =
        (currentSlide + direction + dissertationSlides.length)
        % dissertationSlides.length;

    const slide = dissertationSlides[currentSlide];

    document.getElementById("gallery-image").src = slide.src;

    document.getElementById("gallery-image").alt = slide.caption;

    document.getElementById("gallery-caption").textContent =
        slide.caption;

    document.getElementById("gallery-counter").textContent =
        `${currentSlide + 1} / ${dissertationSlides.length}`;
}

// Open screenshot in full size
document.addEventListener("DOMContentLoaded", function () {

    const galleryImage = document.getElementById("gallery-image");

    if (galleryImage) {
        galleryImage.addEventListener("click", function () {
            window.open(galleryImage.src, "_blank", "noopener,noreferrer");
        });
    }

});
function openGalleryImage() {
    const image = document.getElementById("gallery-image");
    window.open(image.src, "_blank", "noopener,noreferrer");
}