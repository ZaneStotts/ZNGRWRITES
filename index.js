// SCROLL VISIBILITY FEATURE

// Stores the user's previous scroll position
let lastScroll = window.scrollY;

// Prevents automatic scrolling caused by text adjustments
// from hiding the header and buttons
let keepControlsVisible = false;

// Makes the header and buttons visible after a text adjustment
window.addEventListener("showReadingControls", () => {
    keepControlsVisible = true;
    updateControlsVisibility(false);
});

// Restores normal scrolling when the user scrolls manually
window.addEventListener("touchmove", () => {
    keepControlsVisible = false;
}, { passive: true });

window.addEventListener("wheel", () => {
    keepControlsVisible = false;
}, { passive: true });

// Controls visibility of the header and buttons
function updateControlsVisibility(hidden) {

    // Notify each component whether it should hide
    window.dispatchEvent(new CustomEvent("controlsVisibility", {
        detail: { hidden: hidden }
    }));
}

// Detects scrolling direction
window.addEventListener("scroll", () => {

    const currentScroll = window.scrollY;

    // Keep the header and buttons visible while the menu is open
    const header = document.querySelector("header");

    if (header && header.classList.contains("menu-open")) {
        lastScroll = currentScroll;
        return;
    }

    // Ignore automatic scrolling caused by text adjustments
    if (keepControlsVisible) {
        lastScroll = currentScroll;
        return;
    }

    // Hide controls when scrolling down, show when scrolling up
    const shouldHide = currentScroll > lastScroll && currentScroll > 30;

    updateControlsVisibility(shouldHide);

    lastScroll = currentScroll;
});