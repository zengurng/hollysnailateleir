// ================================
// Holly's Nail Atelier
// script.js
// ================================

// Smooth fade-in animation
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, {
    threshold: 0.15
});

sections.forEach((section) => {
    section.style.opacity = "0";
    section.style.transform = "translateY(40px)";
    section.style.transition = "all .8s ease";
    observer.observe(section);
});

// Button click animation
document.querySelectorAll(".pink-btn").forEach(button => {

    button.addEventListener("mouseenter", () => {
        button.style.transform = "scale(1.05)";
    });

    button.addEventListener("mouseleave", () => {
        button.style.transform = "scale(1)";
    });

});

// Gallery image animation
document.querySelectorAll(".gallery img").forEach(image => {

    image.addEventListener("click", () => {

        image.animate([
            { transform: "scale(1)" },
            { transform: "scale(1.08)" },
            { transform: "scale(1)" }
        ], {
            duration: 350
        });

    });

});

// Welcome message
window.onload = () => {

    console.log("Welcome to Holly's Nail Atelier 💗");

};