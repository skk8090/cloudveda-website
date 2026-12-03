const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();

  const subject = encodeURIComponent("CloudVeda website enquiry - " + service);
  const body = encodeURIComponent(
    "Name: " + name + "\nEmail: " + email + "\nService: " + service + "\n\nProject details:\n" + message
  );

  document.getElementById("formStatus").textContent =
    "Your email app should open with the enquiry details. Please review and send the email.";
  window.location.href = "mailto:hello@clouveda.store?subject=" + subject + "&body=" + body;
});
