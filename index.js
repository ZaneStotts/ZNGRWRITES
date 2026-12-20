// HEADER MENU OPEN/CLOSE FEATURE

// This variable constant represents the header element
const header = document.querySelector("header");

// This variable constant represents the menu button
const menuButton = document.querySelector(".open-menu");

// Event listener tells the arrow function to run when the menu button is clicked
menuButton.addEventListener("click", () => {
    header.classList.toggle("menu-open");
});

// This variable constant represents every <a> tag in the menu
const navLinks = document.querySelectorAll(".links-container a");

// Loops through links in the menu and attaches an click event listener to each one
navLinks.forEach(link => {

    // This line removes the "menu-open" class after a link is clicked so the menu can collapse
    link.addEventListener("click", () => {
        header.classList.remove("menu-open");
    });
});



// DISAPPEAR HEADER ON SCROLL FEATURE

// This variable represents the user's initial scroll position
// Uses "let" instead of "const" because the value will be changing
// The value of this variable is used to compare against future scroll positions in order to detect if user is scrolling up or down
let lastScroll = window.scrollY;

let keepControlsVisible = false;

// This event listener listens for every time page is scrolled
window.addEventListener("scroll", () => {

    // This line tells the header not to move out out of view if menu is open
    if (header.classList.contains("menu-open")) return;

    // This variable constant represents user's current scroll position
    // The value of this variable is compared against lastScroll to determine scroll direction
    const currentScroll = window.scrollY;

    if (keepControlsVisible) {
        lastScroll = currentScroll;
        return;
    }

    // This if statement tracks if user scrolls down
    // If currentScroll is greater than lastScroll and also more than 30 pixels from the top, then it activates the "header-hidden" class in order to make header slide up
    if (currentScroll > lastScroll && currentScroll > 30) {
        header.classList.add("header-hidden");

        darkModeButton.classList.add("dark-mode-hidden");

        if (textSizeButton) {
            textSizeButton.classList.add("text-size-hidden");
        }

        if (lineHeightButton) {
            lineHeightButton.classList.add("line-height-hidden");
        }

    // This line tells website to remove "header-hidden" class and allow header to be seen if user scrolls up
    } else {
        header.classList.remove("header-hidden");

        darkModeButton.classList.remove("dark-mode-hidden");

        if (textSizeButton) {
            textSizeButton.classList.remove("text-size-hidden");
        }

        if (lineHeightButton) {
            lineHeightButton.classList.remove("line-height-hidden");
        }
    }

    // This line updates the value of lastScroll to the currentScroll value
    // This needs to happen so lastScroll can againcompare values with currentScroll when another scroll event occurs
    lastScroll = currentScroll;
});



// CLICK OUTSIDE HEADER TO CLOSE FEATURE

// This event listener listens for a click anywhere in the screen
// "event" is an object automatically created by the browser each time something happens, which in this case is a click
document.addEventListener("click", (event) => {

  // This line means the code runs only if the menu is open
  if (!header.classList.contains("menu-open")) return;

  // This line returns true if a click is inside the header
  // Makes sure not to close header if click occurs inside it
  // "event.target" stores information about what element was clicked on
  if (menuButton.contains(event.target)) return;

  // This line tells header to close by removing "menu-open" class if a click occurs anywhere outside the header
  header.classList.remove("menu-open");
});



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