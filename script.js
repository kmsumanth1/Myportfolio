/* ================= SMOOTH SCROLL ================= */
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        targetSection.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

/* ================= ACTIVE NAV LINK ================= */
const sections = document.querySelectorAll('section, header');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (pageYOffset >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});
/* ================= CONTACT FORM VALIDATION ================= */
const form = document.getElementById("contactForm");
const statusText = document.getElementById("formStatus");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        statusText.style.color = "red";
        statusText.textContent = "Please fill in all fields.";
        return;
    }

    if (!email.includes("@")) {
        statusText.style.color = "red";
        statusText.textContent = "Please enter a valid email address.";
        return;
    }

    statusText.style.color = "lightgreen";
    statusText.textContent = "Message sent successfully!";
    form.reset();
});
