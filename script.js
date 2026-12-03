// Contact form functionality
const form = document.querySelector("#contactForm");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const formMessage = document.querySelector("#formMessage");

        if (formMessage) {
            formMessage.textContent = "Thank you! Your message has been received.";
        }

        form.reset();
    });
}