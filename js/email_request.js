    src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"
    
    emailjs.init({
        publicKey: "2YieFy6NeArO2GsoD"
    });

    const contactForm = document.getElementById("contact-form");

    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const button = document.getElementById("submit-btn");
        const status = document.getElementById("form-status");

        button.disabled = true;
        button.textContent = "Sending...";

        emailjs.sendForm(
            "service_z1hqxmw",
            "template_g0rconn",
            contactForm
        )
        .then(function() {
            status.textContent =
                "Your message has been sent successfully!";
            status.style.color = "green";

            contactForm.reset();
        })
        .catch(function(error) {
            status.textContent =
                "Message could not be sent. Please try again.";
            status.style.color = "red";

            console.error("Email error:", error);
        })
        .finally(function() {
            button.disabled = false;
            button.textContent = "Send Message";
        });
    });

