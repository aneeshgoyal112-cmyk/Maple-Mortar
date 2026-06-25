/* =========================================
   MAPLE & MORTAR INTERACTIONS
========================================= */


/* -----------------------------
   1. SMOOTH SCROLL (enhanced)
------------------------------ */

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});


/* -----------------------------
   2. NAVBAR STYLE ON SCROLL
------------------------------ */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = "0 6px 20px rgba(0,0,0,0.1)";
        navbar.style.background = "rgba(255,255,255,0.98)";
    } else {
        navbar.style.boxShadow = "0 2px 15px rgba(0,0,0,0.05)";
        navbar.style.background = "rgba(255,255,255,0.95)";
    }
});


/* -----------------------------
   3. SCROLL REVEAL ANIMATION
------------------------------ */

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

const hiddenElements = document.querySelectorAll(
    ".menu-card, .testimonial-card, .gallery-item, .about-content"
);

hiddenElements.forEach(el => {
    el.classList.add("hidden");
    observer.observe(el);
});


/* -----------------------------
   4. ACTIVE NAV LINK HIGHLIGHT
------------------------------ */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});