/* ----------------------------------------------------
   Smooth Scrolling for Navigation Links
---------------------------------------------------- */
document.querySelectorAll('.main-nav a').forEach(link => {
    link.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});

/* ----------------------------------------------------
   Mobile Menu Toggle (optional)
---------------------------------------------------- */
const menuButton = document.getElementById("menu-button");
const navLinks = document.querySelector(".nav-links");

if(menuButton) {
    menuButton.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}


/* ----------------------------------------------------
   Contact Form Validation
---------------------------------------------------- */
const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        const name = document.querySelector("#name").value.trim();
        const email = document.querySelector("#email").value.trim();
        const message = document.querySelector("#message").value.trim();

        if (name === "" || email === "" || message === "") {
            alert("Please fill out all fields before submitting.");
            e.preventDefault();
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            alert("Please enter a valid email address.");
            e.preventDefault();
        }
    });
}

/* ----------------------------------------------------
   Project Hover Effect Enhancement
---------------------------------------------------- */
const projectItems = document.querySelectorAll(".project-item");

projectItems.forEach(item => {
    item.addEventListener("mouseenter", () => {
        item.style.transform = "translateY(-10px)";
    });

    item.addEventListener("mouseleave", () => {
        item.style.transform = "translateY(0)";
    });
});

/* ----------------------------------------------------
   Fade-in Reveal Animations on Scroll
---------------------------------------------------- */
const revealElements = document.querySelectorAll(".profile-card, .project-item, .contact-form");

function revealOnScroll() {
    const triggerBottom = window.innerHeight * 0.85;

    revealElements.forEach(el => {
        const boxTop = el.getBoundingClientRect().top;
        if (boxTop < triggerBottom) {
            el.classList.add("show");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();
