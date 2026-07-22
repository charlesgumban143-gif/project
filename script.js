document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  const messageBox = document.getElementById('form-message');

  if (!form || !messageBox) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      messageBox.textContent = 'Please fill in all fields before submitting.';
      return;
    }

    messageBox.textContent = `Thank you, ${name}! Your message has been received.`;
    form.reset();
  });
});
