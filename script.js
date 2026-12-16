// SHOW BOOKING FORM WHEN SELECT A SLOT IS CLICKED

const slotButtons = document.querySelectorAll(".book-workshop");
const bookingSection = document.getElementById("booking");
const workshopSelect = document.getElementById("workshopName");

slotButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedWorkshop = button.dataset.workshop;

        // Show the booking section
        bookingSection.hidden = false;

        // Automatically select the clicked workshop
        workshopSelect.value = selectedWorkshop;

        // Scroll to the booking form
        bookingSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});