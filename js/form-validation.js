document.addEventListener('DOMContentLoaded', function () {
  // --- FORMULARIO DE CONTACTO ---
  const contactForm = document.getElementById('contact_form');
  if (contactForm) {
    const formStatus = document.createElement('div');
    contactForm.parentNode.insertBefore(formStatus, contactForm.nextSibling);

    contactForm.addEventListener('submit', function (e) {
      // Ya no prevenimos el envío por defecto, solo si la validación falla.

      formStatus.innerHTML = '';
      formStatus.className = '';

      let valid = true;

      const email = contactForm.email;
      if (!email.value || !email.checkValidity()) {
        showContactError('Por favor ingresa un correo válido.');
        valid = false;
      }

      const message = contactForm.message;
      if (!message.value || message.value.length < 10) {
        showContactError('La consulta debe tener al menos 10 caracteres.');
        valid = false;
      }

      const celular = contactForm.celular;
      if (celular.value && !celular.checkValidity()) {
        showContactError('El número debe tener entre 7 y 15 dígitos, puede iniciar con +.');
        valid = false;
      }

      // Si la validación falla, AHORA SÍ prevenimos el envío.
      if (!valid) {
        e.preventDefault();
      }
    });

    function showContactError(message) {
      formStatus.className = 'error-message';
      formStatus.innerHTML += `<p>${message}</p>`;
    }
  }

  // --- FORMULARIO DE NEWSLETTER ---
  const newsletterForm = document.getElementById('newsletter_form');
  if (newsletterForm) {
    const handleNewsletterSubmit = function (e) {
      e.preventDefault();
      newsletterForm.querySelectorAll('.error-message, .success-message').forEach(msg => msg.remove());

      let valid = true;
      const email = newsletterForm.email;
      const emailValue = email.value.trim().toLowerCase();

      if (!emailValue || !email.checkValidity()) {
        showNewsletterMessage(email, 'Por favor ingresa un correo electrónico válido.', 'error-message');
        valid = false;
      }

      let storedEmails = JSON.parse(localStorage.getItem('newsletterEmails') || '[]');
      if (storedEmails.includes(emailValue)) {
        showNewsletterMessage(email, 'Este correo ya fue registrado en esta sesión.', 'error-message');
        valid = false;
      }

      if (valid) {
        storedEmails.push(emailValue);
        localStorage.setItem('newsletterEmails', JSON.stringify(storedEmails));

        showNewsletterMessage(email, '¡Registro exitoso! Pronto recibirás novedades.', 'success-message');
        // Opcional: enviar a Formspree de forma asíncrona también
        // fetch(newsletterForm.action, { method: 'POST', body: new FormData(newsletterForm), headers: { 'Accept': 'application/json' }});
        setTimeout(() => {
          newsletterForm.reset();
          const successMsg = newsletterForm.querySelector('.success-message');
          if (successMsg) successMsg.remove();
        }, 1200);
      }
    };

    newsletterForm.addEventListener('submit', handleNewsletterSubmit);
  }

  function showNewsletterMessage(input, message, className) {
    const span = document.createElement('span');
    span.className = className;
    span.textContent = message;
    input.parentNode.insertBefore(span, input.nextSibling);
  }
});