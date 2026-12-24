async function loadHeader() {
    try {
        const response = await fetch("/header/header.html");

        if (!response.ok) {
            throw new Error("Header could not be loaded.");
        }

        const html = await response.text();

        document.getElementById("header-container").innerHTML = html;

        initializeHeader();

    } catch (error) {
        console.error("Error loading header:", error);
    }
}

function initializeHeader() {
    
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



    // HEADER VISIBILITY FEATURE

    // This event listener receives notifications from index.js
    // It tells the header whether it should be hidden or visible
    window.addEventListener("controlsVisibility", (event) => {

        // If the navigation menu is open, keep the header visible
        if (header.classList.contains("menu-open")) {
            header.classList.remove("header-hidden");
            return;
        }

        // Adds "header-hidden" when event.detail.hidden is true
        // Removes "header-hidden" when event.detail.hidden is false
        header.classList.toggle("header-hidden", event.detail.hidden);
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

}

loadHeader();