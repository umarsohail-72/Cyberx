// ==========================================================================
// CyberX - Contact Form Validation (Client-Side)
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("contactStatus");
  if (!form || !status) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value.trim();
    const msg = document.getElementById("contactMsg").value.trim();

    if (!name || !email.includes("@") || !subject || !msg) {
      status.style.color = "var(--accent-rose)";
      status.textContent = "✗ Please complete all fields with a valid email address.";
      return;
    }

    status.style.color = "var(--accent-emerald)";
    status.textContent = `✓ Validation passed! Thank you, ${name}. (Note: Frontend demo only — no backend server is connected.)`;
    form.reset();
  });
});
