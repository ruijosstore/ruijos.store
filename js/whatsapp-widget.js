document.addEventListener('DOMContentLoaded', () => {
  const config = window.CLIENT_CONFIG;
  if (!config || !config.contact || !config.brandName) {
    console.error('CLIENT_CONFIG no está definido o incompleto.');
    return;
  }

  const widget = document.getElementById('whatsapp-widget');
  if (widget) {
    const message = `Hola ${config.brandName}, tengo una consulta sobre sus productos...`;
    // Construimos el enlace dinámicamente
    const whatsappNumber = config.contact.whatsapp.replace(/\D/g, '');
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    widget.href = whatsappUrl;

    // Hacemos visible el botón con una pequeña demora para el efecto
    setTimeout(() => {
      widget.classList.add('visible');
    }, 500); // 500ms de espera
  }
});