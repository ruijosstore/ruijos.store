document.addEventListener('DOMContentLoaded', () => {
  const articleContainer = document.getElementById('article-content-container');
  const readMoreContainer = document.getElementById('read-more-section');
  const posts = window.blogPosts || [];

  /**
   * Formatea una fecha de 'YYYY-MM-DD' a 'DD/MM/YYYY'.
   * @param {string} dateString - La fecha en formato 'YYYY-MM-DD'.
   * @returns {string} La fecha formateada.
   */
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const [year, month, day] = dateString.split('-');
    return `${day}/${month}/${year}`;
  };

  /**
   * Obtiene el slug del artículo desde los parámetros de la URL.
   * @returns {string|null} El slug del artículo o null si no se encuentra.
   */
  const getArticleSlugFromUrl = () => {
    const params = new URLSearchParams(window.location.search);
    return params.get('slug');
  };

  /**
   * Renderiza el contenido del artículo principal.
   * @param {object} article - El objeto del artículo a renderizar.
   */
  const renderArticle = (article) => {
    // Actualizar el título de la página y los meta tags para SEO
    const brandName = window.CLIENT_CONFIG?.brandName || 'RUIJOS.Store';
    document.title = `${article.title} - ${brandName} Blog`;
    
    // ¡LA SORPRESA! Actualizamos la meta descripción para un mejor SEO y social sharing.
    const metaDescription = document.getElementById('meta-description');
    if (metaDescription) {
      // Usamos el 'excerpt' como una descripción perfecta.
      metaDescription.setAttribute('content', article.excerpt);
    }

    articleContainer.innerHTML = `
      <h1 class="article-title">${article.title}</h1>
      <div class="article-meta">
        <span>Por: ${article.author}</span>
        <span>${formatDate(article.date)}</span>
      </div>
      <img src="${article.image}" alt="${article.title}" class="article-main-image" loading="eager">
      <div class="article-body">
        ${article.content}
      </div>
    `;
  };

  /**
   * Renderiza la sección "Leer más" con otros artículos.
   * @param {number} currentArticleId - El ID del artículo actual para excluirlo.
   */
  const renderReadMore = (currentArticleId) => {
    // Seleccionar 3 artículos aleatorios, excluyendo el actual
    const otherPosts = posts.filter(p => p.id !== currentArticleId);
    const shuffled = otherPosts.sort(() => 0.5 - Math.random());
    const selectedPosts = shuffled.slice(0, 3);

    if (selectedPosts.length === 0) {
      readMoreContainer.style.display = 'none';
      return;
    }

    readMoreContainer.innerHTML = `
      <h3 class="read-more-title">También te podría interesar</h3>
      <div class="read-more-grid">
        ${selectedPosts.map(post => `
          <a href="./article.html?slug=${post.slug}" class="read-more-card">
            <img src="${post.image}" alt="${post.title}" loading="lazy">
            <h4>${post.title}</h4>
          </a>
        `).join('')}
      </div>
    `;
  };

  /**
   * Función principal que se ejecuta al cargar la página.
   */
  const main = () => {
    const slug = getArticleSlugFromUrl();
    if (!slug) {
      articleContainer.innerHTML = '<p>Artículo no encontrado.</p>';
      return;
    }

    const article = posts.find(p => p.slug === slug);

    if (article) {
      renderArticle(article);
      renderReadMore(article.id);
    } else {
      articleContainer.innerHTML = `
        <div class="loading-placeholder">
          <h2>Artículo no encontrado</h2>
          <p>El artículo que buscas no existe o fue movido.</p>
          <a href="./index.html#blog" class="cta-back" style="margin-top: 1rem;">Volver al Blog</a>
        </div>
      `;
      readMoreContainer.style.display = 'none';
    }
  };

  // Ejecutar la función principal
  main();
});