
let currentSlide = 0;

const track = document.getElementById("carouselTrack");
const slides = document.querySelectorAll(".slide");

function moveSlide(direction) {

    currentSlide += direction;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    track.style.transform =
        `translateX(-${currentSlide * 100}%)`;
}

// Automatic image sliding every 4 seconds

setInterval(() => {
    moveSlide(1);
}, 4000);
