// appointment.js

const form = document.getElementById("appointment-form");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const doctor = document.getElementById("doctor").value;
        const date = document.getElementById("date").value;

        if (!name || !phone || !doctor || !date) {
            alert("Please fill all fields");
            return;
        }

        alert("✅ Appointment booked successfully!");
        form.reset();
    });
}
