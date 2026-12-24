// INCREASE TEXT SIZE FEATURE

// This represents the text size adjustment button
const textSizeButton = document.querySelector(".text-size-button");

const textContainer = document.querySelector(".text-container");

const fontSizes = ["1rem", "1.1rem", "1.2rem", "1.3rem"];

let currentSize = 0;

if (textSizeButton && textContainer) {
    textSizeButton.addEventListener("click", function() {
        currentSize = (currentSize + 1) % fontSizes.length;
        textContainer.style.fontSize = fontSizes[currentSize];
    });
}



// INCREASE LINE HEIGHT FEATURE

// This represents the line height adjustment button
const lineHeightButton = document.querySelector(".line-height-button");

const lineHeights = ["1.4", "1.7", "2", "2.3"];

let currentLineHeight = 0;

if (lineHeightButton && textContainer) {
    lineHeightButton.addEventListener("click", function() {
        currentLineHeight = (currentLineHeight + 1) % lineHeights.length;
        textContainer.style.lineHeight = lineHeights[currentLineHeight];
    });
}



// KEEP HEADER AND BUTTONS VISIBLE WHEN ADJUSTING TEXT

// Makes the header and text adjustment buttons visible
function showTextControls() {

    // Notifies header.js that the reading controls were used
    window.dispatchEvent(new Event("showReadingControls"));

    // Makes the text size button visible
    if (textSizeButton) {
        textSizeButton.classList.remove("text-size-hidden");
    }

    // Makes the line height button visible
    if (lineHeightButton) {
        lineHeightButton.classList.remove("line-height-hidden");
    }
}

// Keeps controls visible when the text size button is clicked
if (textSizeButton) {
    textSizeButton.addEventListener("click", showTextControls);
}

// Keeps controls visible when the line height button is clicked
if (lineHeightButton) {
    lineHeightButton.addEventListener("click", showTextControls);
}



// READING BUTTON VISIBILITY FEATURE

window.addEventListener("controlsVisibility", (event) => {

    // Hide or reveal the text size button
    if (textSizeButton) {
        textSizeButton.classList.toggle("text-size-hidden", event.detail.hidden);
    }

    // Hide or reveal the line height button
    if (lineHeightButton) {
        lineHeightButton.classList.toggle("line-height-hidden", event.detail.hidden);
    }
});