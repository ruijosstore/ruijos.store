document.addEventListener('DOMContentLoaded', () => {
  // --- BLOQUE DE SEGURIDAD MEJORADO ---
  function handleAuthentication() {
    const correctPassword = "dashboard@Clave7"; // <-- CAMBIA ESTA CONTRASEÑA SI LO DESEAS
    const storedPassword = sessionStorage.getItem('dashboard_access_granted');

    if (storedPassword === correctPassword) {
      document.body.style.visibility = 'visible';
      return; // Acceso concedido, no hacer nada más.
    }

    // Si no hay contraseña validada, mostramos el modal de login
    const loginModal = document.getElementById('login-modal');
    const loginForm = document.getElementById('login-form');
    const passwordInput = document.getElementById('login-password-input');
    const errorMessage = document.getElementById('login-error-message');

    // Hacemos visible el modal
    loginModal.classList.add('visible');
    passwordInput.focus();

    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const enteredPassword = passwordInput.value;

      if (enteredPassword === correctPassword) {
        // Contraseña correcta
        sessionStorage.setItem('dashboard_access_granted', correctPassword);
        loginModal.classList.remove('visible');
        document.body.style.visibility = 'visible';
      } else {
        // Contraseña incorrecta
        errorMessage.textContent = 'Contraseña incorrecta.';
        passwordInput.value = '';
        passwordInput.focus();
        // Hacemos que el input tiemble para dar feedback visual
        loginModal.querySelector('.login-modal-content').classList.add('shake-animation');
        setTimeout(() => {
          loginModal.querySelector('.login-modal-content').classList.remove('shake-animation');
        }, 500);
      }
    });
  }
  // --- SELECTORES ---
  // Pestañas de Navegación
  const tabMainAdminBtn = document.getElementById('tab-btn-main-admin');
  const tabBlogBtn = document.getElementById('tab-btn-blog');
  const tabMarketingBtn = document.getElementById('tab-btn-marketing');
  const tabSetupBtn = document.getElementById('tab-btn-setup');
  const tabTasksBtn = document.getElementById('tab-btn-tasks');
  const tabToolsBtn = document.getElementById('tab-btn-tools');
  const tabRatesBtn = document.getElementById('tab-btn-rates');
  const mainAdminPanel = document.getElementById('main-admin-panel');
  const setupPanel = document.getElementById('setup-panel');
  const toolsPanel = document.getElementById('tools-panel');
  const blogManagementPanel = document.getElementById('blog-management-panel');
  const marketingPanel = document.getElementById('marketing-panel');

  const ratesPanel = document.getElementById('rates-panel');
  // Sub-navegación del Catálogo
  const catalogTabProductsBtn = document.getElementById('catalog-tab-products');
  const catalogTabCategoriesBtn = document.getElementById('catalog-tab-categories');
  const productManagementPanel = document.getElementById('product-management-panel');
  const categoryManagementPanel = document.getElementById('category-management-panel');

  // Selectores de la Casa de Cambio (¡NUEVO!)
  const ratesManagementContainer = document.getElementById('rates-management-container');
  const ratesModal = document.getElementById('rates-modal');
  // Selectores para el nuevo Dashboard de Comandos
  const exchangeBoard = document.getElementById('exchange-board');
  const launcherPanel = document.querySelector('.exchange-launcher-panel');


  // Productos
  const addProductBtn = document.getElementById('add-product-btn');
  const generateFileBtn = document.getElementById('generate-file-btn');
  const searchInput = document.getElementById('search-input');
  const productEditorContainer = document.getElementById('product-editor-container');
  const productSearchResultsContainer = document.getElementById('product-search-results-container');
  const productModal = document.getElementById('product-modal');
  const productModalTitle = document.getElementById('modal-title');
  const productForm = document.getElementById('product-form');
  const closeProductModalBtn = productModal.querySelector('.close-button');

  // Categorías
  const categoryListBody = document.getElementById('category-list');
  const addCategoryBtn = document.getElementById('add-category-btn');
  const categorySearchInput = document.getElementById('category-search-input');
  const categoryModal = document.getElementById('category-modal');
  const categoryModalTitle = document.getElementById('category-modal-title');
  const categoryForm = document.getElementById('category-form');
  const closeCategoryModalBtn = document.querySelector('.category-modal-close');
  // Blog
  const addPostBtn = document.getElementById('add-post-btn');
  const blogSearchInput = document.getElementById('blog-search-input-admin');
  const generateBlogFileBtn = document.getElementById('generate-blog-file-btn');
  const blogPostModal = document.getElementById('blog-post-modal');
  const blogModalTitle = document.getElementById('blog-modal-title');
  const blogPostForm = document.getElementById('blog-post-form');
  const closeBlogModalBtn = blogPostModal.querySelector('.blog-modal-close');
  const blogSearchResultsContainer = document.getElementById('blog-search-results-container');
  // Tareas
  const tasksPanel = document.getElementById('tasks-panel');
  const addTaskBtn = document.getElementById('add-task-btn');
  const taskSearchInput = document.getElementById('task-search-input');
  const taskBoardContainer = document.getElementById('task-board-container');
  const taskModal = document.getElementById('task-modal');
  const taskModalTitle = document.getElementById('task-modal-title');
  const taskForm = document.getElementById('task-form');
  const closeTaskModalBtn = taskModal.querySelector('.task-modal-close');
  // Importación CSV
  const importCsvBtn = document.getElementById('import-csv-btn');
  // Generador de Plantilla
  const generateTemplateBtn = document.getElementById('generate-template-btn');
  // Recalculadora
  const exchangeRateInput = document.getElementById('exchange-rate');
  const roundingOptionSelect = document.getElementById('rounding-option');
  const recalculatePricesBtn = document.getElementById('recalculate-prices-btn');
  // Conversor
  const usdInput = document.getElementById('usd-input');
  const vesInput = document.getElementById('ves-input');
  const converterExchangeRateInput = document.getElementById('converter-exchange-rate');
  // Calculadora Comercial
  const calculatorDisplay = document.querySelector('.calculator-display');
  const calculatorHistoryDisplay = document.querySelector('.calculator-history-display');
  const calculatorKeys = document.querySelector('.calculator-keys');
  // Ajustador de Precios por Inflación
  const refRateInput = document.getElementById('ref-rate');
  const varRateInput = document.getElementById('var-rate');
  const bcvRateInput = document.getElementById('bcv-rate');
  const inflationRoundingOption = document.getElementById('inflation-rounding-option');
  const adjustPricesInflationBtn = document.getElementById('adjust-prices-inflation-btn');
  // Controles para el ajustador individual
  const individualRefRateInput = document.getElementById('individual-ref-rate');
  const individualVarRateInput = document.getElementById('individual-var-rate');
  const individualBcvRateInput = document.getElementById('individual-bcv-rate');
  const individualInflationRoundingOption = document.getElementById('individual-inflation-rounding-option');
  // Buscador y área de resultados
  const inflationProductSearchInput = document.getElementById('inflation-product-search');
  const inflationSearchResultsContainer = document.getElementById('inflation-search-results-container');
  const individualAdjustmentArea = document.getElementById('inflation-individual-adjustment-area');
  const applyIndividualAdjustmentBtn = document.getElementById('apply-individual-adjustment-btn');

  const cancelIndividualAdjustmentBtn = document.getElementById('cancel-individual-adjustment-btn'); // ¡NUEVO!

  // Marketing
  const marketingProductSearchInput = document.getElementById('marketing-product-search');
  const marketingGeneratedUrl = document.getElementById('marketing-generated-url');
  const marketingCopyUrlBtn = document.getElementById('marketing-copy-url-btn');
  const marketingSearchResultsContainer = document.getElementById('marketing-search-results-container');
  const marketingCancelBtn = document.getElementById('marketing-cancel-selection-btn');
  const openSocialEditorBtn = document.getElementById('open-social-editor-btn');
  // Social Post Generator
  const socialPlatformSelect = document.getElementById('social-platform-select');
  const socialTemplateSelect = document.getElementById('social-template-select');
  const socialPostCanvas = document.getElementById('social-post-canvas');
  const socialPostText = document.getElementById('social-post-text');
  const socialCopyTextBtn = document.getElementById('social-copy-text-btn');
  const socialDownloadImageBtn = document.getElementById('social-download-image-btn');
  const socialPostEditorModal = document.getElementById('social-post-editor-modal');
  const socialPostModalCloseBtn = document.getElementById('social-post-modal-close');

  const socialBgColorInput = document.getElementById('social-bg-color');
  const socialTextColorInput = document.getElementById('social-text-color');
  const socialPriceColorInput = document.getElementById('social-price-color');
  const socialPriceBgColorInput = document.getElementById('social-price-bg-color');
  const socialUrlColorInput = document.getElementById('social-url-color');

  // --- ESTADO ---
  const baseStoreImagePath = window.DASHBOARD_CONFIG.baseStoreImagePath || '../';
  let products = [...window.dataProducts];

//### ==================== BORRAR


  // --- MIGRACIÓN ÚNICA PARA AÑADIR 'monto_base' ---
  // Este bloque se puede eliminar después de generar y guardar el nuevo data.js
  /*products.forEach(product => {
    if (typeof product.monto_base === 'undefined') {
      product.monto_base = product.price; // Usamos el precio actual como valor por defecto.
    }
  });
  */
  // --- FIN DE LA MIGRACIÓN ---

//###

  let categories = [...window.dataCategories];
  let blogPosts = [...window.blogPosts];
  let tasks = window.dataTasks ? [...window.dataTasks] : [];
  let ratesConfig = window.RATES_CONFIG || { officialRates: {}, operationalRates: {} };
  // ¡NUEVO! Estado para el calendario
  let calendarState = {
    currentDate: new Date()
  };
  let socialTemplates = window.socialTemplates || [];
  let selectedMarketingProduct = null; // Guardará el producto seleccionado para marketing
  // Estado temporal para las imágenes mientras se edita
  let selectedInflationProduct = null;
  let tempImages = [];
  let tempColors = [];
  // Estado de la calculadora
  let calculatorState = {
    displayValue: '0',
    historyValue: '',
    firstOperand: null,
  };

  // Selectores de la sección de imágenes
  const imagesPreviewContainer = document.getElementById('product-images-preview');
  const colorsPreviewContainer = document.getElementById('product-colors-preview');

  // --- FUNCIONES ---

  // --- FUNCIONES DE NAVEGACIÓN ---

  /**
   * Cambia la vista entre el panel de productos y el de categorías.
   * @param {string} viewToShow - 'main', 'blog', 'marketing', 'setup', o 'tools'.
   */
  function switchView(viewToShow) {
    // Ocultar todos los paneles primero
    mainAdminPanel.style.display = 'none';
    setupPanel.style.display = 'none';
    toolsPanel.style.display = 'none';
    blogManagementPanel.style.display = 'none';
    tasksPanel.style.display = 'none';
    if (marketingPanel) marketingPanel.style.display = 'none';
    if (ratesPanel) ratesPanel.style.display = 'none';

    // Quitar la clase 'active' de todas las pestañas
    tabMainAdminBtn.classList.remove('active');
    tabSetupBtn.classList.remove('active');
    tabToolsBtn.classList.remove('active');
    tabTasksBtn.classList.remove('active');
    tabBlogBtn.classList.remove('active');
    tabMarketingBtn.classList.remove('active');
    tabRatesBtn.classList.remove('active');

    // Mostrar el panel y activar la pestaña correspondiente
    if (viewToShow === 'main') {
      mainAdminPanel.style.display = 'block'; // Cambiado a 'block' para el layout de sub-pestañas
      tabMainAdminBtn.classList.add('active');
    } else if (viewToShow === 'blog') {
      blogManagementPanel.style.display = 'block';
      tabBlogBtn.classList.add('active');
    } else if (viewToShow === 'marketing' && marketingPanel) {
      marketingPanel.style.display = 'block';
      tabMarketingBtn.classList.add('active');
    } else if (viewToShow === 'setup') {
      setupPanel.style.display = 'block';
      tabSetupBtn.classList.add('active');
    } else if (viewToShow === 'tools') {
      toolsPanel.style.display = 'block';
      tabToolsBtn.classList.add('active');
    } else if (viewToShow === 'tasks') {
      tasksPanel.style.display = 'block';
      tabTasksBtn.classList.add('active');
    } else if (viewToShow === 'rates') {
      ratesPanel.style.display = 'block';
      tabRatesBtn.classList.add('active');
      // ¡RESTAURACIÓN! La lógica ahora es manejada por los lanzadores.
      // Limpiamos el pizarrón para que muestre el mensaje de bienvenida.
      if (exchangeBoard) {
        exchangeBoard.innerHTML = '<div class="exchange-board-placeholder"><div class="placeholder-icon">💎</div><h3>Selecciona una herramienta</h3></div>';
      }

    }
  }

  /**
   * Cambia la vista dentro del panel de catálogo.
   * @param {string} viewToShow - 'products' o 'categories'.
   */
  function switchCatalogView(viewToShow) {
    // Ocultar ambos paneles
    productManagementPanel.style.display = 'none';
    categoryManagementPanel.style.display = 'none';

    // Quitar clase activa de ambas sub-pestañas
    catalogTabProductsBtn.classList.remove('active');
    catalogTabCategoriesBtn.classList.remove('active');

    if (viewToShow === 'products') {
      productManagementPanel.style.display = 'block';
      catalogTabProductsBtn.classList.add('active');
    } else if (viewToShow === 'categories') {
      categoryManagementPanel.style.display = 'block';
      catalogTabCategoriesBtn.classList.add('active');
    }
  }

  // --- FUNCIONES DE CATEGORÍAS ---

  /**
   * Abre el modal para añadir o editar una categoría.
   * @param {object|null} category - La categoría a editar, o null para añadir.
   */
  function openCategoryModal(category = null) {
    categoryForm.reset();
    if (category) {
      // Si estamos editando, añadimos un botón de eliminar
      const existingDeleteBtn = categoryForm.querySelector('.btn-danger');
      if (!existingDeleteBtn) {
        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.textContent = 'Eliminar Categoría';
        deleteBtn.className = 'btn btn-danger';
        deleteBtn.style.marginRight = 'auto'; // Lo empuja a la izquierda
        deleteBtn.onclick = () => handleDeleteCategory(category.id);
        categoryForm.querySelector('.form-actions').prepend(deleteBtn);
      }

      categoryModalTitle.textContent = 'Editar Categoría';
      document.getElementById('category-id').value = category.id;
      document.getElementById('category-name').value = category.name;
      document.getElementById('category-description').value = category.description;
      document.getElementById('category-image').value = category.image;
    } else {
      categoryModalTitle.textContent = 'Añadir Nueva Categoría';
      // Nos aseguramos de que no haya un botón de eliminar al crear una nueva
      const existingDeleteBtn = categoryForm.querySelector('.btn-danger');
      if (existingDeleteBtn) {
        existingDeleteBtn.remove();
      }
      document.getElementById('category-id').value = '';
    }
    categoryModal.style.display = 'flex';
  }

  function closeCategoryModal() {
    categoryModal.style.display = 'none';
    categorySearchInput.value = '';
    categorySearchInput.focus();
  }

  /**
   * Guarda los cambios del formulario de categoría.
   * @param {Event} e - El evento de submit.
   */
  function handleCategoryFormSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('category-id').value;
    const categoryData = {
      name: document.getElementById('category-name').value.trim(),
      description: document.getElementById('category-description').value.trim(),
      image: document.getElementById('category-image').value.trim()
    };

    if (!categoryData.name || !categoryData.description) {
      alert('El nombre clave y la descripción son obligatorios.');
      return;
    }

    if (id) { // Editar
      const index = categories.findIndex(c => c.id == id);
      if (index !== -1) {
        const originalCategoryName = categories[index].name;
        const newCategoryName = categoryData.name;

        // Si el nombre clave cambió, actualizamos todos los productos asociados.
        if (originalCategoryName !== newCategoryName) {
          const productsToUpdate = products.filter(p => p.category === originalCategoryName).length;
          if (productsToUpdate > 0) {
            if (confirm(`Has cambiado el nombre clave de la categoría. Se actualizarán ${productsToUpdate} producto(s) asociados. ¿Continuar?`)) {
              products.forEach(product => {
                if (product.category === originalCategoryName) {
                  product.category = newCategoryName;
                }
              });
              renderTable(products); // Refrescar la tabla de productos para ver el cambio
            } else {
              return; // El usuario canceló la edición
            }
          }
        }
        categories[index] = { ...categories[index], ...categoryData, id: Number(id) };
      }
    } else { // Añadir
      const newId = categories.length > 0 ? Math.max(...categories.map(c => c.id)) + 1 : 1;
      categories.push({ id: newId, ...categoryData });
    }

    closeCategoryModal();
  }

  /**
   * Filtra y renderiza las categorías según el término de búsqueda.
   */
  function handleCategorySearch() {
    const searchTerm = categorySearchInput.value.toLowerCase().trim();
    if (searchTerm.length < 1) {
      hideCategorySearchResults();
      return;
    }

    const filteredCategories = categories.filter(c =>
      c.name.toLowerCase().includes(searchTerm) || c.description.toLowerCase().includes(searchTerm)
    );
    renderCategorySearchResults(filteredCategories);
  }

  function renderCategorySearchResults(categoriesToRender) {
    const container = document.getElementById('category-search-results-container');
    if (categoriesToRender.length === 0) {
      container.innerHTML = '<p style="text-align:center; padding: 1rem;">No se encontraron categorías.</p>';
      container.style.display = 'block';
      return;
    }

    container.innerHTML = `
      <table class="product-table">
        <thead>
          <tr><th>ID</th><th>Nombre Clave</th><th>Descripción</th></tr>
        </thead>
        <tbody>
          ${categoriesToRender.map(c => `
            <tr data-id="${c.id}" class="selectable-row">
              <td>${c.id}</td>
              <td>${c.name}</td>
              <td>${c.description}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
    container.style.display = 'block';
  }

  function selectCategoryFromSearch(categoryId) {
    const category = categories.find(c => c.id === Number(categoryId));
    if (category) {
      openCategoryModal(category);
    }
    hideCategorySearchResults();
  }

  function hideCategorySearchResults() {
    const container = document.getElementById('category-search-results-container');
    if (container) {
      container.style.display = 'none';
    }
  }

  // --- FUNCIONES DEL BLOG ---

  function openBlogPostModal(post = null) {
    blogPostForm.reset();
    if (post) {
      const existingDeleteBtn = blogPostForm.querySelector('.btn-danger');
      if (!existingDeleteBtn) {
        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.textContent = 'Eliminar Artículo';
        deleteBtn.className = 'btn btn-danger';
        deleteBtn.style.marginRight = 'auto';
        deleteBtn.onclick = () => handleDeleteBlogPost(post.id);
        blogPostForm.querySelector('.form-actions').prepend(deleteBtn);
      }
      blogModalTitle.textContent = 'Editar Artículo';
      document.getElementById('post-id').value = post.id;
      document.getElementById('post-title').value = post.title;
      document.getElementById('post-author').value = post.author;
      document.getElementById('post-date').value = post.date;
      document.getElementById('post-image-url').value = post.image;
      document.getElementById('post-tags').value = (post.tags || []).join(', ');
      document.getElementById('post-excerpt').value = post.excerpt;
      document.getElementById('post-content').value = post.content.trim();
    } else {
      blogModalTitle.textContent = 'Añadir Nuevo Artículo';
      const existingDeleteBtn = blogPostForm.querySelector('.btn-danger');
      if (existingDeleteBtn) {
        existingDeleteBtn.remove();
      }
      document.getElementById('post-id').value = '';
      // Sugerir la fecha actual por defecto
      document.getElementById('post-date').value = new Date().toISOString().split('T')[0];
    }
    blogPostModal.style.display = 'flex';
  }

  function closeBlogPostModal() {
    blogPostModal.style.display = 'none';
    blogSearchInput.value = '';
    blogSearchInput.focus();
  }

  function handleBlogPostFormSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('post-id').value;
    const postData = {
      slug: document.getElementById('post-title').value.toLowerCase().trim().replace(/\s+/g, '-').replace(/[^\w-]+/g, ''),
      title: document.getElementById('post-title').value.trim(),
      author: document.getElementById('post-author').value.trim(),
      date: document.getElementById('post-date').value,
      image: document.getElementById('post-image-url').value.trim(),
      tags: document.getElementById('post-tags').value.split(',').map(tag => tag.trim()).filter(Boolean),
      excerpt: document.getElementById('post-excerpt').value.trim(),
      content: document.getElementById('post-content').value.trim(),
    };

    if (id) { // Editar
      const index = blogPosts.findIndex(p => p.id == id);
      if (index !== -1) {
        blogPosts[index] = { ...blogPosts[index], ...postData, id: Number(id) };
      }
    } else { // Añadir
      const newId = blogPosts.length > 0 ? Math.max(...blogPosts.map(p => p.id)) + 1 : 1;
      blogPosts.push({ id: newId, ...postData });
    }
    closeBlogPostModal();
  }

  function handleBlogSearch() {
    const searchTerm = blogSearchInput.value.toLowerCase().trim();
    if (searchTerm.length < 1) {
      hideBlogSearchResults();
      return;
    }
    const filteredPosts = blogPosts.filter(p =>
      p.title.toLowerCase().includes(searchTerm) || p.author.toLowerCase().includes(searchTerm)
    );
    renderBlogSearchResults(filteredPosts);
  }

  function renderBlogSearchResults(postsToRender) {
    if (postsToRender.length === 0) {
      blogSearchResultsContainer.innerHTML = '<p style="text-align:center; padding: 1rem;">No se encontraron artículos.</p>';
      blogSearchResultsContainer.style.display = 'block';
      return;
    }

    blogSearchResultsContainer.innerHTML = `
      <table class="product-table">
        <thead>
          <tr><th>ID</th><th>Título</th><th>Autor</th><th>Fecha</th></tr>
        </thead>
        <tbody>
          ${postsToRender.map(p => `
            <tr data-id="${p.id}" class="selectable-row">
              <td>${p.id}</td>
              <td>${p.title}</td>
              <td>${p.author}</td>
              <td>${p.date}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
    blogSearchResultsContainer.style.display = 'block';
  }

  function selectBlogPostFromSearch(postId) {
    const post = blogPosts.find(p => p.id === Number(postId));
    if (post) {
      openBlogPostModal(post);
    }
    hideBlogSearchResults();
  }

  function hideBlogSearchResults() {
    if (blogSearchResultsContainer) {
      blogSearchResultsContainer.style.display = 'none';
    }
  }

  function handleDeleteBlogPost(postId) {
    if (confirm(`¿Estás seguro de que quieres eliminar el artículo con ID ${postId}? Esta acción no se puede deshacer.`)) {
      blogPosts = blogPosts.filter(p => p.id != postId);
      closeBlogPostModal();
    }
  }

  // --- FUNCIONES DE GESTIÓN DE TAREAS ---

  function renderTasks(tasksToRender = tasks) {
    taskBoardContainer.innerHTML = '';
    const statuses = ['Pendiente', 'En Progreso', 'Completado'];

    statuses.forEach(status => {
      const column = document.createElement('div');
      column.className = 'task-column';
      column.dataset.status = status;

      const tasksInColumn = tasksToRender.filter(task => task.status === status);

      column.innerHTML = `
        <div class="task-column-header">
          <span>${status}</span>
          <span class="task-count">${tasksInColumn.length}</span>
        </div>
        <div class="task-column-body"></div>
      `;

      const columnBody = column.querySelector('.task-column-body');
      sortAndRenderCards(tasksInColumn, columnBody);
      taskBoardContainer.appendChild(column);
    });

    addDragAndDropListeners();
  }

  function sortAndRenderCards(tasksForColumn, container) {
    container.innerHTML = '';
    const priorityOrder = { 'Alta': 1, 'Media': 2, 'Baja': 3 };
    const today = new Date().setHours(0, 0, 0, 0);

    tasksForColumn.sort((a, b) => {
      const dateA = a.dueDate ? new Date(a.dueDate) : new Date('9999-12-31');
      const dateB = b.dueDate ? new Date(b.dueDate) : new Date('9999-12-31');

      if (dateA - dateB !== 0) {
        if (a.status === 'Completado' && b.status !== 'Completado') return 1;
        if (b.status === 'Completado' && a.status !== 'Completado') return -1;
        return dateA - dateB;
      }
      if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      }
      return a.id - b.id; // Fallback a orden de creación
    });

    tasksForColumn.forEach(task => {
      const card = document.createElement('div');
      card.className = 'task-card';
      card.dataset.id = task.id;
      card.dataset.priority = task.priority;
      card.dataset.status = task.status;
      card.onclick = () => openTaskModal(task);

      card.draggable = true;
      let dueDateHTML = '';
      if (task.dueDate) {
        const dueDate = new Date(task.dueDate + 'T00:00:00-04:00'); // Ajustar a zona horaria local si es necesario
        const isPastDue = dueDate < today && task.status !== 'Completado';
        dueDateHTML = `<span class="task-due-date ${isPastDue ? 'past-due' : ''}">
          Vence: ${new Date(dueDate).toLocaleDateString('es-VE')} ${isPastDue ? ' (Vencida)' : ''}
        </span>`;
      }

      card.innerHTML = `
        <h4>${task.title}</h4>
        <div class="task-card-meta">
          <span class="task-priority">${task.priority}</span>
          ${dueDateHTML}
        </div>
      `;
      container.appendChild(card);
    });
  }

  function addDragAndDropListeners() {
    const cards = document.querySelectorAll('.task-card');
    const columns = document.querySelectorAll('.task-column-body');

    cards.forEach(card => {
      card.addEventListener('dragstart', () => {
        card.classList.add('dragging');
      });
      card.addEventListener('dragend', () => {
        card.classList.remove('dragging');
      });
    });

    columns.forEach(column => {
      column.addEventListener('dragover', e => {
        e.preventDefault();
        const draggingCard = document.querySelector('.dragging');
        if (draggingCard) {
          column.appendChild(draggingCard);
        }
      });

      column.addEventListener('drop', e => {
        e.preventDefault();
        const draggingCard = document.querySelector('.dragging');
        const newStatus = column.parentElement.dataset.status;
        const taskId = draggingCard.dataset.id;

        const task = tasks.find(t => t.id == taskId);
        task.status = newStatus;
        renderTasks(); // Re-renderizar todo para reordenar y actualizar contadores
      });
    });
  }

  function openTaskModal(task = null) {
    taskForm.reset();
    if (task) {
      taskModalTitle.textContent = 'Editar Tarea';
      document.getElementById('task-id').value = task.id;
      document.getElementById('task-title').value = task.title;
      document.getElementById('task-status').value = task.status;
      document.getElementById('task-priority').value = task.priority;
      document.getElementById('task-start-date').value = task.startDate || '';
      document.getElementById('task-due-date').value = task.dueDate || '';
      document.getElementById('task-notes').value = task.notes || '';
    } else {
      taskModalTitle.textContent = 'Nueva Tarea';
      document.getElementById('task-id').value = '';
    }
    taskModal.style.display = 'flex';
  }

  function closeTaskModal() {
    taskModal.style.display = 'none';
  }

  function handleTaskFormSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('task-id').value;
    const taskData = {
      title: document.getElementById('task-title').value.trim(),
      status: document.getElementById('task-status').value,
      priority: document.getElementById('task-priority').value,
      startDate: document.getElementById('task-start-date').value,
      dueDate: document.getElementById('task-due-date').value,
      notes: document.getElementById('task-notes').value.trim(),
    };

    if (!taskData.title) {
      alert('El título de la tarea es obligatorio.');
      return;
    }

    if (id) { // Editar
      const index = tasks.findIndex(t => t.id == id);
      if (index !== -1) {
        tasks[index] = { ...tasks[index], ...taskData, id: Number(id) };
      }
    } else { // Añadir
      const newId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
      tasks.push({ id: newId, ...taskData });
    }
    renderTasks();
    closeTaskModal();
  }

  function handleTaskSearch() {
    const searchTerm = taskSearchInput.value.toLowerCase().trim();
    const filteredTasks = tasks.filter(t =>
      t.title.toLowerCase().includes(searchTerm) ||
      (t.notes && t.notes.toLowerCase().includes(searchTerm))
    );
    renderTasks(filteredTasks);
  }

  function generateTasksFile() {
    const tasksString = `window.dataTasks = ${JSON.stringify(tasks, null, 2)};\n`;
    const blob = new Blob([tasksString], { type: 'text/javascript' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'data-tasks.js';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    alert('¡Archivo data-tasks.js generado! Reemplaza el archivo antiguo en tu proyecto.');
  }

  /**
   * Obtiene el dominio o URL corta para mostrar en las imágenes generadas.
   * Esta función está aislada para no afectar otras URLs funcionales.
   * @returns {string} La URL corta a mostrar.
   */
  function getDisplayUrlForImage() {
    // Prioridad 1: Usar la URL de la tienda definida en config.js
    if (window.CLIENT_CONFIG && window.CLIENT_CONFIG.storeUrl) {
      try {
        const url = new URL(window.CLIENT_CONFIG.storeUrl);
        // Devuelve el hostname sin 'www.' para que sea más corto y limpio.
        return url.hostname.replace(/^www\./, '');
      } catch (e) {
        console.error("La storeUrl en config.js no es una URL válida:", window.CLIENT_CONFIG.storeUrl);
        // Si la URL es inválida, pasamos al siguiente método.
      }
    }
    // Prioridad 2: Si no hay config, intentar derivar del dominio actual.
    // Esto funcionará automáticamente cuando esté en la nube.
    return window.location.hostname.replace(/^www\./, '');
  }

  // --- FUNCIONES DE RECALCULADORA ---

  /**
   * Recalcula los precios de todos los productos basados en una tasa de cambio.
   */
  function handlePriceRecalculation() {
    const rate = parseFloat(exchangeRateInput.value);
    if (isNaN(rate) || rate <= 0) {
      alert('Por favor, introduce una tasa de cambio válida y mayor a cero.');
      return;
    }

    if (!confirm(`¿Estás seguro de que quieres recalcular TODOS los precios con la tasa 1 USD = ${rate} VES? Esta acción no se puede deshacer.`)) {
      return;
    }

    const rounding = roundingOptionSelect.value;

    products.forEach(product => {
      let newPrice = product.monto_base * rate;
      switch (rounding) {
        case 'integer':
          newPrice = Math.round(newPrice);
          break;
        case 'up5':
          newPrice = Math.ceil(newPrice / 5) * 5;
          break;
        // 'none' no hace nada
      }
      product.price = newPrice;
    });

    alert('¡Precios recalculados! No olvides generar y descargar el archivo data.js para guardar los cambios.');
  }

  function handleInflationPriceAdjustment() {
    const refRate = parseFloat(refRateInput.value);
    const varRate = parseFloat(varRateInput.value);
    const bcvRate = parseFloat(bcvRateInput.value);
    const rateType = document.querySelector('input[name="inflation-rate-type"]:checked').value;
    const roundingType = inflationRoundingOption.value;

    let rateToUse;
    let rateName;

    if (rateType === 'ref') {
      if (isNaN(refRate) || refRate <= 0) {
        alert('Por favor, introduce una Tasa Referencial válida y mayor a cero.');
        return;
      }
      rateToUse = refRate;
      rateName = "Referencial";
    } else {
      if (isNaN(varRate) || varRate <= 0) {
        alert('Por favor, introduce una Tasa Variable válida y mayor a cero.');
        return;
      }
      rateToUse = varRate;
      rateName = "Variable";
    }

    if (isNaN(bcvRate) || bcvRate <= 0) {
      alert('Por favor, introduce una Tasa Oficial BCV válida y mayor a cero.');
      return;
    }

    if (!confirm(`¿Estás seguro de que quieres recalcular TODOS los precios?\n\nSe usará la Tasa ${rateName} (${rateToUse}) y la Tasa BCV (${bcvRate}).\n\nEsta acción no se puede deshacer.`)) {
      return;
    }

    products.forEach(product => {
      const adjustedValue = product.monto_base * rateToUse;
      let finalPrice = adjustedValue / bcvRate;

      if (roundingType === 'integer') {
        finalPrice = Math.ceil(finalPrice);
      } else { // twoDecimals
        finalPrice = parseFloat(finalPrice.toFixed(2));
      }
      product.price = finalPrice;
    });

    alert('¡Precios ajustados por inflación! No olvides generar y descargar el archivo data.js para guardar los cambios.');
  }

  /**
   * Genera y descarga un archivo CSV vacío con las cabeceras correctas.
   */
  function generateCsvTemplate() {
    const headers = [
      'name',
      'price',
      'category',
      'code',
      'collection',
      'stock',
      'materials',
      'description',
      'images',
      'colors',
      'isActive',
      'allowBackorder'
    ];
    const csvContent = headers.join(',') + '\n';
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'plantilla_productos.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
  // --- FUNCIONES DE IMPORTACIÓN CSV ---

  /**
   * Inicia el proceso de importación de productos desde un archivo CSV.
   */
  function handleImportCsv() {
    // Creamos un input de tipo file dinámicamente para no tenerlo en el HTML
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = '.csv';

    fileInput.onchange = e => {
      const file = e.target.files[0];
      if (!file) return;

      Papa.parse(file, {
        header: true, // La primera fila del CSV son los encabezados
        skipEmptyLines: true,
        complete: (results) => {
          processCsvData(results.data);
        },
        error: (error) => {
          console.error('Error al leer el archivo CSV:', error);
          alert('Hubo un error al leer el archivo. Asegúrate de que tenga el formato correcto.');
        }
      });
    };

    fileInput.click(); // Abrimos el selector de archivos
  }

  /**
   * Procesa los datos obtenidos del archivo CSV y los añade a la lista de productos.
   * @param {Array<object>} newProductsData - Los datos de los nuevos productos leídos del CSV.
   */
  function processCsvData(newProductsData) {
    const importMode = prompt(
      `Se encontraron ${newProductsData.length} productos.\n\n¿Cómo deseas importarlos?\n\n1. REEMPLAZAR catálogo actual (para un cliente nuevo).\n2. AÑADIR al catálogo existente (para actualizar).\n\nEscribe '1' o '2'. Cualquier otra cosa cancelará la operación.`
    );

    if (importMode !== '1' && importMode !== '2') {
      alert('Importación cancelada.');
      return;
    }

    let lastId = (importMode === '2' && products.length > 0) ? Math.max(...products.map(p => p.id)) : 0;

    const importedProducts = newProductsData.map(row => {
      lastId++;
      return {
        id: lastId,
        code: row.code || '',
        category: row.category || 'sin-categoria',
        collection: row.collection || '',
        name: row.name || 'Sin Nombre',
        price: parseFloat(row.price) || 0,
        stock: parseInt(row.stock, 10) || 0,
        materials: (row.materials || '').split(',').map(m => m.trim()).filter(Boolean),
        description: row.description || '',
        images: (row.images || '').split(',').map(url => url.trim()).filter(Boolean),
        colors: (row.colors || '').split(',').map(url => url.trim()).filter(Boolean),
        isActive: row.isActive ? row.isActive.toLowerCase() === 'true' : true,
        allowBackorder: row.allowBackorder ? row.allowBackorder.toLowerCase() === 'true' : false,
      };
    });

    if (importMode === '1') { // Reemplazar
      products = importedProducts;
      alert(`${importedProducts.length} productos importados. El catálogo anterior ha sido reemplazado.`);
    } else { // Añadir
      products.push(...importedProducts);
      alert(`${importedProducts.length} productos añadidos al catálogo existente.`);
    }

    alert('Importación completa. No olvides generar el archivo data.js para guardar los cambios.');
  }

  /**
   * Maneja la conversión de moneda en tiempo real.
   * @param {string} source - 'usd' o 'ves', indica qué campo se está editando.
   */
  function handleCurrencyConversion(source) {
    const rate = parseFloat(converterExchangeRateInput.value);
    if (isNaN(rate) || rate <= 0) {
      // Si no hay tasa, no hacemos nada o podríamos mostrar un error.
      // Por ahora, simplemente no calculamos.
      return;
    }

    if (source === 'usd') {
      const usdValue = parseFloat(usdInput.value);
      if (!isNaN(usdValue)) {
        vesInput.value = (usdValue * rate).toFixed(2);
      } else {
        vesInput.value = '';
      }
    } else if (source === 'ves') {
      const vesValue = parseFloat(vesInput.value);
      if (!isNaN(vesValue)) {
        usdInput.value = (vesValue / rate).toFixed(2);
      } else {
        usdInput.value = '';
      }
    }
  }

  // --- FUNCIONES DE LA CALCULADORA COMERCIAL ---

  function updateCalculatorDisplay() {
    calculatorDisplay.textContent = calculatorState.displayValue;
    calculatorHistoryDisplay.textContent = calculatorState.historyValue;

  }

  function inputDigit(digit) {
    const { displayValue, waitingForSecondOperand } = calculatorState;
    if (waitingForSecondOperand) {
      calculatorState.displayValue = digit;
      calculatorState.waitingForSecondOperand = false;
    } else {
      calculatorState.displayValue = (displayValue === '0' && digit !== '.') ? digit : displayValue + digit;
    }
    // Siempre actualizamos el historial con lo que se está escribiendo.
    calculatorState.historyValue += digit;
  }

  function handleOperator(nextOperator) {
    const { firstOperand, displayValue, operator } = calculatorState;
    const inputValue = parseFloat(displayValue);

    const operatorSymbols = {
      add: '+',
      subtract: '-',
      multiply: '×',
      divide: '÷',
    };
    const symbol = operatorSymbols[nextOperator];

    if (nextOperator === 'calculate') {
      if (!calculatorState.historyValue || calculatorState.historyValue.includes('=')) return;
      try {
        // Reemplazamos los símbolos visuales por operadores reales para eval()
        const expression = (calculatorState.historyValue + calculatorState.displayValue).replace(/×/g, '*').replace(/÷/g, '/');
        const result = eval(expression); // eval() es seguro aquí porque solo procesamos números y operadores controlados.
        calculatorState.displayValue = `${parseFloat(result.toFixed(7))}`;
        calculatorState.historyValue = `${expression.replace(/\*/g, '×').replace(/\//g, '÷')} =`;
      } catch (error) {
        calculatorState.displayValue = 'Error';
        calculatorState.historyValue = '';
      }
      calculatorState.waitingForSecondOperand = true;
    } else {
      if (calculatorState.waitingForSecondOperand && !calculatorState.historyValue.includes('=')) {
        // Si el usuario presiona un operador, luego otro, reemplazamos el último.
        calculatorState.historyValue = calculatorState.historyValue.slice(0, -3);
      }
      calculatorState.historyValue = `${calculatorState.displayValue} ${symbol} `;
      calculatorState.waitingForSecondOperand = true;
    }
  }

  function resetCalculator() {
    calculatorState.displayValue = '0';
    calculatorState.historyValue = '';
  }

  /**
   * Maneja los clics en los botones de la calculadora.
   * @param {Event} e - El evento de clic.
   */
  function handleCalculatorClick(e) {
    const { target } = e;
    const { action } = target.dataset;
    const keyContent = target.textContent;

    if (!target.matches('button')) return;

    // Si el botón tiene un data-action, es un operador o una función especial
    if (action) {
      if (['add', 'subtract', 'multiply', 'divide', 'calculate'].includes(action)) {
        handleOperator(action);
      } else if (action === 'decimal') {
        inputDecimal(keyContent);
      } else if (action === 'clear') {
        resetCalculator();
      } else if (action === 'sign') {
        inputSign();
      } else if (action === 'percent') {
        inputPercent();
      }
    } else {
      if (calculatorState.historyValue.includes('=')) {
        resetCalculator();
      }
      // Si no tiene data-action, asumimos que es un dígito numérico.
      inputDigit(keyContent);
    }

    updateCalculatorDisplay();
  }

  /**
   * Ajusta los precios de todos los productos basado en las tasas de inflación.
   */
  function handleBulkInflationPriceAdjustment() {
    const refRate = parseFloat(refRateInput.value);
    const varRate = parseFloat(varRateInput.value);
    const bcvRate = parseFloat(bcvRateInput.value);
    const rateType = document.querySelector('input[name="inflation-rate-type"]:checked').value;
    const roundingType = inflationRoundingOption.value;

    let rateToUse;
    let rateName;

    if (rateType === 'ref') {
      if (isNaN(refRate) || refRate <= 0) {
        alert('Por favor, introduce una Tasa Referencial válida y mayor a cero.');
        return;
      }
      rateToUse = refRate;
      rateName = "Referencial";
    } else {
      if (isNaN(varRate) || varRate <= 0) {
        alert('Por favor, introduce una Tasa Variable válida y mayor a cero.');
        return;
      }
      rateToUse = varRate;
      rateName = "Variable";
    }

    if (isNaN(bcvRate) || bcvRate <= 0) {
      alert('Por favor, introduce una Tasa Oficial BCV válida y mayor a cero.');
      return;
    }

    if (!confirm(`¿Estás seguro de que quieres recalcular TODOS los precios?\n\nSe usará la Tasa ${rateName} (${rateToUse}) y la Tasa BCV (${bcvRate}).\n\nEsta acción no se puede deshacer.`)) {
      return;
    }

    products.forEach(product => {
      const adjustedValue = product.monto_base * rateToUse;
      let finalPrice = adjustedValue / bcvRate;

      if (roundingType === 'integer') {
        finalPrice = Math.ceil(finalPrice);
      } else { // twoDecimals
        finalPrice = parseFloat(finalPrice.toFixed(2));
      }
      product.price = finalPrice;
    });

    alert('¡Precios ajustados por inflación! No olvides generar y descargar el archivo data.js para guardar los cambios.');
    // Si había un producto seleccionado para ajuste individual, refrescamos su precio.
    if (selectedInflationProduct) {
      selectProductForInflationAdjustment(selectedInflationProduct.id);
    }
  }

  function renderInflationSearchResults(productsToRender) {
    if (productsToRender.length === 0) {
      inflationSearchResultsContainer.innerHTML = '<p style="padding: 1rem; text-align: center;">No se encontraron productos.</p>';
    } else {
      inflationSearchResultsContainer.innerHTML = `
        <table class="product-table"><tbody>
          ${productsToRender.map(p => `
            <tr data-id="${p.id}" class="selectable-row">
              <td>${p.id}</td>
              <td><img src="${p.images[0] ? `../${p.images[0].replace('./', '')}` : ''}" class="search-result-img"></td>
              <td>${p.name}</td>
              <td>$${p.price.toFixed(2)}</td>
            </tr>`).join('')}
        </tbody></table>`;
    }
    inflationSearchResultsContainer.style.display = 'block';
  }

  /**
   * Calcula y muestra el nuevo precio para el producto individual seleccionado.
   */
  function calculateIndividualInflationPrice() {
    if (!selectedInflationProduct) return;

    const refRate = parseFloat(individualRefRateInput.value);
    const varRate = parseFloat(individualVarRateInput.value);
    const bcvRate = parseFloat(individualBcvRateInput.value);
    const rateType = document.querySelector('input[name="individual-inflation-rate-type"]:checked').value;
    const roundingType = individualInflationRoundingOption.value;

    let rateToUse = (rateType === 'ref') ? refRate : varRate;

    if (isNaN(rateToUse) || rateToUse <= 0 || isNaN(bcvRate) || bcvRate <= 0) {
      document.getElementById('inflation-new-price').textContent = '...';
      return;
    }

    const adjustedValue = selectedInflationProduct.monto_base * rateToUse;
    let finalValue = adjustedValue / bcvRate;

    if (roundingType === 'integer') {
      finalValue = Math.ceil(finalValue);
    } else { // twoDecimals
      finalValue = parseFloat(finalValue.toFixed(2));
    }

    document.getElementById('inflation-new-price').textContent = finalValue.toFixed(2);
  }

  /**
   * Aplica el ajuste de precio solo al producto seleccionado.
   */
  function applyIndividualInflationAdjustment() {
    const newPriceText = document.getElementById('inflation-new-price').textContent;
    const newPrice = parseFloat(newPriceText);

    if (!selectedInflationProduct || isNaN(newPrice)) {
      alert('No se pudo aplicar el cambio. Asegúrate de que las tasas son correctas.');
      return;
    }

    if (confirm(`¿Aplicar el nuevo precio de $${newPrice.toFixed(2)} al producto "${selectedInflationProduct.name}"?`)) {
      const productIndex = products.findIndex(p => p.id === selectedInflationProduct.id);
      if (productIndex !== -1) {
        products[productIndex].price = newPrice;
        alert('Precio actualizado. No olvides generar el archivo data.js para guardar los cambios.');
        // Reiniciar la herramienta a su estado inicial.
        // ¡CONEXIÓN! Usamos la nueva función de reseteo.
        resetIndividualInflationAdjuster();
      }
    }
  }

  /**
   * Reinicia la interfaz del ajustador de precios individual.
   */
  function resetIndividualInflationAdjuster() { // ¡NUEVA FUNCIÓN!
    inflationProductSearchInput.value = '';
    individualAdjustmentArea.style.display = 'none';
    selectedInflationProduct = null;
    inflationProductSearchInput.focus();
    hideInflationSearchResults(); // Ocultamos los resultados si estaban visibles
  }

  /**
   * Maneja la búsqueda de productos para el ajuste individual.
   */
  function handleInflationProductSearch() {
    const searchTerm = inflationProductSearchInput.value.toLowerCase().trim();
    if (searchTerm.length < 1) {
      inflationSearchResultsContainer.style.display = 'none';
      return;
    }
    const filteredProducts = products.filter(p =>
      p.name.toLowerCase().includes(searchTerm) || String(p.id).includes(searchTerm)
    );
    renderInflationSearchResults(filteredProducts);
  }

  /**
   * Oculta el contenedor de resultados de búsqueda de inflación.
   */
  function hideInflationSearchResults() { // ¡NUEVA FUNCIÓN!
    if (inflationSearchResultsContainer) {
      inflationSearchResultsContainer.style.display = 'none';
    }
  }
  function selectProductForInflationAdjustment(productId) {
    const product = products.find(p => p.id === Number(productId));
    if (!product) return;

    selectedInflationProduct = product;
    document.getElementById('inflation-product-name').textContent = product.name;
    document.getElementById('inflation-current-price').textContent = product.price.toFixed(2);
    individualAdjustmentArea.style.display = 'block';
    hideInflationSearchResults();
    inflationProductSearchInput.value = product.name;
    calculateIndividualInflationPrice(); // Calcular el precio inmediatamente
  }

  /**
   * Copia la URL generada al portapapeles.
   */
  function copyMarketingUrl() {
    if (!marketingGeneratedUrl.value) return;
    marketingGeneratedUrl.select();
    document.execCommand('copy');
    marketingCopyUrlBtn.textContent = '¡Copiado!';
    setTimeout(() => { marketingCopyUrlBtn.textContent = 'Copiar Enlace'; }, 1500);
  }

  function openSocialPostModal() {
    if (!socialPostEditorModal) return;
    socialPostEditorModal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Evita el scroll del fondo
    generateSocialPost(); // Genera el contenido al abrir
  }

  function closeSocialPostModal() {
    if (!socialPostEditorModal) return;
    socialPostEditorModal.style.display = 'none';
    document.body.style.overflow = ''; // Restaura el scroll

    // Limpiamos el estado de la herramienta de marketing para el próximo uso.
    marketingProductSearchInput.value = ''; // Limpiamos el campo de texto
    marketingProductSearchInput.style.display = 'block'; // Mostramos de nuevo el input de búsqueda

    const selectedArea = document.getElementById('marketing-product-selected-area');
    if (selectedArea) {
      selectedArea.style.display = 'none'; // Ocultamos el área del producto seleccionado
    }

    selectedMarketingProduct = null;
  }

  /**
   * Popula el dropdown de plantillas basado en el formato de red social seleccionado.
   */
  function populateTemplateSelector() {
    const selectedFormat = socialPlatformSelect.value;
    const relevantTemplates = socialTemplates.filter(t => t.format === selectedFormat || t.format === 'all');

    socialTemplateSelect.innerHTML = ''; // Limpiar opciones anteriores

    relevantTemplates.forEach(template => {
      const option = document.createElement('option');
      option.value = template.url; // El valor es la URL de la imagen
      option.textContent = template.name;
      socialTemplateSelect.appendChild(option);
    });
  }


  /**
   * Genera una imagen y texto para redes sociales basados en el producto seleccionado.
   */
  async function generateSocialPost() {
    if (!selectedMarketingProduct) return;

    const format = socialPlatformSelect.value;
    const canvas = socialPostCanvas;
    const ctx = canvas.getContext('2d');
    const formats = {
      'instagram-post': { width: 1080, height: 1080 },
      'instagram-story': { width: 1080, height: 1920 },
      'facebook-post': { width: 1200, height: 630 },
      'whatsapp-status': { width: 1080, height: 1920 },
      'pinterest-pin': { width: 1000, height: 1500 },
      'tiktok-video': { width: 1080, height: 1920 }
    };

    const { width, height } = formats[format];
    canvas.width = width;
    canvas.height = height;

    // Limpiamos el canvas
    ctx.clearRect(0, 0, width, height);

    // 1. Cargar todas las imágenes necesarias (plantilla, producto, logo)
    const templateImage = new Image();
    const productImage = new Image();
    const logoImage = new Image();

    productImage.crossOrigin = "Anonymous";
    logoImage.crossOrigin = "Anonymous";

    // Asignar fuentes
    const templateImageUrl = socialTemplateSelect.value; // ¡NUEVO! Obtenemos la plantilla del nuevo dropdown.
    if (templateImageUrl) {
      templateImage.src = templateImageUrl;
    }
    const productImageUrl = (selectedMarketingProduct.images && selectedMarketingProduct.images.length > 0) ? (baseStoreImagePath + selectedMarketingProduct.images[0].replace('./', '')) : (baseStoreImagePath + 'images/placeholder.png');
    productImage.src = productImageUrl;

    const logoImageUrl = window.CLIENT_CONFIG.logoUrl;
    if (logoImageUrl) {
      logoImage.src = baseStoreImagePath + (logoImageUrl || '').replace('./', '');
    }

    // Esperar a que todas las imágenes carguen para evitar errores de dibujo
    await Promise.all([
      // La plantilla se carga desde una ruta relativa al dashboard, no necesita baseStoreImagePath
      templateImage.src ? new Promise(r => templateImage.onload = r) : Promise.resolve(),
      productImage.src ? new Promise(r => productImage.onload = r) : Promise.resolve(),
      logoImage.src ? new Promise(r => logoImage.onload = r) : Promise.resolve()
    ]);

    // 2. Dibujar Capa 1: El Fondo (Plantilla o color sólido)
    if (templateImage.src && templateImage.complete) {
      ctx.drawImage(templateImage, 0, 0, width, height);
    } else {
      ctx.fillStyle = socialBgColorInput.value; // Usamos el color del selector
      ctx.fillRect(0, 0, width, height);
    }

    // --- LÓGICA DE COMPOSICIÓN INTELIGENTE (NUEVA ARQUITECTURA) ---
    const isWideFormat = width > height;

    // Función auxiliar para dibujar la imagen centrada en una zona rectangular
    function drawImageInZone(image, zone, padding = 0.9) { // 90% de la zona
      const imgAspectRatio = image.width / image.height;
      const zoneAspectRatio = zone.width / zone.height;
      let drawWidth, drawHeight, dx, dy;

      if (imgAspectRatio > zoneAspectRatio) {
        drawWidth = zone.width * padding;
        drawHeight = drawWidth / imgAspectRatio;
      } else {
        drawHeight = zone.height * padding;
        drawWidth = drawHeight * imgAspectRatio;
      }
      dx = zone.x + (zone.width - drawWidth) / 2;
      dy = zone.y + (zone.height - drawHeight) / 2;
      ctx.drawImage(image, dx, dy, drawWidth, drawHeight);
      return { x: dx, y: dy, w: drawWidth, h: drawHeight }; // Devolvemos la posición y tamaño real
    }

    if (isWideFormat) {
      // --- LAYOUT HORIZONTAL (2 COLUMNAS) ---
      const imageZone = { x: 0, y: 0, width: width * 0.6, height: height };
      const textZone = { x: width * 0.6, y: 0, width: width * 0.4, height: height };

      // Dibuja la imagen en su zona
      drawImageInZone(productImage, imageZone, 0.85); // 85% de la zona para dejar margen

      // Dibuja los textos en su zona
      ctx.fillStyle = '#333';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // Fondo semitransparente para el texto para asegurar legibilidad
      ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
      ctx.fillRect(textZone.x + textZone.width * 0.05, textZone.height * 0.2, textZone.width * 0.9, textZone.height * 0.6);

      // Nombre del producto (Arriba)
      ctx.fillStyle = socialTextColorInput.value; // Usamos el color del selector
      ctx.font = 'bold 60px Arial';
      ctx.fillText(selectedMarketingProduct.name, textZone.x + textZone.width / 2, textZone.height * 0.3, textZone.width * 0.9);

      // Precio (Abajo)
      ctx.font = 'bold 80px Arial';
      ctx.fillStyle = socialPriceColorInput.value;
      ctx.fillText(`$${selectedMarketingProduct.price.toFixed(2)}`, textZone.x + textZone.width / 2, textZone.height * 0.55);

      // Logo (en el centro)
      if (logoImage.src && logoImage.complete) {
        const logoAspectRatio = logoImage.width / logoImage.height;
        const logoHeight = 50;
        const logoWidth = logoHeight * logoAspectRatio;
        ctx.drawImage(logoImage, textZone.x + (textZone.width - logoWidth) / 2, textZone.height * 0.75, logoWidth, logoHeight);
      }

    } else {
      // --- LAYOUT VERTICAL (1 COLUMNA) ---
      const nameZone = { x: 0, y: 0, width: width, height: height * 0.15 };
      const imageZone = { x: 0, y: height * 0.15, width: width, height: height * 0.70 };
      const logoAndUrlZone = { x: 0, y: height * 0.85, width: width, height: height * 0.15 };


      // Dibuja la Imagen
      const imgRect = drawImageInZone(productImage, imageZone, 0.9); // 90% de la zona

      // Fondo semitransparente para el nombre
      ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
      ctx.fillRect(0, nameZone.y, width, nameZone.height);

      // Dibuja el Nombre
      ctx.fillStyle = socialTextColorInput.value; // Usamos el color del selector
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = 'bold 68px Arial';
      ctx.fillText(selectedMarketingProduct.name, width / 2, nameZone.y + nameZone.height / 2, width * 0.9);

      // --- Dibuja el Precio con su fondo no uniforme ---
      const priceText = `$${selectedMarketingProduct.price.toFixed(2)}`;
      ctx.font = 'bold 92px Arial';
      const priceMetrics = ctx.measureText(priceText);
      const priceBoxWidth = priceMetrics.width * 1.2;
      const priceBoxHeight = 120;
      const priceX = width - priceBoxWidth - 20; // A la derecha
      const priceY = imgRect.y + imgRect.h - (priceBoxHeight * 1.5); // Superpuesto en la esquina inferior derecha de la imagen

      // Dibuja el fondo "no uniforme" (un polígono irregular)
      ctx.fillStyle = socialPriceBgColorInput.value;
      ctx.beginPath();
      ctx.moveTo(priceX - 10, priceY + 20);
      ctx.lineTo(priceX + priceBoxWidth + 15, priceY - 15);
      ctx.lineTo(priceX + priceBoxWidth - 20, priceY + priceBoxHeight + 10);
      ctx.lineTo(priceX, priceY + priceBoxHeight - 10);
      ctx.closePath();
      ctx.fill();

      // Dibuja el texto del precio
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = socialPriceColorInput.value;
      ctx.fillText(priceText, priceX + priceBoxWidth / 2, priceY + priceBoxHeight / 2);

    }

    // --- DIBUJA LA BARRA INFERIOR (LOGO + URL) - Lógica unificada ---
    const bottomBar = { x: 0, y: height * 0.9, width: width, height: height * 0.1 };
    const padding = 40;

    // Dibuja el Logo a la izquierda
    if (logoImage.src && logoImage.complete) {
      const logoHeight = bottomBar.height * 0.6;
      const logoWidth = logoHeight * (logoImage.width / logoImage.height);
      ctx.drawImage(logoImage, padding, bottomBar.y + (bottomBar.height - logoHeight) / 2, logoWidth, logoHeight);
    }

    // Dibuja la URL a la derecha (con ajuste dinámico de fuente)
    const displayUrl = getDisplayUrlForImage(); // Usamos la nueva función dedicada.
    ctx.fillStyle = socialUrlColorInput.value; // Usamos el color del nuevo selector
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.font = `bold 28px Arial`; // Un tamaño de fuente consistente y legible.
    ctx.fillText(displayUrl, bottomBar.width - padding, bottomBar.y + bottomBar.height / 2);

    // 4. Generar texto para el post
    const brandName = window.CLIENT_CONFIG.brandName || 'GEMS.Store';
    const brandHashtag = `#${brandName.replace(/[\s.]+/g, '')}`; // Crea un hashtag como #GEMSStore

    let postText = `¡Disponible en ${brandName}! ✨\n\n`;
    postText += `${selectedMarketingProduct.name}\n\n`;
    postText += `¡Activa tu Compra Programada y págalo en cómodas cuotas! 💳\n\n`;
    postText += `Precio: $${selectedMarketingProduct.price.toFixed(2)}\n\n`;
    postText += `Pídelo directamente aquí:\n\n${marketingGeneratedUrl.value}\n\n`;
    postText += `${brandHashtag} #${selectedMarketingProduct.category} #CalidadDeVida`;
    socialPostText.value = postText;

    // Habilitar botones
    socialCopyTextBtn.disabled = false;
    socialDownloadImageBtn.disabled = false;
  }

  function downloadSocialImage() {
    const link = document.createElement('a');
    const format = socialPlatformSelect.value;
    link.download = `post-${format}-${selectedMarketingProduct.name.replace(/\s+/g, '-')}.png`;
    link.href = socialPostCanvas.toDataURL('image/png');
    link.click();
  }

  function copySocialText() {
    socialPostText.select();
    document.execCommand('copy');
  }

  /**
   * Cierra el modal de búsqueda.
   */
  function hideMarketingResults() {
    marketingSearchResultsContainer.style.display = 'none';
  }

  /**
   * Maneja la entrada en el campo de búsqueda de marketing, mostrando el modal con resultados.
   */
  function handleMarketingSearchInput() {
    const searchTerm = marketingProductSearchInput.value.toLowerCase().trim();
    if (searchTerm.length >= 1) { // Mostramos resultados desde el primer caracter
      const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm) ||
        String(p.id).includes(searchTerm) ||
        (p.code && p.code.toLowerCase().includes(searchTerm))
      );
      renderMarketingSearchResults(filteredProducts);
      marketingSearchResultsContainer.style.display = 'block';
    } else {
      hideMarketingResults();
    }
  }

  /**
   * Renderiza los resultados de la búsqueda en el modal de marketing.
   * @param {Array<object>} productsToRender - Lista de productos a mostrar.
   */
  function renderMarketingSearchResults(productsToRender) {
    if (productsToRender.length === 0) {
      marketingSearchResultsContainer.innerHTML = '<p style="text-align:center; padding: 1rem;">No se encontraron productos.</p>';
      return;
    }

    marketingSearchResultsContainer.innerHTML = `
      <table class="product-table">
        <thead>
          <tr><th>Imagen</th><th>ID</th><th>Nombre</th><th>Categoría</th><th>Precio</th></tr>
        </thead>
        <tbody>
          ${productsToRender.map(p => `
            <tr data-action="select-marketing-product" data-id="${p.id}" class="selectable-row">
              <td><img src="${p.images[0] ? `../${p.images[0].replace('./', '')}` : ''}" alt="${p.name}" class="search-result-img"></td>
              <td>${p.id}</td>
              <td>${p.name}</td>
              <td>${p.category}</td>
              <td>$${p.price.toFixed(2)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }

  /**
   * Selecciona un producto del modal y genera el enlace.
   * @param {number} productId - El ID del producto seleccionado.
   */
  function selectProductForMarketing(productId) {
    const product = products.find(p => p.id === productId);
    selectedMarketingProduct = product; // Guardamos el producto seleccionado
    if (!product) return;

    // Ocultamos el input de búsqueda y mostramos el área de producto seleccionado
    marketingProductSearchInput.style.display = 'none';
    const selectedArea = document.getElementById('marketing-product-selected-area');
    selectedArea.style.display = 'flex';

    // Llenamos la vista previa
    document.getElementById('marketing-product-preview-img').src = product.images[0] ? `../${product.images[0].replace('./', '')}` : '';
    document.getElementById('marketing-product-preview-name').textContent = product.name;
    document.getElementById('marketing-product-preview-price').textContent = `$${product.price.toFixed(2)}`;

    // Usamos la URL base del config.js para construir el enlace.
    const siteRootUrl = (window.CLIENT_CONFIG && window.CLIENT_CONFIG.storeUrl) ? window.CLIENT_CONFIG.storeUrl : window.location.href.replace(/dashboard\/.*$/, '');
    const url = `${siteRootUrl}share.html?product=${product.id}`; // ¡CORRECCIÓN! Usamos share.html para marketing.
    marketingGeneratedUrl.value = url;

    hideMarketingResults();
  }

  /**
   * Reinicia la herramienta de marketing a su estado inicial.
   */
  function resetMarketingTool() {
    marketingProductSearchInput.value = '';
    marketingProductSearchInput.style.display = 'block';
    marketingProductSearchInput.focus();

    const selectedArea = document.getElementById('marketing-product-selected-area');
    if (selectedArea) {
      selectedArea.style.display = 'none';
    }

    selectedMarketingProduct = null;
    hideMarketingResults();
  }

  // --- FUNCIONES DE PRODUCTOS ---

  /**
   * Renderiza las vistas previas de las imágenes en el modal.
   * @param {string[]} imageUrls - Array de URLs de imágenes.
   * @param {HTMLElement} container - El contenedor donde se renderizarán las vistas previas.
   * @param {string} type - 'images' o 'colors' para saber qué array temporal actualizar.
   */
  function renderImagePreviews(imageUrls, container, type) {
    container.innerHTML = '';
    imageUrls.forEach((url, index) => {
      const item = document.createElement('div');
      item.className = 'image-preview-item';
      item.innerHTML = `
        <img src="${url}" alt="Vista previa" onerror="this.onerror=null; this.src='${baseStoreImagePath}images/placeholder.png';">
        <button type="button" class="remove-image-btn" data-index="${index}" data-type="${type}" title="Eliminar imagen">&times;</button>
      `;
      container.appendChild(item);
    });
  }

  /**
   * Maneja la eliminación de una imagen de la lista temporal.
   * @param {Event} e - El evento de clic.
   */
  function handleRemoveImage(e) {
    if (!e.target.classList.contains('remove-image-btn')) return;
    const index = parseInt(e.target.dataset.index, 10);
    const type = e.target.dataset.type;

    if (type === 'images') {
      tempImages.splice(index, 1);
      renderImagePreviews(tempImages, imagesPreviewContainer, 'images');
    } else if (type === 'colors') {
      tempColors.splice(index, 1);
      renderImagePreviews(tempColors, colorsPreviewContainer, 'colors');
    }
  }

  /**
   * Abre el modal del formulario, opcionalmente con datos de un producto.
   * @param {object|null} product - El producto a editar, o null para crear uno nuevo.
   */
  function openProductModal(product = null) {
    // Poblamos el dropdown de categorías
    const categorySelect = document.getElementById('product-category');
    categorySelect.innerHTML = '<option value="">-- Selecciona una categoría --</option>'; // Opción por defecto
    categories.forEach(cat => {
      const option = document.createElement('option');
      option.value = cat.name;
      option.textContent = cat.description;
      categorySelect.appendChild(option);
    });

    productForm.reset(); // Limpia el formulario
    // Limpiar vistas previas y arrays temporales
    tempImages = [];
    tempColors = [];
    imagesPreviewContainer.innerHTML = '';
    colorsPreviewContainer.innerHTML = '';

    if (product) {
      productModalTitle.textContent = 'Editar Producto';
      document.getElementById('product-id').value = product.id;
      document.getElementById('product-id-display').value = product.id;
      document.getElementById('product-name').value = product.name;
      document.getElementById('product-code').value = product.code || '';
      categorySelect.value = product.category;
      document.getElementById('product-price').value = product.price;
      document.getElementById('product-stock').value = product.stock ?? 0;
      document.getElementById('product-collection').value = product.collection || '';
      document.getElementById('product-materials').value = (product.materials || []).join(', ');
      document.getElementById('product-description').value = product.description || '';
      document.getElementById('product-isActive').checked = product.isActive;
      document.getElementById('product-allowBackorder').checked = product.allowBackorder || false;

      tempImages = [...(product.images || [])].map(img => img.startsWith(baseStoreImagePath) ? img : `${baseStoreImagePath}${img.replace(/^\.\//, '')}`);
      tempColors = [...(product.colors || [])].map(img => img.startsWith(baseStoreImagePath) ? img : `${baseStoreImagePath}${img.replace(/^\.\//, '')}`);

      renderImagePreviews(tempImages, imagesPreviewContainer, 'images');
      renderImagePreviews(tempColors, colorsPreviewContainer, 'colors');
    } else {
      productModalTitle.textContent = 'Añadir Nuevo Producto';
      document.getElementById('product-id').value = '';
      document.getElementById('product-id-display').value = '(Se generará automáticamente)';
    }
    productModal.style.display = 'flex';
  }

  function closeProductModal() {
    productModal.style.display = 'none';
    searchInput.value = ''; // Limpiar la barra de búsqueda
    searchInput.focus(); // Poner el foco de nuevo en la búsqueda
  }

  /**
   * Guarda los cambios del formulario (añadir o editar).
   * @param {Event} e - El evento de submit del formulario.
   */
  function handleFormSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('product-id').value;

    const productData = {
      id: id ? Number(id) : (products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1),
      name: document.getElementById('product-name').value,
      code: document.getElementById('product-code').value,
      category: document.getElementById('product-category').value,
      collection: document.getElementById('product-collection').value,
      price: parseFloat(document.getElementById('product-price').value),
      stock: parseInt(document.getElementById('product-stock').value, 10) || 0,
      materials: document.getElementById('product-materials').value.split(',').map(mat => mat.trim()),
      description: document.getElementById('product-description').value,
      images: tempImages.map(url => url.replace(baseStoreImagePath, './')), // Guardamos la ruta relativa a la tienda
      colors: tempColors.map(url => url.replace(baseStoreImagePath, './')), // Guardamos la ruta relativa a la tienda
      isActive: document.getElementById('product-isActive').checked,
      allowBackorder: document.getElementById('product-allowBackorder').checked,
      // Campos que no están en el form se mantienen del original o por defecto
      dispatch: 'Lunes de c/semana, al completar pago', // Valor por defecto
      warranty: 'Contra-entrega', // Valor por defecto
    };

    if (id) {
      // Editar
      const index = products.findIndex(p => p.id === Number(id));
      if (index !== -1) {
        products[index] = { ...products[index], ...productData };
      }
    } else {
      // Añadir
      products.push(productData);
    }

    closeProductModal();
  }
  function handleTableActions(e) {
    // Esta función está obsoleta y se puede eliminar o dejar vacía.
  }
  function handleDeleteCategory(categoryId) {
    const categoryToDelete = categories.find(c => c.id == categoryId);
    if (!categoryToDelete) return;

    const productsInCategory = products.filter(p => p.category === categoryToDelete.name);

    if (productsInCategory.length > 0) {
      alert(`No se puede eliminar la categoría "${categoryToDelete.description}".\nEstá asignada a ${productsInCategory.length} producto(s).\n\nPor favor, reasigna esos productos a otra categoría antes de poder eliminarla.`);
      return;
    }

    if (confirm(`¿Estás seguro de que quieres eliminar la categoría "${categoryToDelete.description}"? Esta acción no se puede deshacer.`)) {
      categories = categories.filter(c => c.id != categoryId);
      closeCategoryModal();
    }
  }

  /**
   * Filtra y renderiza los productos según el término de búsqueda.
   */
  function handleProductSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    if (searchTerm.length < 1) { // Mostramos resultados desde el primer caracter
      hideProductSearchResults();
      return;
    }

    const filteredProducts = products.filter(p =>
      p.name.toLowerCase().includes(searchTerm) || String(p.id).includes(searchTerm) || (p.code && p.code.toLowerCase().includes(searchTerm))
    );

    renderProductSearchResults(filteredProducts);
    openProductSearchModal();
  }

  function renderProductSearchResults(productsToRender) {
    if (productsToRender.length === 0) {
      productSearchResultsContainer.innerHTML = '<p style="text-align:center; padding: 1rem;">No se encontraron productos.</p>';
      return;
    }

    productSearchResultsContainer.innerHTML = `
      <table class="product-table">
        <thead>
          <tr><th>ID</th><th>Nombre</th><th>Categoría</th><th>Precio</th></tr>
        </thead>
        <tbody>
          ${productsToRender.map(p => `
            <tr data-id="${p.id}" class="selectable-row">
              <td>${p.id}</td>
              <td>${p.name}</td>
              <td>${p.category}</td>
              <td>$${p.price.toFixed(2)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }

  function selectProductFromSearch(productId) {
    const product = products.find(p => p.id === Number(productId));
    if (product) {
      openProductModal(product);
    }
    hideProductSearchResults();
  }

  function openProductSearchModal() { productSearchResultsContainer.style.display = 'block'; }
  function hideProductSearchResults() { productSearchResultsContainer.style.display = 'none'; }

  /**
   * Genera el contenido del archivo data.js y lo descarga.
   */
  function generateAndDownloadFile() {
    // Convertimos ambos arrays (productos y categorías) a un string con formato legible.
    const productsString = JSON.stringify(products, null, 2);
    // Asumimos que las categorías también podrían ser gestionadas en el futuro. Por ahora, las tomamos del objeto window.
    const categoriesString = JSON.stringify(categories, null, 2);

    // Creamos el contenido completo del archivo, respetando la estructura original.
    const fileContent = `window.dataCategories = ${categoriesString};\n\nwindow.dataProducts = ${productsString};\n`;

    const blob = new Blob([fileContent], { type: 'text/javascript' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'data.js';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    alert('¡Archivo data.js generado! Reemplaza el archivo antiguo en tu proyecto.');
  }

  /**
   * Genera el contenido del archivo data-blog.js y lo descarga.
   */
  function generateBlogFile() {
    const blogString = `window.blogPosts = ${JSON.stringify(blogPosts, null, 2)};\n`;
    const blob = new Blob([blogString], { type: 'text/javascript' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'data-blog.js';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    alert('¡Archivo data-blog.js generado! Reemplaza el archivo antiguo en tu proyecto.');
  }

  /**
   * Función de utilidad para descargar un archivo de texto.
   * @param {string} content - El contenido del archivo.
   * @param {string} fileName - El nombre del archivo a descargar.
   * @param {string} contentType - El tipo MIME del archivo.
   */
  function downloadFile(content, fileName, contentType) {
    const blob = new Blob([content], { type: contentType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  /**
   * Genera y descarga el archivo data-rates.js actualizado.
   */
  function generateRatesFile() {
    // ¡CORRECCIÓN! Esta función ahora solo se encarga de generar el archivo
    // con los datos que ya están en memoria (modificados por el nuevo CRUD).
    // Ya no crea registros nuevos.
    const ratesString = `window.RATES_CONFIG = ${JSON.stringify(ratesConfig, null, 2)};\n`;
    downloadFile(ratesString, 'data-rates.js', 'text/javascript');
  }

  // --- NUEVO CRUD DE TASAS OPERATIVAS ---

  /**
   * Renderiza el nuevo gestor de tasas operativas, limpio y funcional.
   */
  function renderRatesManager() {
    const history = ratesConfig.operationalRates.GEMS_STORE_V1.history;
    history.sort((a, b) => new Date(b.date) - new Date(a.date));
 
    exchangeBoard.innerHTML = `
      <div class="rates-manager-layout">
        <div class="rates-list-panel">
          <div class="rates-list-header">
            <h4>Historial de Tasas</h4>
          </div>
          <div class="rates-list-body">
            <table class="product-table">
              <thead>
                <tr><th>Fecha</th><th>Tasa Ref.</th><th>Acciones</th></tr>
              </thead>
              <tbody>
                ${history.map(rate => `
                  <tr data-date="${rate.date}" class="selectable-row">
                    <td>${rate.date}</td>
                    <td>${rate.refRate}</td>
                    <td>
                      <button class="btn-icon" data-action="edit-rate" title="Editar">✏️</button>
                      <button class="btn-icon" data-action="delete-rate" title="Eliminar">🗑️</button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
        <div class="rates-editor-panel">
          <form id="rate-editor-form">
            <h4 id="rate-editor-title">Añadir Nueva Tasa</h4>
            <input type="hidden" id="rate-editor-id">
            <div class="form-group">
              <label for="rate-editor-date">Fecha</label>
              <input type="date" id="rate-editor-date" class="form-control" required>
            </div>
            <div class="form-group">
              <label for="rate-editor-refRate">Tasa Ref.</label>
              <input type="number" id="rate-editor-refRate" step="any" class="form-control" required>
            </div>
            <div class="form-group">
              <label for="rate-editor-varRate">Tasa Var.</label>
              <input type="number" id="rate-editor-varRate" step="any" class="form-control" required>
            </div>
            <div class="form-group">
              <label for="rate-editor-bcvRate">Tasa BCV</label>
              <input type="number" id="rate-editor-bcvRate" step="any" class="form-control" required>
            </div>
            <div class="form-actions">
              <button type="button" id="rate-editor-cancel" class="btn btn-secondary" style="display: none;">Cancelar</button>
              <button type="submit" class="btn btn-success">Guardar</button>
            </div>
          </form>
        </div>
      </div>
    `;
    // Resetear el formulario al modo "Añadir" por defecto
    resetRateEditor();
  }

  /**
   * Carga los datos de una tasa en el formulario de edición.
   * @param {string} date - La fecha de la tasa a editar.
   */
  function loadRateInEditor(date) {
    const rate = ratesConfig.operationalRates.GEMS_STORE_V1.history.find(r => r.date === date);
    if (!rate) return;

    document.getElementById('rate-editor-title').textContent = 'Editar Tasa';
    document.getElementById('rate-editor-id').value = rate.date; // Usamos la fecha como ID
    document.getElementById('rate-editor-date').value = rate.date;
    document.getElementById('rate-editor-date').readOnly = true; // No se puede cambiar la fecha al editar
    document.getElementById('rate-editor-refRate').value = rate.refRate;
    document.getElementById('rate-editor-varRate').value = rate.varRate;
    document.getElementById('rate-editor-bcvRate').value = rate.bcvRateUsed;

    const submitBtn = document.querySelector('#rate-editor-form button[type="submit"]');
    submitBtn.textContent = 'Actualizar';
    submitBtn.className = 'btn btn-primary';
    document.getElementById('rate-editor-cancel').style.display = 'inline-block';
  }

  /**
   * Resetea el formulario de edición al modo "Añadir Nueva Tasa".
   */
  function resetRateEditor() {
    document.getElementById('rate-editor-form').reset();
    document.getElementById('rate-editor-title').textContent = 'Añadir Nueva Tasa';
    document.getElementById('rate-editor-id').value = '';
    document.getElementById('rate-editor-date').readOnly = false;
    document.getElementById('rate-editor-date').value = new Date().toISOString().split('T')[0];
    
    const submitBtn = document.querySelector('#rate-editor-form button[type="submit"]');
    submitBtn.textContent = 'Guardar';
    submitBtn.className = 'btn btn-success';
    document.getElementById('rate-editor-cancel').style.display = 'none';
  }

  /**
   * Maneja el envío del formulario de tasas (crear o actualizar).
   * @param {Event} e - El evento de submit.
   */
  function handleRateEditorSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('rate-editor-id').value;
    const rateData = {
      date: document.getElementById('rate-editor-date').value,
      refRate: parseFloat(document.getElementById('rate-editor-refRate').value),
      varRate: parseFloat(document.getElementById('rate-editor-varRate').value),
      bcvRateUsed: parseFloat(document.getElementById('rate-editor-bcvRate').value)
    };

    const history = ratesConfig.operationalRates.GEMS_STORE_V1.history;

    if (id) { // Actualizando
      const index = history.findIndex(r => r.date === id);
      if (index !== -1) history[index] = rateData;
    } else { // Creando
      if (history.some(r => r.date === rateData.date)) {
        alert('Ya existe una tasa para esta fecha. Por favor, edítala desde la lista.');
        return;
      }
      history.push(rateData);
    }

    renderRatesManager(); // Re-renderiza toda la interfaz para mostrar los cambios
    populateLatestRates();
  }

  /**
   * Maneja los clics en la lista de tasas (editar o eliminar).
   * @param {Event} e - El evento de clic.
   */
  function handleRatesListClick(e) {
    const target = e.target.closest('button[data-action]');
    if (!target) { // Si el clic es en la fila para seleccionar
      const row = e.target.closest('tr[data-date]');
      if (row) loadRateInEditor(row.dataset.date);
      return;
    }

    const action = target.dataset.action;
    const date = target.closest('tr[data-date]').dataset.date;

    if (action === 'edit-rate') {
      loadRateInEditor(date);
    } else if (action === 'delete-rate') {
      if (confirm(`¿Estás seguro de que quieres eliminar el registro de tasa para la fecha ${date}?`)) {
        const index = ratesConfig.operationalRates.GEMS_STORE_V1.history.findIndex(r => r.date === date);
        if (index !== -1) {
          ratesConfig.operationalRates.GEMS_STORE_V1.history.splice(index, 1);
          renderRatesManager();
          populateLatestRates();
        }
      }
    }
  }

  /**
   * ¡NUEVO! Maneja el clic en los lanzadores del Dashboard de Comandos.
   * @param {Event} e - El evento de clic.
   */
  function handleLauncherClick(e) {
    const launcher = e.target.closest('.launcher-card');
    if (!launcher) return;

    // Quitar la clase activa de todos los lanzadores
    document.querySelectorAll('.launcher-card').forEach(card => card.classList.remove('active'));
    // Añadir la clase activa al que se hizo clic
    launcher.classList.add('active');

    const tool = launcher.dataset.tool;

    // Cargar la funcionalidad correspondiente en el "Pizarrón"
    if (tool === 'operational-rates') {
      renderRatesManager();
    } else if (tool === 'international-rates') {
      exchangeBoard.innerHTML = `<h2>Cargando Gestor de Tasas Internacionales... (Próximamente)</h2>`;
    }
  }

  /**
   * Añade una nueva URL de imagen a la lista temporal al presionar Enter.


  /**
   * Añade una nueva URL de imagen a la lista temporal al presionar Enter.
   * @param {Event} e - El evento de teclado.
   * @param {string} type - 'images' o 'colors'.
   */
  function handleAddImageOnEnter(e, type) {
    if (e.key === 'Enter') {
      e.preventDefault(); // Evita que el formulario se envíe
      const input = e.target;
      const url = input.value.trim();
      if (url) {
        if (type === 'images') {
          tempImages.push(url);
          renderImagePreviews(tempImages, imagesPreviewContainer, 'images');
        } else if (type === 'colors') {
          tempColors.push(url);
          renderImagePreviews(tempColors, colorsPreviewContainer, 'colors');
        }
        input.value = ''; // Limpiar el input
      }
    }
  }
  /**
   * Maneja la selección de archivos locales para las imágenes.
   * @param {Event} e - El evento de cambio del input file.
   * @param {string} type - 'images' o 'colors'.
   */
  function handleFileUpload(e, type) {
    const files = e.target.files;
    if (!files) return;

    for (const file of files) {
      // Para el dashboard, solo necesitamos el nombre del archivo para construir la ruta.
      const filePath = `../images/${file.name}`;
      if (type === 'images') {
        tempImages.push(filePath);
        renderImagePreviews(tempImages, imagesPreviewContainer, 'images');
      } else if (type === 'colors') {
        tempColors.push(filePath);
        renderImagePreviews(tempColors, colorsPreviewContainer, 'colors');
      }
    }
    // Limpiar el valor del input para permitir seleccionar el mismo archivo de nuevo
    e.target.value = '';
  }

  /**
   * Puebla los campos de tasas en el dashboard con los valores más recientes.
   */
  function populateLatestRates() {
    // Poblar tasas del ajustador masivo
    const latestGemsRates = ratesConfig.operationalRates.GEMS_STORE_V1?.history[0];
    if (latestGemsRates) {
      refRateInput.value = latestGemsRates.refRate;
      varRateInput.value = latestGemsRates.varRate;
      bcvRateInput.value = latestGemsRates.bcvRateUsed;
    }

    // Poblar tasas del ajustador individual (los mismos valores)
    if (latestGemsRates) {
      individualRefRateInput.value = latestGemsRates.refRate;
      individualVarRateInput.value = latestGemsRates.varRate;
      individualBcvRateInput.value = latestGemsRates.bcvRateUsed;
    }
  }

  // --- INICIO: REESTRUCTURACIÓN DEL AJUSTADOR FINO DE MONTO BASE ---

  /**
   * Función principal que inicializa toda la funcionalidad del ajustador como un "componente" independiente.
   */
  function initializeBaseAmountAdjuster() {
    const toolsWrapper = toolsPanel.querySelector('.dashboard-tools-wrapper');
    if (!toolsWrapper) return;

    // 1. ESTADO INTERNO DEL COMPONENTE
    const state = {
      sortedProducts: [...products].sort((a, b) => a.id - b.id),
      currentIndex: 0,
    };

    // 2. CREACIÓN DEL HTML (LA "VISTA")
    const adjusterPanel = document.createElement('div');
    adjusterPanel.id = 'base-amount-adjuster-panel';
    adjusterPanel.className = 'base-amount-adjuster-panel';
    adjusterPanel.innerHTML = `
      <h4><span class="recalculator-icon">💰</span>Ajustador Fino de Monto Base</h4>
      <div class="actions-bar" style="margin-bottom: 0.5rem; position: relative;">
        <input type="text" id="base-amount-search-input" class="search-input with-icon" placeholder="Buscar por ID, nombre o código...">
        <div id="base-amount-search-results-container" class="search-results-dropdown" style="display: none;"></div>
      </div>
      <div id="base-amount-editor-content">
        <!-- El contenido se renderizará aquí -->
      </div>
    `;
    toolsWrapper.appendChild(adjusterPanel);

    // 3. FUNCIONES INTERNAS (LA "LÓGICA")
    
    function renderEditor(index) {
      const editorContent = adjusterPanel.querySelector('#base-amount-editor-content');
      if (index < 0 || index >= state.sortedProducts.length) {
        editorContent.innerHTML = `<div class="editor-placeholder" style="min-height: 250px;"><p>No hay productos.</p></div>`;
        return;
      }
      state.currentIndex = index;
      const product = state.sortedProducts[index];
      editorContent.innerHTML = `
        <div class="base-amount-editor-grid">
          <div class="editor-product-info">
            <img src="${product.images[0] ? `../${product.images[0].replace('./', '')}` : '../images/placeholder.png'}" alt="${product.name}" class="editor-product-thumb">
            <div class="editor-product-details">
              <span>ID: ${product.id}</span>
              <span>Código: ${product.code || 'N/A'}</span>
              <p>${product.name}</p>
              <strong>Precio Actual: $${product.price.toFixed(2)}</strong>
            </div>
          </div>
          <div class="editor-form-group">
            <label for="base-amount-input">Monto Base (Editable)</label>
            <input type="number" id="base-amount-input" class="form-control" value="${product.monto_base}" step="any">
            <button id="save-base-amount-btn" class="btn btn-success" style="margin-top: 0.5rem;">Guardar Monto</button>
          </div>
        </div>
        <div class="editor-navigation">
        <button class="btn-icon nav-icon" id="first-product-btn" title="Ir al primero" ${index === 0 ? 'disabled' : ''}>⏮️</button>
        <button class="btn-icon nav-icon" id="prev-product-btn" title="Anterior" ${index === 0 ? 'disabled' : ''}>⏪</button>
          <span>Producto ${index + 1} de ${state.sortedProducts.length}</span>
        <button class="btn-icon nav-icon" id="next-product-btn" title="Siguiente" ${index === state.sortedProducts.length - 1 ? 'disabled' : ''}>⏩</button>
        <button class="btn-icon nav-icon" id="last-product-btn" title="Ir al último" ${index === state.sortedProducts.length - 1 ? 'disabled' : ''}>⏭️</button>
        </div>
      `;
    }

    function handleSearch(e) {
      const searchTerm = e.target.value.toLowerCase().trim();
      const resultsContainer = adjusterPanel.querySelector('#base-amount-search-results-container');
      if (searchTerm.length < 1) {
        resultsContainer.style.display = 'none';
        return;
      }
      const filtered = state.sortedProducts.filter(p =>
        String(p.id).includes(searchTerm) || p.name.toLowerCase().includes(searchTerm) || (p.code && p.code.toLowerCase().includes(searchTerm))
      );
      resultsContainer.innerHTML = filtered.length > 0
        ? `<table class="product-table"><tbody>${filtered.map(p => `
            <tr data-id="${p.id}" class="selectable-row">
              <td><img src="${p.images[0] ? `../${p.images[0].replace('./', '')}` : '../images/placeholder.png'}" class="search-result-img"></td>
              <td>${p.name}</td>
              <td>$${p.price.toFixed(2)}</td>
            </tr>`).join('')}</tbody></table>`
        : '<p style="text-align:center; padding: 1rem;">No se encontraron productos.</p>';
      resultsContainer.style.display = 'block';
    }

    function handleActions(e) {
      const target = e.target;
      const { currentIndex, sortedProducts } = state;

      if (target.id === 'next-product-btn' && currentIndex + 1 < sortedProducts.length) {
        renderEditor(currentIndex + 1);
      } else if (target.id === 'prev-product-btn' && currentIndex - 1 >= 0) {
        renderEditor(currentIndex - 1);
      } else if (target.id === 'first-product-btn') {
        // ¡CONEXIÓN! Ir al primer producto.
        renderEditor(0);
      } else if (target.id === 'last-product-btn') {
        // ¡CONEXIÓN! Ir al último producto.
        renderEditor(sortedProducts.length - 1);
      } else if (target.id === 'save-base-amount-btn') {
        const productToUpdate = sortedProducts[currentIndex];
        const input = adjusterPanel.querySelector('#base-amount-input');
        const newBaseAmount = parseFloat(input.value);

        if (isNaN(newBaseAmount)) {
          alert('Por favor, introduce un valor numérico válido.');
          return;
        }

        const productInMainArray = products.find(p => p.id === productToUpdate.id);
        if (productInMainArray) {
          productInMainArray.monto_base = newBaseAmount;
          productToUpdate.monto_base = newBaseAmount;

          target.textContent = '¡Guardado!';
          target.classList.replace('btn-success', 'btn-primary');
          setTimeout(() => {
            target.textContent = 'Guardar Monto';
            target.classList.replace('btn-primary', 'btn-success');
          }, 1500);
        }
      }
    }

    // 4. CONEXIÓN DE EVENTOS (LOS "CABLES")
    const searchInput = adjusterPanel.querySelector('#base-amount-search-input');
    const searchResultsContainer = adjusterPanel.querySelector('#base-amount-search-results-container');

    searchInput.addEventListener('input', handleSearch);
    searchInput.addEventListener('blur', () => setTimeout(() => { searchResultsContainer.style.display = 'none'; }, 200));

    searchResultsContainer.addEventListener('click', (e) => {
      const row = e.target.closest('tr[data-id]');
      if (row) {
        const productId = Number(row.dataset.id);
        const productIndex = state.sortedProducts.findIndex(p => p.id === productId);
        if (productIndex !== -1) {
          renderEditor(productIndex);
          searchInput.value = '';
          searchResultsContainer.style.display = 'none';
        }
      }
    });

    adjusterPanel.addEventListener('click', handleActions);

    // 5. RENDERIZADO INICIAL
    renderEditor(0);
  }

  function initializeApp() {
    // Renderizar la tabla inicial
    renderTasks();
    populateTemplateSelector(); // Llenar el selector de plantillas por primera vez
    populateLatestRates(); // Llenar las tasas al iniciar.
    initializeBaseAmountAdjuster(); // ¡AQUÍ! Inicializamos el nuevo "componente".
  }

  // --- INICIALIZACIÓN Y EVENT LISTENERS ---
  // Navegación por pestañas
  tabMainAdminBtn.addEventListener('click', () => switchView('main'));
  tabSetupBtn.addEventListener('click', () => switchView('setup'));
  tabBlogBtn.addEventListener('click', () => switchView('blog'));
  tabMarketingBtn.addEventListener('click', () => switchView('marketing'));
  tabTasksBtn.addEventListener('click', () => switchView('tasks'));
  tabToolsBtn.addEventListener('click', () => switchView('tools'));
  tabRatesBtn.addEventListener('click', () => switchView('rates'));

  // ¡LA CORRECCIÓN! Conectamos el panel de lanzadores a su manejador de eventos.
  if (launcherPanel) {
    launcherPanel.addEventListener('click', handleLauncherClick);
  }

  // Casa de Cambio (Nuevo CRUD)
  if (exchangeBoard) {
    exchangeBoard.addEventListener('click', handleRatesListClick);
    exchangeBoard.addEventListener('submit', (e) => { if (e.target.id === 'rate-editor-form') handleRateEditorSubmit(e); });
    exchangeBoard.addEventListener('click', (e) => { if (e.target.id === 'rate-editor-cancel') resetRateEditor(); });
  }

  // Sub-navegación del Catálogo
  catalogTabProductsBtn.addEventListener('click', () => switchCatalogView('products'));
  catalogTabCategoriesBtn.addEventListener('click', () => switchCatalogView('categories'));

  // Productos
  addProductBtn.addEventListener('click', () => openProductModal(null));
  searchInput.addEventListener('input', handleProductSearch);
  searchInput.addEventListener('focus', handleProductSearch);
  searchInput.addEventListener('blur', () => {
    // Usamos un pequeño delay para permitir que el clic en un resultado se procese antes de ocultar
    setTimeout(() => hideProductSearchResults(), 200);
  });

  productSearchResultsContainer.addEventListener('click', (e) => {
    const row = e.target.closest('tr[data-id]');
    if (row) {
      selectProductFromSearch(row.dataset.id);
    }
  });
  generateFileBtn.addEventListener('click', generateAndDownloadFile);

  // Modal de Producto
  closeProductModalBtn.addEventListener('click', closeProductModal);
  productForm.addEventListener('submit', handleFormSubmit);
  imagesPreviewContainer.addEventListener('click', handleRemoveImage);
  colorsPreviewContainer.addEventListener('click', handleRemoveImage);
  document.getElementById('product-image-upload').addEventListener('change', (e) => handleFileUpload(e, 'images'));
  document.getElementById('product-color-upload').addEventListener('change', (e) => handleFileUpload(e, 'colors'));
  document.getElementById('product-image-url').addEventListener('keydown', (e) => handleAddImageOnEnter(e, 'images'));
  document.getElementById('product-color-url').addEventListener('keydown', (e) => handleAddImageOnEnter(e, 'colors'));
  // Categorías
  addCategoryBtn.addEventListener('click', () => openCategoryModal());
  closeCategoryModalBtn.addEventListener('click', closeCategoryModal);
  categoryForm.addEventListener('submit', handleCategoryFormSubmit);
  categorySearchInput.addEventListener('input', handleCategorySearch);
  document.getElementById('category-image-upload').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      // Asumimos que los iconos de categorías se guardan en una subcarpeta para mantener el orden
      const imagePath = `./images/categorias_iconos/${file.name}`;
      document.getElementById('category-image').value = imagePath;
    }
    e.target.value = ''; // Limpiar para poder seleccionar el mismo archivo de nuevo
  });
  categorySearchInput.addEventListener('focus', handleCategorySearch);
  categorySearchInput.addEventListener('blur', () => {
    setTimeout(() => hideCategorySearchResults(), 200);
  });
  document.getElementById('category-search-results-container').addEventListener('click', (e) => {
    const row = e.target.closest('tr[data-id]');
    if (row) {
      selectCategoryFromSearch(row.dataset.id);
    }
  });

  // Blog
  addPostBtn.addEventListener('click', () => openBlogPostModal());
  closeBlogModalBtn.addEventListener('click', closeBlogPostModal);
  blogPostForm.addEventListener('submit', handleBlogPostFormSubmit);
  blogSearchInput.addEventListener('input', handleBlogSearch);
  blogSearchInput.addEventListener('focus', handleBlogSearch);
  blogSearchInput.addEventListener('blur', () => {
    setTimeout(() => hideBlogSearchResults(), 200);
  });
  blogSearchResultsContainer.addEventListener('click', (e) => {
    const row = e.target.closest('tr[data-id]');
    if (row) { selectBlogPostFromSearch(row.dataset.id); }
  });
  generateBlogFileBtn.addEventListener('click', generateBlogFile);
  document.getElementById('generate-rates-file-btn').addEventListener('click', generateRatesFile);

  // Tareas
  addTaskBtn.addEventListener('click', () => openTaskModal());
  closeTaskModalBtn.addEventListener('click', closeTaskModal);
  taskForm.addEventListener('submit', handleTaskFormSubmit);
  taskSearchInput.addEventListener('input', handleTaskSearch);
  document.getElementById('generate-tasks-file-btn').addEventListener('click', generateTasksFile);
  // Recalculadora
  recalculatePricesBtn.addEventListener('click', handlePriceRecalculation);

  // Importación CSV
  importCsvBtn.addEventListener('click', handleImportCsv);

  // Generador de Plantilla CSV
  generateTemplateBtn.addEventListener('click', generateCsvTemplate);

  // Conversor de Moneda
  usdInput.addEventListener('input', () => handleCurrencyConversion('usd'));
  vesInput.addEventListener('input', () => handleCurrencyConversion('ves'));
  // También actualiza la conversión si cambia la tasa de cambio del conversor
  converterExchangeRateInput.addEventListener('input', () => handleCurrencyConversion('usd'));

  // Calculadora Comercial
  calculatorKeys.addEventListener('click', handleCalculatorClick);

  // Ajustador de Precios por Inflación
  adjustPricesInflationBtn.addEventListener('click', handleBulkInflationPriceAdjustment);
  cancelIndividualAdjustmentBtn.addEventListener('click', resetIndividualInflationAdjuster); // ¡CONEXIÓN!
  inflationProductSearchInput.addEventListener('input', handleInflationProductSearch);
  inflationProductSearchInput.addEventListener('blur', () => setTimeout(() => hideInflationSearchResults(), 200));
  inflationSearchResultsContainer.addEventListener('click', (e) => {
    const row = e.target.closest('tr[data-id]');
    if (row) {
      selectProductForInflationAdjustment(row.dataset.id);
    }
  });
  applyIndividualAdjustmentBtn.addEventListener('click', applyIndividualInflationAdjustment);
  // Recalcular el precio individual si se cambia alguna tasa
  [individualRefRateInput, individualVarRateInput, individualBcvRateInput, individualInflationRoundingOption].forEach(input => input.addEventListener('input', calculateIndividualInflationPrice));
  document.querySelectorAll('input[name="individual-inflation-rate-type"]').forEach(radio => radio.addEventListener('change', calculateIndividualInflationPrice));


  // --- Lógica de la Calculadora (Reescrita) ---

  function handleCalculatorClick(e) {
    const { target } = e;
    const { action } = target.dataset;

    if (!target.matches('button')) return;

    if (action === 'calculate') {
      if (calculatorState.operator && !calculatorState.waitingForSecondOperand) {
        const result = calculate(calculatorState.firstOperand, parseFloat(calculatorState.displayValue), calculatorState.operator);
        const operatorSymbol = { add: '+', subtract: '-', multiply: '×', divide: '÷' }[calculatorState.operator];
        calculatorState.historyValue = `${calculatorState.firstOperand} ${operatorSymbol} ${calculatorState.displayValue} =`;
        calculatorState.displayValue = `${parseFloat(result.toFixed(7))}`;
        calculatorState.firstOperand = result; // Guardar para encadenar
        calculatorState.operator = null;
      }
    } else if (['add', 'subtract', 'multiply', 'divide'].includes(action)) {
      handleOperator(action);
    } else if (action === 'decimal') {
      inputDecimal();
    } else if (action === 'clear') {
      resetCalculator();
    } else if (action === 'sign') {
      calculatorState.displayValue = `${parseFloat(calculatorState.displayValue) * -1}`;
    } else if (action === 'percent') {
      calculatorState.displayValue = `${parseFloat(calculatorState.displayValue) / 100}`;
    } else { // Es un número
      // Si se presiona un número después de '=', se reinicia.
      if (calculatorState.operator === null && calculatorState.firstOperand !== null) {
        resetCalculator();
      }
      inputDigit(target.textContent);
    }

    updateCalculatorDisplay();
  }



  // --- Marketing: Búsqueda dinámica ---
  marketingProductSearchInput.addEventListener('input', handleMarketingSearchInput);
  // Ocultar resultados si el input pierde el foco
  marketingProductSearchInput.addEventListener('blur', () => {
    // Usamos un pequeño delay para permitir que el clic en un resultado se procese antes de ocultar
    setTimeout(() => hideMarketingResults(), 200);
  });
  marketingCopyUrlBtn.addEventListener('click', copyMarketingUrl);
  if (marketingCancelBtn) {
    marketingCancelBtn.addEventListener('click', resetMarketingTool);
  }
  marketingSearchResultsContainer.addEventListener('click', (e) => {
    const row = e.target.closest('tr[data-action="select-marketing-product"]');
    if (row) {
      const productId = Number(row.dataset.id);
      selectProductForMarketing(productId);
    }
  });
  // Evento para el nuevo botón de abrir el editor social
  if (openSocialEditorBtn) {
    openSocialEditorBtn.addEventListener('click', openSocialPostModal);
  }
  socialPlatformSelect.addEventListener('change', () => {
    populateTemplateSelector(); // Primero actualiza las plantillas disponibles
    generateSocialPost(); // Luego genera la imagen con la primera plantilla de la nueva lista
  });
  socialTemplateSelect.addEventListener('change', generateSocialPost); // Regenera la imagen al cambiar de plantilla
  socialBgColorInput.addEventListener('input', generateSocialPost); // Regenera al cambiar el color de fondo
  socialTextColorInput.addEventListener('input', generateSocialPost); // Regenera al cambiar el color del texto
  socialPriceColorInput.addEventListener('input', generateSocialPost); // Regenera al cambiar el color del precio
  socialPriceBgColorInput.addEventListener('input', generateSocialPost); // Regenera al cambiar el fondo del precio
  socialUrlColorInput.addEventListener('input', generateSocialPost); // Regenera al cambiar el color de la URL
  socialDownloadImageBtn.addEventListener('click', downloadSocialImage);
  socialCopyTextBtn.addEventListener('click', () => {
    copySocialText();
  });
  socialPostModalCloseBtn.addEventListener('click', closeSocialPostModal);
  socialPostEditorModal.addEventListener('click', (e) => {
    if (e.target === socialPostEditorModal) {
      closeSocialPostModal();
    }
  });

  // Verificamos que todos los datos necesarios estén cargados antes de iniciar la app
  handleAuthentication();

  // El resto de la inicialización solo se ejecuta si la autenticación es exitosa
  if (window.dataProducts && window.dataCategories && window.blogPosts && window.socialTemplates && window.DASHBOARD_CONFIG && window.CLIENT_CONFIG && window.dataTasks && window.RATES_CONFIG) {
    initializeApp();
  } else {
    // Si algo falla, mostramos un error claro.
    document.body.innerHTML = `<div style="padding: 2rem; text-align: center; font-family: sans-serif;"><h1>Error de Carga</h1><p>No se pudieron cargar los archivos de datos o configuración. Por favor, revisa la consola del navegador (F12) y asegúrate de que los archivos <code>data.js</code>, <code>data-blog.js</code>, <code>data-templates.js</code> y <code>dashboard/data/config.js</code> existen y son accesibles.</p></div>`;
    console.error("Faltan uno o más archivos de datos/configuración. El dashboard no puede iniciarse.");
  }
});