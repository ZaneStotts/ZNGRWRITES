// INCREASE TEXT SIZE FEATURE

// This represents the text size adjustment button
const textSizeButton = document.querySelector(".text-size-button");

// This represents the text container for stories
const textContainer = document.querySelector(".text-container");

// This is the array of the text sizes the button will loop through
const fontSizes = ["1rem", "1.1rem", "1.2rem", "1.3rem"];

// Variable storing the current index of the fontSizes array
let currentSize = 0;

// This if statement starts by checking if textSizeButton and textContainer are true values, if they exist on the webpage
if (textSizeButton && textContainer) {

    // This adds an event listener to the textSizeButton and executes a callback function when textSizeButton is clicked
    textSizeButton.addEventListener("click", function() {

        // This line increases current font size index by 1, using remainder operator to return to index 0 after last size.
        currentSize = (currentSize + 1) % fontSizes.length;

        // This actually applies the font size of the current array index to textContainer
        textContainer.style.fontSize = fontSizes[currentSize];
    });
}



// INCREASE LINE HEIGHT FEATURE

// This represents the line height adjustment button
const lineHeightButton = document.querySelector(".line-height-button");

// This is the array of line heights the button will loop through
const lineHeights = ["1.4", "1.7", "2", "2.3"];

// Variable storing the current index of the lineHeights array
let currentLineHeight = 0;

// This if statement starts by checking if lineHeightButton and textContainer are true values, if they exist on the webpage
if (lineHeightButton && textContainer) {

    // This adds an event listener to the lineHeightButton and executes a callback function when lineHeightButton is clicked
    lineHeightButton.addEventListener("click", function() {

        // This line increases current line height index by 1, using remainder operator to return to index 0 after last size.
        currentLineHeight = (currentLineHeight + 1) % lineHeights.length;

        // This actually applies the line height of the current array index to textContainer
        textContainer.style.lineHeight = lineHeights[currentLineHeight];
    });
}



// KEEP HEADER AND BUTTONS VISIBLE WHEN ADJUSTING TEXT

// Creates function that shows the header and text buttons
function showTextControls() {

    // This dispatches a custom event called "showReadingControls" to notify index.js that a button was used
    window.dispatchEvent(new Event("showReadingControls"));

    // This if statement checks if textSizeButton exists and removes "text-size-hidden" class from it
    if (textSizeButton) {
        textSizeButton.classList.remove("text-size-hidden");
    }

    // This if statement checks if lineHeightButton exists and removes "line-height-hidden" class from it
    if (lineHeightButton) {
        lineHeightButton.classList.remove("line-height-hidden");
    }
}

// This if statement keeps buttons visible when the text size button is clicked
if (textSizeButton) {
    textSizeButton.addEventListener("click", showTextControls);
}

// This if statement keeps buttons visible when the line height button is clicked
if (lineHeightButton) {
    lineHeightButton.addEventListener("click", showTextControls);
}



// READING BUTTON VISIBILITY FEATURE

// Listens for "controlsVisibility" event from index.js and executes an arrow function when event is received
window.addEventListener("controlsVisibility", (event) => {

    // If statement checks if textSizeButton exists
    // Then adds the hiding class when hidden is true and removes it when hidden is false
    if (textSizeButton) {
        textSizeButton.classList.toggle("text-size-hidden", event.detail.hidden);
    }

    // If statement checks if lineHeightButton exists
    // Then adds the hiding class when hidden is true and removes it when hidden is false
    if (lineHeightButton) {
        lineHeightButton.classList.toggle("line-height-hidden", event.detail.hidden);
    }
});