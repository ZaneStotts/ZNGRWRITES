// DARK MODE FEATURE

// This variable constant represents the <html> element
const root = document.documentElement;

// "colorKey" stores user's color preference
// This line tells the website to activate "dark-mode" class if "dark" is the value last saved in "colorKey"
if (localStorage.getItem("colorKey") === "dark") {
    root.classList.add("darkmode");
}

// This function initializes the dark mode button
// It finds the dark mode button and makes it functional by attaching an event listener to it
function initializeDarkMode() {

    // This variable constant represents the dark mode button itself
    const darkModeButton = document.querySelector(".darkmode-button");

    // This line checks if darkModeButton exists
    // If it doesn't exist, then stop and exit the function
    if (!darkModeButton) return;



    // DARK MODE BUTTON VISIBILITY FEATURE

    // Listens for visibility changes from index.js
    window.addEventListener("controlsVisibility", (event) => {

        // Hides or reveals the dark mode button
        darkModeButton.classList.toggle("darkmode-hidden", event.detail.hidden);
    });



    // This line adds an event listener that runs an arrow function when dark mode button is clicked
    darkModeButton.addEventListener("click", () => {

        // This line adds or removes the "dark-mode" class to the <html> element
        root.classList.toggle("darkmode");

        // This line asks if root (which is the <html> element) contains the "darkmode class"
        // This variable constant stores boolean values, true ("dark") or false ("light")
        const isDark = root.classList.contains("darkmode");

        // This line saves the current color preference to localStorage
        // Used a ternary operator as a compacted if else statement
        // This line asks if isDark is true ("dark") or false ("light") and stores the answer in "colorKey"
        localStorage.setItem("colorKey", isDark ? "dark" : "light");
    });
}

// This fetch function requests "darkmode.html" file
// It returns a promise since the "darkmode.html" file might not be immediately available
fetch("/darkmode/darkmode.html")

    // "fileResponse" represents the response object returned by the fetch function
    // This line returns the server response as a JavaScript string due to the ".text()"
    .then(fileResponse => fileResponse.text())

    // "htmlContent" is a parameter representing the HTML content of the "darkmode.html" file
    .then(htmlContent => {

        // This line inserts the HTML into "darkmode-container"
        document.getElementById("darkmode-container").innerHTML = htmlContent;

        // This line calls the function after "darkmode.html" has been instered into the webpage
        initializeDarkMode();
    });