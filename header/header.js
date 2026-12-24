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



    // DISAPPEAR HEADER ON SCROLL FEATURE

    // This variable represents the user's initial scroll position
    // Uses "let" instead of "const" because the value will be changing
    // The value of this variable is used to compare against future scroll positions in order to detect if user is scrolling up or down
    let lastScroll = window.scrollY;

    // This event listener listens for every time page is scrolled
    window.addEventListener("scroll", () => {

        // This line tells the header not to move out out of view if menu is open
        if (header.classList.contains("menu-open")) return;

        // This variable constant represents user's current scroll position
        // The value of this variable is compared against lastScroll to determine scroll direction
        const currentScroll = window.scrollY;

        // This if statement tracks if user scrolls down
        // If currentScroll is greater than lastScroll and also more than 30 pixels from the top, then it activates the "header-hidden" class in order to make header slide up
        if (currentScroll > lastScroll && currentScroll > 30) {
            header.classList.add("header-hidden");

        // This line tells website to remove "header-hidden" class and allow header to be seen if user scrolls up
        } else {
            header.classList.remove("header-hidden");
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

}

loadHeader();