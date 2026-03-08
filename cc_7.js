

const inputField = document.querySelector("#cta-input");
const updateButton = document.querySelector("#update-btn");
const ctaHeadline = document.querySelector("#cta-text");




updateButton.addEventListener("click", function () {

    const newText = inputField.value;

    if (newText.trim() !== "") {
        ctaHeadline.textContent = newText;
    }

});