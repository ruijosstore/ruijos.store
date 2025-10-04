document.addEventListener('DOMContentLoaded', () => {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const currentTheme = localStorage.getItem('theme');

  // Función para aplicar el tema
  const applyTheme = (theme) => {
    if (theme === 'dark') {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  };

  // Al cargar la página, aplicar el tema guardado
  if (currentTheme) {
    applyTheme(currentTheme);
  }

  // Listener para el botón
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      // Comprobar si el body ya tiene la clase dark-mode
      const isDarkMode = document.body.classList.contains('dark-mode');
      
      if (isDarkMode) {
        // Si está en modo oscuro, cambiar a claro
        document.body.classList.remove('dark-mode');
        localStorage.setItem('theme', 'light');
      } else {
        // Si está en modo claro, cambiar a oscuro
        document.body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark');
      }
    });
  }
});