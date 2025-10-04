document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('how-to-buy-modal');
  const openButtons = document.querySelectorAll('.js-how-to-buy-trigger');
  const closeButton = document.querySelector('.how-to-buy-modal-close');

  // Si los elementos no existen, no continuamos para evitar errores.
  if (!modal || openButtons.length === 0 || !closeButton) {
    console.warn('Elementos del modal "Cómo Comprar" no encontrados. La funcionalidad no estará activa.');
    return;
  }

  const openModal = (e) => {
    e.preventDefault(); // Evita que los enlaces <a> naveguen a '#'
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Evita el scroll del fondo
  };

  const closeModal = () => {
    modal.style.display = 'none';
    document.body.style.overflow = ''; // Restaura el scroll
  };

  // Asignar evento a todos los botones que abren el modal
  openButtons.forEach(button => {
    button.addEventListener('click', openModal);
  });

  // Evento para el botón de cerrar
  closeButton.addEventListener('click', closeModal);

  // Evento para cerrar haciendo clic fuera del contenido
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });
});

/*

*/
