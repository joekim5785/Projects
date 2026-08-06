const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {
    event.preventDefault(); // Prevents the page from reloading
    alert("Thank you! Your message has been submitted.");
});
