/* ==========================================
   RITHISH R - PORTFOLIO JAVASCRIPT
========================================== */


/* ---------- 1. MOBILE NAVIGATION ---------- */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});


/* ---------- 2. CLOSE MENU AFTER CLICK ---------- */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    });

});


/* ---------- 3. SCROLL REVEAL ANIMATION ---------- */

// Select sections and individual elements

const revealElements = document.querySelectorAll(
    ".section-padding, .quote-section, .hero-main"
);

// Add reveal class

revealElements.forEach(element => {

    element.classList.add("reveal");

});


// Create observer

const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

            observer.unobserve(entry.target);

        }

    });

}, {

    threshold: 0.12

});


// Observe all elements

revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* ---------- 4. FOOTER CURRENT YEAR ---------- */

// Automatically update footer year

const footerYear = document.querySelector(".footer-bottom p");

if (footerYear) {

    footerYear.textContent =
        `© ${new Date().getFullYear()} RITHISH R. ALL RIGHTS RESERVED.`;

}


/* ---------- 5. CONSOLE MESSAGE ---------- */

console.log(
    "Welcome to Rithish R's Personal Portfolio!"
);

console.log(
    "Designed with HTML, CSS and JavaScript."
);