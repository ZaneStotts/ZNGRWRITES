// This line creates an asynchronous function called "loadFooter" responsible for loading footer
async function loadFooter() {

    // This try statement attempts to execute the code inside it
    // If an error occurs inside the code block, the script will control it through a catch block at the bottom
    try {

        // This line requests footer HTML and waits for the response
        // Response is stored in constant variable called "requestFooter"
        const requestFooter = await fetch("/footer/footer.html");

        // This if statement tells script to throw error if the footer HTML request returns false
        if (!requestFooter.ok) {
            throw new Error("Footer could not be loaded.");
        }

        // This line requests the footer HTML as a string and stores it in the constant variable "footerHtml"
        const footerHtml = await requestFooter.text();

        // This line displays the footer HTML in the "footer-container" element by inserting the string requested in the previous line
        document.getElementById("footer-container").innerHTML = footerHtml;

    // This catch block displays an error in the browser console if one occurs
    } catch (error) {
        console.error("Error loading footer:", error);
    }
}

// Calls the loadFooter function to begin loading website footer
loadFooter();