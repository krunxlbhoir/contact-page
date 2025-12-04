document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('.contact-form');
  const btn = document.querySelector('.btn-submit');
  const btnText = btn.querySelector('span');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Basic Validation
    const formData = new FormData(form);
    let valid = true;
    formData.forEach((value) => {
      if (!value) valid = false;
    });

    if (!valid) {
      alert('Please fill out all fields.');
      return;
    }

    // UX: Loading state
    const originalText = btnText.innerText;
    btnText.innerText = 'Sending...';
    btn.disabled = true;
    btn.style.opacity = '0.7';

    // Simulate API call
    setTimeout(() => {
      alert('Message sent successfully!');
      form.reset();
      
      // Reset button
      btnText.innerText = originalText;
      btn.disabled = false;
      btn.style.opacity = '1';
    }, 1500);
  });
});