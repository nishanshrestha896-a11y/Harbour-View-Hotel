
document.addEventListener("DOMContentLoaded", function () {

    const roomButtons = [
        {
            button: document.getElementById("view-standard"),
            details: document.getElementById("standard-details")
        },
        {
            button: document.getElementById("view-deluxe"),
            details: document.getElementById("deluxe-details")
        },
        {
            button: document.getElementById("view-family"),
            details: document.getElementById("family-details")
        }
    ];

  
    roomButtons.forEach(function (room) {
      
        if (!room.button || !room.details) {
            return;
        }

        room.button.addEventListener("click", function () {

            if (room.details.hidden) {
                room.details.hidden = false;
               room.button.textContent = "Hide Details";
                room.button.setAttribute("aria-expanded", "true");

            } else {

                room.details.hidden = true;
                room.button.textContent = "View Details";
                room.button.setAttribute("aria-expanded", "false");
            }

        });

    });

});
