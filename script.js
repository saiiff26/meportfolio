// Simple contact form handler (just for demo, doesn't actually send emails)
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    document.getElementById('formMessage').textContent = "Thank you for reaching out! I'll get back to you soon.";
    this.reset();
});
