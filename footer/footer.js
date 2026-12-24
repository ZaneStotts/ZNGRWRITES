async function loadFooter() {
    try {
        const response = await fetch("/footer/footer.html");

        if (!response.ok) {
            throw new Error("Footer could not be loaded.");
        }

        const html = await response.text();

        document.getElementById("footer-container").innerHTML = html;

    } catch (error) {
        console.error("Error loading footer:", error);
    }
}

loadFooter();