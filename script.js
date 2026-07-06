// ==========================
// DARK MODE
// ==========================
function toggleDark() {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        localStorage.setItem("theme", "light");
    } else {
        localStorage.setItem("theme", "dark");
    }
}

// ==========================
// MOBILE MENU
// ==========================
function toggleMenu() {
    document.getElementById("nav").classList.toggle("active");
}

// ==========================
// PROJECT FILTER
// ==========================
function filter(category) {
    let cards = document.querySelectorAll(".card");
    cards.forEach(card => {
        if (category === "all") {
            card.style.display = "block";
        } else {
            card.style.display = card.classList.contains(category) ? "block" : "none";
        }
    });
}

// ==========================
// EMAILJS - CONTACT FORM
// ==========================
function initEmailJS() {
    // ←←←←←←←←←← REPLACE THESE WITH YOUR REAL VALUES ←←←←←←←←←←
    const PUBLIC_KEY = "YOUR_PUBLIC_KEY";
    const SERVICE_ID = "YOUR_SERVICE_ID";
    const TEMPLATE_ID = "YOUR_TEMPLATE_ID";

    emailjs.init(PUBLIC_KEY);

    const form = document.getElementById("contact-form");

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            const submitBtn = this.querySelector("button[type='submit']");
            const originalText = submitBtn.textContent;

            submitBtn.textContent = "Sending...";
            submitBtn.disabled = true;

            emailjs.send(SERVICE_ID, TEMPLATE_ID, {
                from_name: this.from_name.value,
                from_email: this.from_email.value,
                message: this.message.value
            })
            .then(function () {
                alert("Message sent successfully! ✅");
                form.reset();
            })
            .catch(function (error) {
                console.error("EmailJS Error:", error);
                alert("Failed to send message. Please try again.");
            })
            .finally(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            });
        });
    }
}

// ==========================
// INIT ON PAGE LOAD
// ==========================
window.onload = function () {

    // Load Theme
    if (localStorage.getItem("theme") === "light") {
        document.body.classList.add("light");
    }

    // Typing Effect
    if (document.querySelector("#typed")) {
        new Typed("#typed", {
            strings: ["Document Controller", "IT Support Specialist", "Safety Engineer", "Software Entrepreneur"],
            typeSpeed: 60,
            backSpeed: 40,
            loop: true
        });
    }

    // AOS Animation
    AOS.init({
        duration: 1000,
        once: true
    });

    // Initialize EmailJS
    initEmailJS();
};

// ==========================
// SMOOTH SCROLL
// ==========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) target.scrollIntoView({ behavior: "smooth" });
    });
});
