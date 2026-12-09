
/* Harbour View Hotel
   - JavaScript Interaction */

document.addEventListener("DOMContentLoaded", function () {

    const welcomeButton = document.getElementById("welcome-button");
    const welcomeMessage = document.getElementById("welcome-message");

    welcomeButton.addEventListener("click", function () {

        if (welcomeMessage.hidden) {
            welcomeMessage.textContent =
                "Welcome to Harbour View Hotel, where the beauty of the coast meets the warmth of home. We're delighted to welcome you and look forward to making your stay truly unforgettable. Relax, unwind and make beautiful memories.";

            welcomeMessage.hidden = false;
            welcomeButton.textContent = "Hide Welcome Message";

        } else {
            welcomeMessage.hidden = true;
            welcomeButton.textContent = "Show Welcome Message";
        }

    });

});
