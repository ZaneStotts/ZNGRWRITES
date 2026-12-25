// SCROLL VISIBILITY FEATURE

// Stores user's previous scroll position in a variable
// Uses "let" since the value of the variable will change
let lastScroll = window.scrollY;

// Tracks whether reading buttons should be kept visible
// Set to false initially, allowing their visibility to change normally
let keepControlsVisible = false;

// This section listens for a custom event called "showReadingControls" from stories.js and requests for the reading buttons to be shown
window.addEventListener("showReadingControls", () => {

    // This line keeps the buttons visible
    keepControlsVisible = true;

    // This line updates visibility of reading buttons
    updateControlsVisibility(false);
});

// This block listens for a scrolling motion on a touchscreen and hides reading buttons once it occurs
window.addEventListener("touchmove", () => {
    keepControlsVisible = false;
}, { passive: true });

// This block listens for a scrolling motion from a computer and hides reading buttons once it occurs
window.addEventListener("wheel", () => {
    keepControlsVisible = false;
}, { passive: true });

// Function sends an instruction to show or hide reading buttons
// "hidden" parameter represents a Boolean value and determines whether or not buttons should be hidden
function updateControlsVisibility(hidden) {

    // Creates an event to notify other components about visibility changes and is used to execute the features in stories.js
    window.dispatchEvent(new CustomEvent("controlsVisibility", {
        detail: { hidden: hidden }
    }));
}

// This listens for scrolling and determines whether buttons should be hidden or not
window.addEventListener("scroll", () => {

    // Gets the value for how far up or down the webpage has been scrolled vertically and stores it inside a constant variable
    const currentScroll = window.scrollY;

    // Represents the <header> element and stores it inside a constant variable
    const header = document.querySelector("header");

    // If statement checks if the header and its "menu-open" class exist
    if (header && header.classList.contains("menu-open")) {

        // This line updates lastScroll to match currentScroll
        lastScroll = currentScroll;

        // This line tells the script to exit the function
        return;
    }

    // If statement checks whether reading buttons should stay visible
    if (keepControlsVisible) {

        // This line updates lastScroll to match currentScroll
        lastScroll = currentScroll;

        // This line tells the script to exit the function
        return;
    }

    // This line determines whether buttons should be hidden based on scroll position and direction
    // This line only evaluates to true when page is scrolled down or more than 30 pixels from the top
    const shouldHide = currentScroll > lastScroll && currentScroll > 30;

    // Calls the updateControlsVisibility function from earlier and passes the previous variable "shouldHide" containing information on if the page has been scrolled
    updateControlsVisibility(shouldHide);

    // This line saves the current scroll position for comparison during the next scroll event
    lastScroll = currentScroll;
});