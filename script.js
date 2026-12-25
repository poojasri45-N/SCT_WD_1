const navbar = document.getElementById("navbar");

const pages = document.querySelectorAll(".page");
const navButtons = document.querySelectorAll(".nav-links button");

// Scroll to the selected section
function showPage(pageId) {
    const target = document.getElementById(pageId);

    if (target) {
        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}

// Navigation button clicks
navButtons.forEach(button => {
    button.addEventListener("click", () => {
        showPage(button.dataset.page);
    });
});

// Buttons inside the website
document.querySelectorAll("[data-open-page]").forEach(button => {
    button.addEventListener("click", () => {
        showPage(button.dataset.openPage);
    });
});

// Update active navigation item while scrolling
function updateActiveMenu() {
    const scrollPosition = window.scrollY + navbar.offsetHeight + 100;

    let currentPage = "home";

    pages.forEach(page => {
        if (scrollPosition >= page.offsetTop) {
            currentPage = page.id;
        }
    });

    navButtons.forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === currentPage
        );
    });
}

// Navbar background changes on scroll
window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);

    updateActiveMenu();
}, { passive: true });

// Set the correct menu item when the website loads
updateActiveMenu();

// Contact form demonstration
document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("formMessage").textContent =
        "Thank you! Your message has been submitted.";

    this.reset();
});
