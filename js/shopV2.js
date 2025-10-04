document.addEventListener('DOMContentLoaded', function() {
  // --- SELECTORES Y ESTADO ---
  const categoriesContainer = document.getElementById('shopV2_categories');
  const productsContainer = document.getElementById('shopV2_products');
  const detailsContainer = document.getElementById('shopV2_productDetails');
  // Filtramos los productos para mostrar solo los activos. ¡Esta es la magia!
  const availableProducts = window.dataProducts.filter(p => p.isActive);
  let activeCategory = (window.dataCategories && window.dataCategories.length > 0) ? window.dataCategories[0] : null;
  let sliderInstance = null;
  let selectedProduct = null;
  let categoriesDropdown = null;
  let productModalInstance = null;

  // Selectores para el nuevo modal de notificación
  const notificationModal = document.getElementById('notification-modal');
  const notificationModalTitle = document.getElementById('notification-modal-title');
  const notificationModalText = document.getElementById('notification-modal-text');
  const notificationModalCloseBtn = document.getElementById('notification-modal-close-btn');
  /**
   * Función central para actualizar el producto seleccionado y la URL.
   * Esta es la única función que debe llamarse para cambiar de producto.
   * @param {object} newProduct - El nuevo producto a seleccionar.
   */
  function updateSelectedProduct(newProduct) {
    if (!newProduct || (selectedProduct && newProduct.id === selectedProduct.id)) {
      return; // No hacer nada si es el mismo producto o no hay producto
    }
    selectedProduct = newProduct;
    // ¡AQUÍ LA MAGIA CENTRALIZADA! Actualizamos la URL sin recargar la página.
    history.pushState(null, '', `#product/${selectedProduct.id}`);
    // Re-renderizamos todos los componentes para que reflejen el cambio.
    rerenderAll();
  }

  /**
   * Crea y renderiza el componente que muestra la categoría activa.
   * Utiliza manipulación del DOM en lugar de innerHTML para mejor rendimiento y seguridad.
   */
  function renderActiveCategory() {
    if (!activeCategory) {
      categoriesContainer.innerHTML = '<div class="shopV2-active-category">No hay categorías</div>';
      return;
    }
    // Limpiar el contenedor antes de renderizar
    while (categoriesContainer.firstChild) categoriesContainer.firstChild.remove();
    // Crear el contenedor principal
    const activeCategoryElement = document.createElement('div');
    activeCategoryElement.className = 'shopV2-active-category';
    activeCategoryElement.id = 'shopV2ActiveCategory';
    activeCategoryElement.tabIndex = 0;

    // Crear y añadir la imagen
    const img = document.createElement('img');
    img.src = activeCategory.image;
    img.alt = activeCategory.name;
    img.className = 'shopV2-active-category-icon';
    activeCategoryElement.appendChild(img);

    // Crear y añadir el nombre de la categoría
    const nameSpan = document.createElement('span');
    nameSpan.className = 'shopV2-active-category-name';
    nameSpan.textContent = activeCategory.description;
    activeCategoryElement.appendChild(nameSpan);

    // Crear y añadir la flecha
    // Reutilizamos el mismo SVG que el otro desplegable para consistencia visual
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '18');
    svg.setAttribute('height', '18');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.innerHTML = '<path fill="#888" d="M7 10l5 5 5-5z"/>';
    activeCategoryElement.appendChild(svg);

    // Evento para mostrar/ocultar el modal de categorías
    activeCategoryElement.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleCategoriesModal();
    });
    // Añadir el elemento completo al contenedor en el DOM
    categoriesContainer.appendChild(activeCategoryElement);
  }
  function renderProductsByCategory() {
    if (!activeCategory) {
      productsContainer.innerHTML = '';
      return;
    }
    const filteredProducts = availableProducts.filter(prod => prod.category === activeCategory.name);
    // Seleccionar automáticamente el primer producto si no hay uno seleccionado
    if (!selectedProduct && filteredProducts.length > 0) {
      selectedProduct = filteredProducts[0];
    }
    productsContainer.innerHTML = '<div id="shopV2SliderMount"></div>';
    const sliderMount = document.getElementById('shopV2SliderMount');
    sliderInstance = window.renderProductSlider(sliderMount, filteredProducts, {
      visible: 5,
      selectedProduct: selectedProduct,
      onProductSelect: updateSelectedProduct // Usamos la nueva función central
    });
  }

  function renderProductDetails() {
    window.renderProductDetails(detailsContainer, selectedProduct);
  }

  /**
   * Crea el modal de categorías una sola vez y lo añade al body.
   */
  function createCategoriesModal() {
    if (document.getElementById('shopV2CategoriesDropdown')) return; // Evita duplicados

    categoriesDropdown = document.createElement('div');
    categoriesDropdown.className = 'shopV2-categories-dropdown';
    categoriesDropdown.id = 'shopV2CategoriesDropdown';
    categoriesDropdown.style.display = 'none'; // Oculto por defecto

    // 1. CREAR LA CABECERA (para que sea igual al otro modal)
    const header = document.createElement('div');
    header.className = 'shopV2-categories-modal-header'; // Clase específica para evitar conflictos

    // Añadimos la barra de búsqueda, reutilizando la clase del otro modal
    const searchInput = document.createElement('input');
    searchInput.className = 'shopV2-products-search';
    searchInput.placeholder = 'Buscar categoría...';

    const closeBtn = document.createElement('button');
    closeBtn.className = 'shopV2-categories-modal-close';
    closeBtn.innerHTML = `&times;`;
    closeBtn.setAttribute('aria-label', 'Cerrar selector de categorías');
    header.append(searchInput, closeBtn); // La estructura es correcta, el problema estaba en el CSS.

    const itemsContainer = document.createElement('div');
    itemsContainer.className = 'shopV2-categories-modal-items';
    window.dataCategories.forEach(cat => {
      const item = createCategoryItem(cat);
      itemsContainer.appendChild(item);
    });

    const modalContent = document.createElement('div');
    modalContent.className = 'shopV2-categories-modal-content';
    modalContent.append(header, itemsContainer);

    categoriesDropdown.appendChild(modalContent);
    document.body.appendChild(categoriesDropdown);

    // --- DELEGACIÓN DE EVENTOS ---
    // Un solo listener en el contenedor del modal para manejar todos los clics.
    categoriesDropdown.addEventListener('click', function(e) {
      // Si se hace clic fuera del contenido del modal, se cierra.
      if (e.target === categoriesDropdown) {
        toggleCategoriesModal(false);
        return;
      }

      // Si se hace clic en el botón de cerrar (o en su contenido)
      if (e.target.closest('.shopV2-categories-modal-close')) { // Usamos .closest para asegurar que funcione
        toggleCategoriesModal(false);
        return;
      }

      // Si se hace clic en un item de categoría
      // Si se hace clic en el botón de cerrar (o en su contenido)
      if (e.target.closest('.shopV2-categories-modal-close')) { // Usamos .closest para asegurar que funcione
        toggleCategoriesModal(false);
        return;
      }

      // Si se hace clic en un item de categoría
      const categoryItem = e.target.closest('.shopV2-category-item');
      if (categoryItem) {
        const catId = Number(categoryItem.dataset.id);
        handleCategorySelection(catId);
      }
    });

    // Evento para la búsqueda en tiempo real
    searchInput.addEventListener('input', () => {
      const searchTerm = searchInput.value.toLowerCase().trim();
      const allCategoryItems = itemsContainer.querySelectorAll('.shopV2-category-item');

      allCategoryItems.forEach(item => {
        const categoryName = item.querySelector('.shopV2-category-name').textContent.toLowerCase();
        // Si el nombre de la categoría incluye el término de búsqueda, lo muestra. Si no, lo oculta.
        const isVisible = categoryName.includes(searchTerm);
        item.style.display = isVisible ? 'flex' : 'none';
      });
    });
  }

  function toggleCategoriesModal(forceState) {
    if (!categoriesDropdown) return;
    const show = typeof forceState === 'boolean' ? forceState : categoriesDropdown.style.display !== 'flex';

    if (show) {
      // Antes de mostrar, actualizamos el estado de selección
      const items = categoriesDropdown.querySelectorAll('.shopV2-category-item');
      items.forEach(item => {
        if (activeCategory && Number(item.dataset.id) === activeCategory.id) {
          item.classList.add('shopV2-category-item--selected');
        } else {
          item.classList.remove('shopV2-category-item--selected');
        }
      });

      // Limpiar la barra de búsqueda y restaurar la lista completa
      const searchInput = categoriesDropdown.querySelector('.shopV2-products-search');
      if (searchInput) {
        searchInput.value = ''; // Limpia el texto
        // Vuelve a mostrar todos los items
        const allCategoryItems = categoriesDropdown.querySelectorAll('.shopV2-category-item');
        allCategoryItems.forEach(item => {
          item.style.display = 'flex';
        });
        searchInput.focus(); // Pone el foco en la barra de búsqueda
      }
    }

    // Bloquea o desbloquea el scroll del body
    if (show) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    categoriesDropdown.style.display = show ? 'flex' : 'none';
  }
  /**
   * Crea un elemento de item de categoría para el modal.
   * @param {object} cat - El objeto de la categoría.
   * @returns {HTMLElement} El elemento del item de categoría.
   */
  function createCategoryItem(cat) {
    const item = document.createElement('div');
    item.className = 'shopV2-category-item';
    item.dataset.id = cat.id;

    const img = document.createElement('img');
    img.src = cat.image;
    img.alt = cat.name;
    img.className = 'shopV2-category-icon';
    item.appendChild(img);

    const nameSpan = document.createElement('span');
    nameSpan.className = 'shopV2-category-name';
    nameSpan.textContent = cat.description;
    item.appendChild(nameSpan);

    return item;
  }

  /**
   * Maneja la lógica cuando se selecciona una nueva categoría.
   * @param {number} catId - El ID de la categoría seleccionada.
   */
  function handleCategorySelection(catId) {
    activeCategory = window.dataCategories.find(c => c.id === catId);
    toggleCategoriesModal(false); // Oculta el modal de categorías inmediatamente

    const filteredProducts = availableProducts.filter(prod => prod.category === activeCategory.name);

    if (filteredProducts.length > 0) {
      // --- Flujo Normal: La categoría tiene productos ---
      selectedProduct = filteredProducts[0];
      rerenderAll();
      // Añadimos el centrado automático de la vista
      const detailsElement = document.getElementById('shopV2_productDetails');
      if (detailsElement) detailsElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      // --- Flujo Alternativo: Categoría Vacía ---
      showNotificationModal(
        'Categoría Vacía',
        `Actualmente no tenemos productos disponibles en la categoría "${activeCategory.description}".`,
        () => {
          // Acción al cerrar: resetear al estado inicial
          activeCategory = window.dataCategories[0];
          const productsInCategory = availableProducts.filter(p => p.category === activeCategory.name);
          selectedProduct = productsInCategory.length > 0 ? productsInCategory[0] : null;
          rerenderAll();
        }
      );
    }
  }

  /**
   * Muestra el modal de notificación con un mensaje y una acción al cerrar.
   * @param {string} title - Título del modal.
   * @param {string} text - Mensaje del modal.
   * @param {function} onCloseAction - Función a ejecutar al cerrar el modal.
   */
  function showNotificationModal(title, text, onCloseAction) {
    if (!notificationModal) return;
    notificationModalTitle.textContent = title;
    notificationModalText.textContent = text;
    notificationModal.style.display = 'flex';
    notificationModalCloseBtn.onclick = () => {
      notificationModal.style.display = 'none';
      if (onCloseAction) onCloseAction();
    };
  }

  function rerenderAll() {
    renderActiveCategory();
    renderProductsByCategory();
    renderProductDetails();
    if (productModalInstance) {
      productModalInstance.update();
    }
  }

  function initialize() {
    // --- LÓGICA DE ENRUTAMIENTO INICIAL ---
    // Verificamos si la URL tiene un hash de producto al cargar
    const currentHash = window.location.hash;
    if (currentHash.startsWith('#product/')) {
      const productId = parseInt(currentHash.split('/')[1]);
      const productFromUrl = availableProducts.find(p => p.id === productId);

      if (productFromUrl) {
        // Si encontramos el producto en la URL, lo establecemos como activo
        selectedProduct = productFromUrl;
        activeCategory = window.dataCategories.find(c => c.name === productFromUrl.category);
        
        // Retrasamos el scroll para dar tiempo a que todo se renderice
        setTimeout(() => {
          const shopSection = document.getElementById('shopV2');
          if (shopSection) {
            shopSection.scrollIntoView({ behavior: 'smooth' });
          }
        }, 500);
      }
    }

    // Si después de revisar la URL no hay ningún producto seleccionado,
    // entonces seleccionamos el primero de la categoría activa por defecto.
    if (!selectedProduct) {
      const productsInCategory = availableProducts.filter(p => p.category === activeCategory.name);
      if (productsInCategory.length > 0) {
        selectedProduct = productsInCategory[0];
      }
    }

    // Crear el modal de categorías al inicio, pero mantenerlo oculto.
    createCategoriesModal();

    // Inicializar el modal de productos
    productModalInstance = window.createProductModal(
      'shopV2-products-modal-container',
      () => availableProducts.filter(p => p.category === activeCategory.name),
      () => selectedProduct,
      updateSelectedProduct // Usamos la nueva función central
    );
    rerenderAll();
  }
  initialize();

  // Evento global para cerrar el modal si se hace clic fuera de él.
  document.addEventListener('click', function(e) {
    if (categoriesDropdown && categoriesDropdown.style.display === 'flex' && !categoriesDropdown.contains(e.target) && !categoriesContainer.contains(e.target)) {
      toggleCategoriesModal(false);
    }
  });

  // --- LÓGICA PARA EL SCROLL SUAVE DESDE EL MENÚ MÓVIL ---
  const mobileProductsButton = document.querySelector('.bottom-nav__link[href="#shopV2"]');
  if (mobileProductsButton) {
    mobileProductsButton.addEventListener('click', function(e) {
      // Solo aplicamos este comportamiento en pantallas móviles
      if (window.innerWidth <= 768) {
        e.preventDefault(); // Prevenimos el salto brusco del ancla
        const productDetailsSection = document.getElementById('shopV2_productDetails');
        if (productDetailsSection) {
          productDetailsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  }

  // --- EXPOSICIÓN GLOBAL PARA COMUNICACIÓN ENTRE SCRIPTS ---
  // En lugar de una función global, escuchamos un evento personalizado. Es más robusto.
  document.addEventListener('productSelectedFromSearch', (event) => {
    if (event.detail && event.detail.product) {
      updateSelectedProduct(event.detail.product);

      // ¡LA SOLUCIÓN! Limpiamos el input de la búsqueda independiente.
      const searchInput = document.querySelector('.shopV2-search-input');
      if (searchInput) {
        searchInput.value = '';
        // Opcional: Forzar el cierre del panel de resultados si aún está visible
      }
    }
  });

});