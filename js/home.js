
/* Harbour View Hotel
   - JavaScript Interaction */

document.addEventListener("DOMContentLoaded", function () {

    const welcomeButton = document.getElementById("welcome-button");
    const welcomeMessage = document.getElementById("welcome-message");

    welcomeButton.addEventListener("click", function () {

        if (welcomeMessage.hidden) {
            welcomeMessage.textContent =
                "Thank you for visiting Harbour View Hotel!";

            welcomeMessage.hidden = false;
            welcomeButton.textContent = "Hide Welcome Message";

        } else {
            welcomeMessage.hidden = true;
            welcomeButton.textContent = "Show Welcome Message";
        }

    });

});
