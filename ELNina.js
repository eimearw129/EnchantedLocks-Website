// Contact Form
let contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault();
        let name = document.getElementById("name").value.trim();

        if (name === "") {
            alert("Please enter your name.");
            return;
        }

        alert("Thanks for reaching out, " + name + "!");
        this.reset();
    });
}

// Booking Form
let bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    bookingForm.addEventListener("submit", function(e) {
        e.preventDefault();
        let name = document.getElementById("name").value.trim();

        if (name === "") {
            alert("Please enter your name.");
            return;
        }

        alert("Thanks, " + name + "! Nina has received your appointment request. If you have any questions, please go to our contact page!");
        this.reset();
    });
}

// Light / Dark Mode Toggle
let themeBtn = document.getElementById("themeBtn");

// Apply saved theme on page load
if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-mode");
    if (themeBtn) themeBtn.textContent = "Dark Mode";
} else {
    if (themeBtn) themeBtn.textContent = "Light Mode";
}

if (themeBtn) {
    themeBtn.addEventListener("click", function() {
        document.body.classList.toggle("light-mode");

        if (document.body.classList.contains("light-mode")) {
            themeBtn.textContent = "Dark Mode";
            localStorage.setItem("theme", "light");
        } else {
            themeBtn.textContent = "Light Mode";
            localStorage.setItem("theme", "dark");
        }
    });
}