
document.addEventListener("DOMContentLoaded", () => {

    // 1. Scroll Reveal Animation
    const revealElements = document.querySelectorAll(
        ".section, .section-header, .about-content, .skill-card, .education-item, .experience-card, .project-card, .service-card, .contact-content"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    // 2. Intersection Observer
    const revealObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    // 3. Staggered Card Animation
    const cardGroups = document.querySelectorAll(
        ".skills-grid, .projects-grid, .services-grid"
    );

    cardGroups.forEach(group => {

        const cards = group.children;

        Array.from(cards).forEach((card, index) => {
            card.style.transitionDelay = `${index * 100}ms`;
        });

    });


    // 4. Image Hover Effect
    const profileImage = document.querySelector(".profile-card");

    if (profileImage) {
        profileImage.addEventListener("mouseenter", () => {
            profileImage.style.transform = "translateY(-8px)";
        });

        profileImage.addEventListener("mouseleave", () => {
            profileImage.style.transform = "translateY(0)";
        });
    }

});
