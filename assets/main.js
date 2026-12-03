// Small progressive enhancement: update the footer year and explain the demo form behavior.
document.querySelectorAll("[data-year]").forEach((node) => {
  node.textContent = new Date().getFullYear();
});

const contactForm = document.querySelector("form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = document.querySelector("[data-form-status]");
    if (status) {
      status.textContent = "The form is accessible and validated, but it is not connected to a message service yet.";
    }
  });
}
