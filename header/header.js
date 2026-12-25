// This line creates an asynchronous function called "loadHeader" responsible for loading header
async function loadHeader() {

    // This try statement attempts to execute the code inside it
    // If an error occurs inside the code block, the script will control it through a catch block at the bottom
    try {

        // This line requests header HTML and waits for the response
        // Response is stored in constant variable called "requestHeader"
        const requestHeader = await fetch("/header/header.html");

        // This if statement tells script to throw error if the header HTML request returns false
        if (!requestHeader.ok) {
            throw new Error("Header could not be loaded.");
        }

        // This line requests the header HTML as a string and stores it in the constant variable "headerHtml"
        const headerHtml = await requestHeader.text();

        // This line displays the header HTML in the "header-container" element by inserting the string requested in the previous line
        document.getElementById("header-container").innerHTML = headerHtml;

        // Calls the initializeHeader function containing the code for the header JavaScript features
        initializeHeader();

    // This catch block displays an error in the browser console if one occurs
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

// Calls the loadHeader function to begin loading website header
loadHeader();