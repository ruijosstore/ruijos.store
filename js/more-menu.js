document.addEventListener('DOMContentLoaded', () => {
  const moreMenuToggle = document.getElementById('more-menu-toggle');
  const moreMenuPanel = document.getElementById('more-menu-panel');
  const moreMenuClose = document.getElementById('more-menu-close');

  if (!moreMenuToggle || !moreMenuPanel || !moreMenuClose) {
    console.warn('Elementos del menú "Más" no encontrados. La funcionalidad no estará activa.');
    return;
  }

  const openPanel = () => {
    moreMenuPanel.classList.add('open');
    moreMenuPanel.setAttribute('aria-hidden', 'false');
    // Movemos el foco al botón de cerrar para una navegación accesible.
    moreMenuClose.focus();
  };

  const closePanel = () => {
    moreMenuPanel.classList.remove('open');
    moreMenuPanel.setAttribute('aria-hidden', 'true');
    // Devolvemos el foco al botón que abrió el panel.
    moreMenuToggle.focus();
  };

  moreMenuToggle.addEventListener('click', (e) => {
    e.stopPropagation(); // Evita que el clic se propague al 'document'
    const isOpen = moreMenuPanel.classList.contains('open');
    if (isOpen) closePanel();
    else openPanel();
  });
  moreMenuClose.addEventListener('click', closePanel);

  // Cierra el panel si se hace clic en un enlace dentro de él
  moreMenuPanel.addEventListener('click', (e) => {
    // Nos aseguramos de que sea un enlace válido antes de cerrar
    if (e.target.closest('a')) {
      closePanel();
    }
  });

  // Cierra el panel si se hace clic fuera de él
  document.addEventListener('click', (e) => {
    // La condición clave: si el clic NO fue en el panel Y TAMPOCO en el botón que lo abre.
    if (moreMenuPanel.classList.contains('open') && !moreMenuPanel.contains(e.target) && !moreMenuToggle.contains(e.target)) {
      closePanel();
    }
  });
});
