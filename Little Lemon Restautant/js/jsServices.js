// Example JS: simple alert on contact form submit
document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Thank you for contacting Little Lemon! We will get back to you soon.");
            form.reset();
        });
    }
});
