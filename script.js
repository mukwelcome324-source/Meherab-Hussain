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
        const icon = menuBtn.querySelector("i");

        menuBtn.addEventListener("click", function () {
            navbar.classList.toggle("active");
            icon.classList.toggle("fa-bars");
            icon.classList.toggle("fa-xmark");
        });

        navbar.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navbar.classList.remove("active");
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

            const get = function (id) {
                return document.getElementById(id).value.trim();
            };

            const body =
                "Name: " + get("contact-name") +
                "\nEmail: " + get("contact-email") +
                "\n\nMessage: " + get("contact-message");

            window.location.href =
                "mailto:fmy562039@gmail.com" +
                "?subject=" + encodeURIComponent(get("contact-subject")) +
                "&body=" + encodeURIComponent(body);
        });
    }
});
