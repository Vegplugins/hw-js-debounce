const sliderInput = document.querySelector(".slider__input");
const sliderImage = document.querySelector(".slider__image");

const onSliderChange = _.debounce((event) => {
    const value = event.target.value;
    sliderImage.style.transform = `scale(${value / 50})`;
}, 100);

sliderInput.addEventListener("input", onSliderChange);
