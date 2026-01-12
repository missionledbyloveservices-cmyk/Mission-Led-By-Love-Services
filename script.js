// Basic client-side form handling.
// Configure `ENDPOINT` to your server/third-party endpoint (Netlify Functions, Formspree, your API).
// If no endpoint is set, the script will open a mailto fallback.

const ENDPOINT = ""; // e.g. "https://example.com/api/request-quote" or Formspree URL

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("quoteForm");
  const status = document.getElementById("formStatus");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.textContent = "Sending…";

    const data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      address: form.address.value.trim(),
      service: form.service.value,
      notes: form.notes.value.trim(),
      submittedAt: new Date().toISOString()
    };

    // Basic validation
    if (!data.name || !data.email || !data.phone || !data.service) {
      status.textContent = "Please fill required fields: name, email, phone, and service.";
      return;
    }

    try {
      if (ENDPOINT) {
        const res = await fetch(ENDPOINT, {
          method: "POST",
          headers: {"Content-Type":"application/json"},
          body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error("Network response not ok");
        status.textContent = "Thank you — your request has been sent. We'll contact you soon.";
        form.reset();
      } else {
        // Fallback: open user's email client prefilled
        const subject = encodeURIComponent("Quote request from " + data.name);
        const body = encodeURIComponent(
          `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nAddress: ${data.address}\nService: ${data.service}\n\nNotes:\n${data.notes}`
        );
        window.location.href = `mailto:MLS1499103@gmail.com?subject=${subject}&body=${body}`;
        status.textContent = "Opening email client…";
      }
    } catch (err) {
      console.error(err);
      status.textContent = "Sorry, something went wrong. Please try again or contact us by phone.";
    }
  });
});
