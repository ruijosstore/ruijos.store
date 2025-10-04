/**
 * @file Módulo para crear y gestionar el modal de selección de productos.
 * @author Gemini Code Assist
 */

/**
 * Inicializa y gestiona un modal de selección de productos.
 * @param {string} containerId - El ID del elemento HTML que contendrá el botón de activación del modal.
 * @param {function(): Array<object>} getProducts - Una función que devuelve la lista actual de productos a mostrar.
 * @param {function(): object} getSelectedProduct - Una función que devuelve el producto actualmente seleccionado.
 * @param {function(object): void} onProductSelect - Un callback que se ejecuta cuando un usuario selecciona un producto.
 * @returns {{update: function()}} - Un objeto con un método `update` para volver a renderizar el trigger del modal.
 */
window.createProductModal = function(containerId, getProducts, getSelectedProduct, onProductSelect) {
  const container = document.getElementById(containerId);
  if (!container) {
    console.error(`Product modal container with id "${containerId}" not found.`);
    return null;
  }

  // Elementos del DOM del modal, se crean una sola vez.
  let overlay = null;
  let itemsContainer = null;
  let searchInput = null;

  /** Crea un único item de producto para la lista del modal. */
  function createModalItem(product) {
    const selectedProduct = getSelectedProduct();
    const item = document.createElement('div');
    item.className = 'shopV2-products-modal-item';
    if (selectedProduct && product.id === selectedProduct.id) {
      item.classList.add('shopV2-products-modal-item--selected');
    }
    item.dataset.productId = product.id;

    const img = document.createElement('img');
    img.className = 'shopV2-products-modal-item-img';
    img.src = product.images[0];
    img.alt = product.name;

    const idSpan = document.createElement('span');
    idSpan.className = 'shopV2-products-modal-item-id';
    idSpan.textContent = product.id;

    const nameSpan = document.createElement('span');
    nameSpan.className = 'shopV2-products-modal-item-name';
    nameSpan.textContent = product.name;

    item.append(img, idSpan, nameSpan);

    item.onclick = (e) => {
      e.stopPropagation();
      onProductSelect(product); // Notifica al script principal
      if (overlay) overlay.style.display = 'none';
      // Añadimos el centrado automático de la vista
      const detailsContainer = document.getElementById('shopV2_productDetails');
      if (detailsContainer) {
        detailsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      document.body.style.overflow = '';
    };

    return item;
  }


  /** Actualiza la lista de productos en el modal, usado por el filtro de búsqueda. */
  function updateList(filterText = '') {
    if (!itemsContainer) return;
    itemsContainer.innerHTML = ''; // Limpiar la lista actual
    const lowerCaseFilter = filterText.toLowerCase();
    const products = getProducts();

    const filtered = products.filter(p =>
      (
        (p.name && p.name.toLowerCase().includes(lowerCaseFilter)) ||
        (p.code && p.code.toLowerCase().includes(lowerCaseFilter)) ||
        (p.description && p.description.toLowerCase().includes(lowerCaseFilter))
      )
    );

    filtered.forEach(prod => {
      const itemElement = createModalItem(prod);
      itemsContainer.appendChild(itemElement);
    });
  }

  /** Crea la estructura completa del modal (overlay, header, etc.) una sola vez. */
  function createModal() {
    overlay = document.createElement('div');
    overlay.className = 'shopV2-products-modal-overlay';
    overlay.style.display = 'none';

    const modal = document.createElement('div');
    modal.className = 'shopV2-products-modal';

    const header = document.createElement('div');
    header.className = 'shopV2-products-modal-header';

    searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.className = 'shopV2-products-search';
    searchInput.placeholder = 'Buscar por nombre, código o descripción...';
    searchInput.oninput = (e) => updateList(e.target.value);

    const closeBtn = document.createElement('button');
    closeBtn.className = 'shopV2-products-modal-close';
    closeBtn.innerHTML = '×';
    closeBtn.onclick = (e) => {
      e.stopPropagation();
      overlay.style.display = 'none';
      document.body.style.overflow = '';
    };

    itemsContainer = document.createElement('div');
    itemsContainer.className = 'shopV2-products-modal-items';

    header.append(searchInput, closeBtn);
    modal.append(header, itemsContainer);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    overlay.onclick = (e) => {
      if (e.target === overlay) {
        overlay.style.display = 'none';
        document.body.style.overflow = '';
      }
    };
  }

  /** Crea el botón que muestra el producto seleccionado y abre el modal. */
  function createTrigger() {
    const selectedProduct = getSelectedProduct();
    if (!selectedProduct) return document.createDocumentFragment();

    const trigger = document.createElement('div');
    trigger.className = 'shopV2-products-modal-trigger';

    const img = document.createElement('img');
    img.className = 'shopV2-products-modal-trigger-img';
    img.src = selectedProduct.images[0];
    img.alt = selectedProduct.name;

    const name = document.createElement('span');
    name.className = 'shopV2-products-modal-trigger-name';
    name.textContent = selectedProduct.name;

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '18');
    svg.setAttribute('height', '18');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.innerHTML = '<path fill="#888" d="M7 10l5 5 5-5z"/>';

    trigger.append(img, name, svg);

    trigger.onclick = () => {
      if (overlay) {
        overlay.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        if (searchInput) {
          searchInput.value = ''; // Limpiar el campo de búsqueda
          searchInput.focus();
        }
        updateList(); // Carga la lista inicial sin filtro
      }
    };

    return trigger;
  }

  // --- Inicialización ---
  createModal(); // Crear la estructura del modal en segundo plano

  // Función pública para actualizar el trigger
  function update() {
    container.innerHTML = '';
    const triggerElement = createTrigger();
    container.appendChild(triggerElement);
  }

  update(); // Renderizar el trigger inicial

  return {
    update
  };
};
