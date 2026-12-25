function showSection(id, button) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
    if (button) {
        document.querySelectorAll(".nav-links button")
            .forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");
    }
}
// Change navbar when scrolling
window.addEventListener("scroll", function() {
    const navbar = document.querySelector(".navbar");
    navbar.classList.toggle("scrolled", window.scrollY > 50);
    // Highlight the section currently visible
    let sections = document.querySelectorAll("section[id]");
    let current = "home";
    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 150) {
            current = section.id;
        }
    });
    document.querySelectorAll(".nav-links button").forEach(button => {
        button.classList.remove("active");

        if (button.textContent.toLowerCase() === current) {
            button.classList.add("active");
        }
    });
});
// Contact form demo
function sendMessage(event) {
    event.preventDefault();
    alert("Thank you! Your message has been received.");
    event.target.reset();
}
