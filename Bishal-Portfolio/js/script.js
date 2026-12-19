
// =====================================
// BISHAL OLI - PERSONAL PORTFOLIO
// Main JavaScript Functionality
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    // 1. MOBILE NAVIGATION MENU
    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    if (menuBtn && navLinks) {
        menuBtn.addEventListener("click", () => {
            navLinks.classList.toggle("active");

            const icon = menuBtn.querySelector("i");

            if (icon) {
                icon.classList.toggle("fa-bars");
                icon.classList.toggle("fa-xmark");
            }
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");

                const icon = menuBtn.querySelector("i");

                if (icon) {
                    icon.classList.add("fa-bars");
                    icon.classList.remove("fa-xmark");
                }
            });
        });
    }


    // 2. TYPING ANIMATION
    const typingText = document.getElementById("typingText");

    if (typingText) {
        const words = [
            "Web Developer",
            "Network Engineer",
            "Computer Engineering Student",
            "Tech Enthusiast"
        ];

        let wordIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeEffect() {
            const currentWord = words[wordIndex];

            if (deleting) {
                charIndex--;
            } else {
                charIndex++;
            }

            typingText.textContent =
                currentWord.substring(0, charIndex);

            let speed = deleting ? 50 : 100;

            if (!deleting && charIndex === currentWord.length) {
                deleting = true;
                speed = 1500;
            } else if (deleting && charIndex === 0) {
                deleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                speed = 400;
            }

            setTimeout(typeEffect, speed);
        }

        typeEffect();
    }


    // 3. NAVBAR SCROLL EFFECT
    const header = document.querySelector(".header");

    function handleNavbarScroll() {
        if (header) {
            header.classList.toggle("scrolled", window.scrollY > 50);
        }
    }

    window.addEventListener("scroll", handleNavbarScroll);
    handleNavbarScroll();


    // 4. ACTIVE NAVIGATION LINK
    const sections = document.querySelectorAll("section[id]");

    const navigationLinks = document.querySelectorAll(
        ".nav-links a[href^='#']"
    );

    function updateActiveLink() {
        let currentSection = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute("id");
            }
        });

        navigationLinks.forEach(link => {
            link.classList.remove("active-link");

            if (
                link.getAttribute("href") ===
                `#${currentSection}`
            ) {
                link.classList.add("active-link");
            }
        });
    }

    window.addEventListener("scroll", updateActiveLink);
    updateActiveLink();


    // 5. FORMSPREE CONTACT FORM
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", async event => {

            event.preventDefault();

            const name = contactForm.querySelector(
                '[name="name"], #name'
            );

            const email = contactForm.querySelector(
                '[name="email"], #email'
            );

            const subject = contactForm.querySelector(
                '[name="subject"], #subject'
            );

            const message = contactForm.querySelector(
                '[name="message"], #message'
            );

            const submitButton = contactForm.querySelector(
                'button[type="submit"], input[type="submit"]'
            );

            // Check required fields
            if (!name || !email || !subject || !message) {
                alert("Contact form fields are not configured correctly.");
                return;
            }

            // Empty field validation
            if (
                !name.value.trim() ||
                !email.value.trim() ||
                !subject.value.trim() ||
                !message.value.trim()
            ) {
                alert("Please fill in all fields.");
                return;
            }

            // Email validation
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email.value.trim())) {
                alert("Please enter a valid email address.");
                email.focus();
                return;
            }

            // Save original button text
            const originalButtonText = submitButton
                ? submitButton.textContent
                : "";

            try {

                // Disable button while sending
                if (submitButton) {
                    submitButton.disabled = true;
                    submitButton.textContent = "Sending...";
                }

                // Send form data to Formspree
                const response = await fetch(contactForm.action, {
                    method: "POST",

                    body: new FormData(contactForm),

                    headers: {
                        Accept: "application/json"
                    }
                });

                if (response.ok) {

                    alert(
                        "Thank you, " +
                        name.value.trim() +
                        "! Your message has been sent successfully."
                    );

                    contactForm.reset();

                } else {

                    let errorMessage =
                        "Message could not be sent. Please try again.";

                    try {
                        const result = await response.json();

                        if (result.errors) {
                            errorMessage = result.errors
                                .map(error => error.message)
                                .join("\n");
                        }
                    } catch (error) {
                        // Keep the default error message
                    }

                    alert(errorMessage);
                }

            } catch (error) {

                alert(
                    "Network error! Please check your internet connection and try again."
                );

                console.error("Formspree Error:", error);

            } finally {

                // Restore submit button
                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.textContent = originalButtonText;
                }

            }

        });

    }


    // 6. BACK TO TOP BUTTON
    const backToTop = document.getElementById("backToTop");

    if (backToTop) {

        window.addEventListener("scroll", () => {
            backToTop.style.display =
                window.scrollY > 400 ? "flex" : "none";
        });

        backToTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });

    }

});
