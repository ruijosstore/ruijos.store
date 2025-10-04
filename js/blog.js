document.addEventListener('DOMContentLoaded', () => {
  // --- SELECTORES ---
  const blogSection = document.getElementById('blog');
  const featuredPostContainer = document.getElementById('featured-post-container');
  const blogPostsContainer = document.getElementById('blog-posts-container'); // Lo usaremos pronto
  const sidebarContainer = document.getElementById('featured-sidebar-container');
  const paginationContainer = document.getElementById('blog-pagination-container');
  const searchInput = document.getElementById('blog-search-input');

  // --- DATOS (Asegurarse de que data-blog.js se cargue antes) ---
  const posts = window.blogPosts || [];

  // --- ESTADO DE PAGINACIÓN ---
  let currentPage = 1;
  const POSTS_PER_PAGE = 8; // 8 artículos por página en la cuadrícula
  let currentFilteredPosts = [...posts]; // Array que se usará para renderizar


  /**
   * Formatea una fecha de 'YYYY-MM-DD' a 'DD/MM/YYYY'.
   * @param {string} dateString - La fecha en formato 'YYYY-MM-DD'.
   * @returns {string} La fecha formateada.
   */
  const formatDate = (dateString) => {
    const [year, month, day] = dateString.split('-');
    return `${day}/${month}/${year}`;
  };

  /**
   * Renderiza el artículo destacado en la columna izquierda.
   */
  const renderFullPost = (postId) => {
    if (!featuredPostContainer || posts.length === 0) {
      if (featuredPostContainer) featuredPostContainer.innerHTML = '<p>No hay artículo destacado.</p>';
      return;
    }

    // Añadimos una clase para la animación de fade-in
    featuredPostContainer.classList.remove('fade-in');
    // Forzamos un reflow para que la animación se reinicie
    void featuredPostContainer.offsetWidth;

    // Si no se provee un ID, muestra el primer post. Si se provee, busca ese post.
    const postToRender = postId ? posts.find(p => p.id === Number(postId)) : posts[0];
    if (!postToRender) {
      // Si no se encuentra el post (p.ej. en una búsqueda vacía),
      // renderiza el primer post de la lista completa como fallback.
      if (posts.length > 0) {
        renderFullPost(posts[0].id);
      }
      return;
    }

    featuredPostContainer.innerHTML = `
      <img src="${postToRender.image}" alt="${postToRender.title}" class="featured-post-image" loading="lazy">
      <div class="featured-post-text-wrapper">
        <h3 class="featured-post-title">${postToRender.title}</h3>
        <div class="featured-post-meta">
          <span class="featured-post-author">Por: ${postToRender.author}</span>
          <span class="featured-post-date">${formatDate(postToRender.date)}</span>
        </div>
        <div class="featured-post-content">
          ${postToRender.content}
        </div>
      </div>
    `;

    // Aplicamos la clase para la animación
    featuredPostContainer.classList.add('fade-in');
  };

  // --- INICIALIZACIÓN ---
  renderFullPost(); // Carga el primer post por defecto

  /**
   * Renderiza la lista de artículos recientes en la barra lateral derecha.
   */
  const renderRecentPosts = (postsToRender = posts) => {
    // Si el contenedor no existe, no hacemos nada.
    if (!sidebarContainer) {
      return;
    }

    // --- ¡LA CIRUGÍA! ---
    // 1. Verificamos si los elementos estáticos (título, separador, lista) ya existen.
    let title = sidebarContainer.querySelector('.featured-sidebar-title');
    let separator = sidebarContainer.querySelector('.sidebar-separator');
    let listContainer = sidebarContainer.querySelector('.recent-posts-list');

    // 2. Si no existen, los creamos por primera y única vez.
    if (!title) {
      title = document.createElement('h3');
      title.className = 'featured-sidebar-title';
      title.textContent = 'Artículos destacados';
      sidebarContainer.appendChild(title);
    }
    if (!separator) {
      separator = document.createElement('div');
      separator.className = 'sidebar-separator';
      sidebarContainer.appendChild(separator);
    }
    if (!listContainer) {
      listContainer = document.createElement('div');
      listContainer.className = 'recent-posts-list';
      sidebarContainer.appendChild(listContainer);
    }

    // 3. Ahora, solo actualizamos el contenido de la lista, sin destruir lo demás.
    // Tomamos los siguientes 4 artículos (o los que queden)
    const recentPosts = postsToRender.slice(1, 5);

    const recentPostsHTML = recentPosts.length > 0 ? recentPosts.map(post => `
      <a href="./article.html?slug=${post.slug}" class="recent-post-item" data-id="${post.id}">
        <img src="${post.image}" alt="${post.title}" class="recent-post-item-thumb" loading="lazy">
        <div class="recent-post-item-content">
          <h4 class="recent-post-item-title">${post.title}</h4>
          <div class="recent-post-item-meta">
            <span class="recent-post-item-author">Por: ${post.author}</span>
            <span class="recent-post-item-date">${formatDate(post.date)}</span>
          </div>
        </div>
      </a>
    `).join('') : '<p class="blog-no-results">No hay artículos recientes.</p>';

    listContainer.innerHTML = recentPostsHTML;
  };

  /**
   * Renderiza el resto de los artículos como micro-tarjetas.
   */
  const renderRemainingPosts = () => {
    if (!blogPostsContainer) return;

    // Corregimos la lógica: la paginación se aplica a los posts después de los 5 destacados.
    const allPostsForGrid = currentFilteredPosts.length > 5 ? currentFilteredPosts.slice(5) : [];
    if (allPostsForGrid.length === 0 && currentPage === 1) {
      if (blogPostsContainer) blogPostsContainer.innerHTML = ''; // Limpiar mensaje de "cargando" si no hay más posts
      return;
    }

    const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
    const endIndex = startIndex + POSTS_PER_PAGE;
    const paginatedPosts = allPostsForGrid.slice(startIndex, endIndex);
    
    const postsHTML = paginatedPosts.map(post => `
      <a href="./article.html?slug=${post.slug}" class="micro-post-card" data-id="${post.id}">
        <div class="micro-post-header">
          <img src="${post.image}" alt="${post.title}" class="micro-post-image" loading="lazy">
          <h5 class="micro-post-title" id="micro-title-${post.id}">${post.title}</h5>
        </div>
        <div class="micro-post-meta">
          <span class="micro-post-author">${post.author}</span>
          <span class="micro-post-date">${formatDate(post.date)}</span>
        </div>
      </a>
    `).join('');

    blogPostsContainer.innerHTML = postsHTML;
  };

  /**
   * Renderiza los controles de paginación.
   */
  const renderPagination = () => {
    if (!paginationContainer) return;

    // Corregimos el cálculo: solo contamos los posts que realmente van a la grilla.
    const totalPostsForGrid = Math.max(0, currentFilteredPosts.length - 5);
    const totalPages = Math.ceil(totalPostsForGrid / POSTS_PER_PAGE);

    if (totalPages < 1) { // Solo ocultamos si no hay páginas que mostrar.
      paginationContainer.innerHTML = '';
      return;
    }

    let paginationHTML = `
      <button class="pagination-btn" data-page="${currentPage - 1}" ${currentPage === 1 ? 'disabled' : ''}>Anterior</button>
    `;

    for (let i = 1; i <= totalPages; i++) {
      paginationHTML += `<button class="pagination-btn ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
    }

    paginationHTML += `
      <button class="pagination-btn" data-page="${currentPage + 1}" ${currentPage === totalPages ? 'disabled' : ''}>Siguiente</button>
    `;

    paginationContainer.innerHTML = paginationHTML;
  };

  /**
   * Maneja los clics en los botones de paginación.
   */
  const handlePaginationClick = (e) => {
    const target = e.target.closest('.pagination-btn');
    if (target && !target.disabled) {
      currentPage = Number(target.dataset.page);
      renderRemainingPosts();
      renderPagination();
      // Comportamiento de scroll diferenciado para PC y móvil
      if (window.innerWidth > 900) {
        // En PC, centramos toda la sección del blog en el viewport
        blogSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        // En móvil, llevamos al inicio de la cuadrícula
        blogPostsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  /**
   * Maneja los clics en los artículos para mostrarlos en el panel destacado.
   * @param {Event} e - El evento de clic.
   */
  const handlePostClick = (e) => {
    // Busca el elemento padre que tiene el data-id
    const postCard = e.target.closest('a[data-id]');
    if (postCard) {
      // Prevenimos la navegación inmediata para mostrar el efecto visual.
      e.preventDefault();

      // ¡LA CORRECCIÓN! Limpiamos la barra de búsqueda y reseteamos la vista.
      if (searchInput.value !== '') {
        searchInput.value = '';
        handleSearch(); // Esto resetea la lista de artículos a su estado original.
      }

      const postId = postCard.dataset.id;
      renderFullPost(postId);
      // Después de un breve instante, navegamos a la página del artículo.
      setTimeout(() => { window.location.href = postCard.href; }, 150);
      // Hacemos scroll para que el usuario vea el cambio antes de la redirección.
      blogSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  /**
   * Filtra los posts basados en el texto de búsqueda y los renderiza.
   */
  const handleSearch = () => {
    const searchTerm = searchInput.value.toLowerCase().trim();

    currentFilteredPosts = searchTerm
      ? posts.filter(post =>
          post.title.toLowerCase().includes(searchTerm) ||
          post.excerpt.toLowerCase().includes(searchTerm) ||
          post.content.toLowerCase().includes(searchTerm) ||
          post.author.toLowerCase().includes(searchTerm) ||
          post.tags.some(tag => tag.toLowerCase().includes(searchTerm))
        )
      : [...posts];

    // Al buscar, siempre volvemos a la primera página de resultados
    currentPage = 1;

    // Re-renderizar todo con los posts filtrados
    renderAll();
  };

  /**
   * Función central para renderizar todos los componentes del blog.
   */
  const renderAll = () => {
    renderRecentPosts(currentFilteredPosts);
    renderRemainingPosts();
    renderPagination();
  };

  /**
   * Mueve la barra de búsqueda a la posición correcta según el tamaño de la pantalla.
   * En móvil, la coloca sobre la cuadrícula de posts.
   * En escritorio, la devuelve a la cabecera.
   */
  const handleSearchbarPosition = () => {
    const blogHeader = document.querySelector('.micro-blog-header');
    const sidebarTitle = document.querySelector('.featured-sidebar-title');

    // Verificamos si la barra de búsqueda tiene el foco ANTES de hacer cualquier cosa.
    const searchHasFocus = document.activeElement === searchInput;

    // Si alguno de los elementos no existe, no hacemos nada.
    if (!searchInput || !blogHeader || !sidebarContainer || !sidebarTitle) return;

    if (window.innerWidth <= 900) {
      // Vista móvil: Mover la barra DENTRO de la sidebar, antes del título.
      // ¡CORRECCIÓN CLAVE! Solo la movemos si no está ya en el lugar correcto.
      // Esto evita que pierda el foco cuando aparece el teclado.
      if (searchInput.parentElement !== sidebarContainer) {
        sidebarContainer.insertBefore(searchInput, sidebarTitle);
      }
    } else {
      // Vista de escritorio: Devolver la barra a la cabecera.
      if (searchInput.parentElement !== blogHeader) {
        blogHeader.appendChild(searchInput);
      }
    }

    // ¡LA SOLUCIÓN! Si la barra tenía el foco antes de moverla, se lo devolvemos.
    if (searchHasFocus) {
      searchInput.focus();
    }
  };

  // --- INICIALIZACIÓN DE EVENTOS Y RENDERIZADO INICIAL ---

  // Renderizado inicial
  renderAll();


  // Añadir los event listeners a los contenedores padres (delegación de eventos)
  sidebarContainer.addEventListener('click', handlePostClick);
  blogPostsContainer.addEventListener('click', handlePostClick);
  if (paginationContainer) {
    paginationContainer.addEventListener('click', handlePaginationClick);
  }
  searchInput.addEventListener('input', handleSearch);

  // Ejecutar el posicionador de la barra de búsqueda al cargar y al redimensionar.
  handleSearchbarPosition();
  window.addEventListener('resize', handleSearchbarPosition);

});