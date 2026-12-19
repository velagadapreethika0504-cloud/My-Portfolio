
// ====================================
// MOBILE NAVIGATION
// ====================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("active");

        menuBtn.setAttribute("aria-expanded", String(isOpen));

        menuBtn.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

    });

}


// ====================================
// CLOSE MOBILE MENU AFTER NAVIGATION
// ====================================

if (navLinks && menuBtn) {

    const navigationLinks = navLinks.querySelectorAll("a");

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuBtn.setAttribute("aria-expanded", "false");

            menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';

        });

    });

}


// ====================================
// TYPING ANIMATION
// ====================================

const typingText = document.getElementById("typingText");

const roles = [
    "Frontend Developer",
    "Web Designer",
    "B.Tech Student"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeRole() {

    if (!typingText) return;

    const currentRole = roles[roleIndex];

    typingText.textContent =
        currentRole.substring(0, charIndex);

    if (!deleting && charIndex < currentRole.length) {

        charIndex++;

        setTimeout(typeRole, 100);

    }

    else if (deleting && charIndex > 0) {

        charIndex--;

        setTimeout(typeRole, 55);

    }

    else {

        deleting = !deleting;

        if (!deleting) {

            roleIndex = (roleIndex + 1) % roles.length;

        }

        setTimeout(typeRole, deleting ? 1100 : 250);

    }

}

typeRole();


// ====================================
// SCROLL REVEAL ANIMATION
// ====================================

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("revealed");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );

    revealItems.forEach(function (item) {

        observer.observe(item);

    });

}

else {

    revealItems.forEach(function (item) {

        item.classList.add("revealed");

    });

}


// ====================================
// BACK TO TOP BUTTON
// ====================================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {

    if (backToTop) {

        backToTop.classList.toggle(
            "show",
            window.scrollY > 350
        );

    }

});

if (backToTop) {

    backToTop.addEventListener("click", function () {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}


// ====================================
// CONTACT FORM
// ====================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document
            .getElementById("senderName")
            .value.trim();

        const email = document
            .getElementById("senderEmail")
            .value.trim();

        const message = document
            .getElementById("senderMessage")
            .value.trim();

        const formMessage = document.getElementById("formMessage");

        if (!name || !email || !message) {

            if (formMessage) {
                formMessage.textContent =
                    "Please complete all fields.";
            }

            return;

        }

        const subject = encodeURIComponent(
            "Portfolio message from " + name
        );

        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );

        if (formMessage) {
            formMessage.textContent =
                "Opening your email application...";
        }

        window.location.href =
            "mailto:velagadapreethika0504@gmail.com" +
            "?subject=" + subject +
            "&body=" + body;

    });

}


// ====================================
// AUTOMATIC COPYRIGHT YEAR
// ====================================

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}
