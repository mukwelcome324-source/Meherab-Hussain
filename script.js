document.addEventListener("DOMContentLoaded", function () {

    // TYPING ANIMATION
    const typingText = document.getElementById("typing-text");

    if (typingText) {
        const word = "Multidisciplinary AI Technologist";
        let charIndex = 0;
        let deleting = false;

        function typeEffect() {
            charIndex += deleting ? -1 : 1;
            typingText.textContent = word.substring(0, charIndex);

            let speed = deleting ? 50 : 100;

            if (!deleting && charIndex === word.length) {
                deleting = true;
                speed = 1500;
            } else if (deleting && charIndex === 0) {
                deleting = false;
                speed = 400;
            }

            setTimeout(typeEffect, speed);
        }

        typeEffect();
    }

    // MOBILE MENU
    const menuBtn = document.getElementById("menu-btn");
    const navbar = document.getElementById("navbar");

    if (menuBtn && navbar) {
        menuBtn.addEventListener("click", function () {
            navbar.classList.toggle("active");
            const icon = menuBtn.querySelector("i");
            icon.classList.toggle("fa-bars");
            icon.classList.toggle("fa-xmark");
        });

        navbar.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navbar.classList.remove("active");
                const icon = menuBtn.querySelector("i");
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            });
        });
    }

    // CONTACT FORM
    const contactForm = document.getElementById("contact-form");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("contact-name").value.trim();
            const email = document.getElementById("contact-email").value.trim();
            const subject = document.getElementById("contact-subject").value.trim();
            const message = document.getElementById("contact-message").value.trim();

            if (!name || !email || !subject || !message) {
                alert("Please fill in all fields.");
                return;
            }

            const receiver = "fmy562039@gmail.com";

            const body =
                "Name: " + name +
                "\nEmail: " + email +
                "\n\nMessage: " + message;

            const mailto =
                "mailto:" + receiver +
                "?subject=" + encodeURIComponent(subject) +
                "&body=" + encodeURIComponent(body);

            window.location.href = mailto;
        });
    }
});
