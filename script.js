
// 1. Get the contact form
const form = document.getElementById("contact-form");

// 2. Listen for form submission
form.addEventListener("submit", function(event) {

    // Stop the default form submission
    event.preventDefault();

    // Get values from input fields
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Check whether all fields are filled
    if (name === "" || email === "" || message === "") {
        alert("Please fill in all fields.");
        return;
    }

    // Check email format
    if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email address.");
        return;
    }

    // Show success message
    alert("Thank you, " + name + "! Your message has been received.");

    // Clear the form
    form.reset();
});

// 3. Update footer year automatically
document.getElementById("year").textContent = new Date().getFullYear();


// 4. Mobile navigation menu
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.querySelector("nav ul");

// Open and close menu
menuToggle.addEventListener("click", function() {
    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close menu after clicking a navigation link
const navLinks = navMenu.querySelectorAll("a");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        navMenu.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});
