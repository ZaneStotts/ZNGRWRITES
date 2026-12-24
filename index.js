// DARK MODE FEATURE

// This variable constant represents the dark mode button itself
const darkModeButton = document.querySelector(".dark-mode-button");

const textSizeButton = document.querySelector(".text-size-button");

const lineHeightButton = document.querySelector(".line-height-button");

// This variable constant represents the <html> element
const root = document.documentElement;

// "colorKey" stores user's color preference
// This line tells the website to activate "dark-mode" class if "dark" is the value last saved in "colorKey"
if (localStorage.getItem("colorKey") === "dark") {
    root.classList.add("dark-mode");
}

// This line adds an event listener that runs an arrow function when dark mode button is clicked
darkModeButton.addEventListener("click", () => {

    // This line adds or removes the "dark-mode" class to the <html> element
    root.classList.toggle("dark-mode");

    // This line asks if root (which is the <html> element) contains the "dark-mode class"
    // This variable constant stores boolean values, true ("dark") or false ("light")
    const isDark = root.classList.contains("dark-mode");

    // This line saves the current color preference to localStorage
    // Used a ternary operator as a compacted if else statement
    // This line asks if isDark is true ("dark") or false ("light") and stores the answer in "colorKey"
    localStorage.setItem("colorKey", isDark ? "dark" : "light");
});



// INCREASE TEXT SIZE FEATURE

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

    // Temporarily prevents the scroll listener from hiding controls
    keepControlsVisible = true;

    // Makes the header visible
    header.classList.remove("header-hidden");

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



// RESTORE NORMAL SCROLLING BEHAVIOR

// Detects manual scrolling on mobile devices
window.addEventListener("touchmove", () => {
    keepControlsVisible = false;
}, { passive: true });

// Detects mouse wheel scrolling
window.addEventListener("wheel", () => {
    keepControlsVisible = false;
}, { passive: true });