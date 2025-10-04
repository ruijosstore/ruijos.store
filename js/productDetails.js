// Componente base para mostrar detalles de un producto
// Uso: renderProductDetails(container, product)

window.renderProductDetails = function(container, product) {
  if (!product) {
    container.innerHTML = '<div class="shopV2-details-empty">Selecciona un producto para ver los detalles.</div>';
    container.style.minHeight = '160px';
    return;
  }

  // Renderiza la estructura del componente una sola vez.
  const initialImage = product.images && product.images.length > 0 ? product.images[0] : '';
  container.innerHTML = `
    <div class="shopV2-details-main">
      <div class="shopV2-details-title-movil">
        <span class="shopV2-details-product-id">Cod.: ${String(product.id).padStart(3, '0')}</span>
        ${product.name}
      </div>
      <div class="shopV2-details-image-movil">
        <img src="${initialImage}" alt="${product.name}" loading="eager" />
      </div>
      <div class="shopV2-details-gallery-movil">
        ${(product.images || []).map(img => `
          <img src="${img}" class="shopV2-details-thumb-movil${img === initialImage ? ' active' : ''}" data-img="${img}" alt="${product.name}" loading="lazy" />
        `).join('')}
      </div>
      <div class="shopV2-details-bottom-bar">

        <button type="button" class="shopV2-details-btn-details">Ver detalles</button>
        <button type="button" class="shopV2-details-btn-share" data-product-id="${product.id}" title="Compartir Producto">🔗</button>


        <div class="shopV2-details-price-container">
          <span class="shopV2-details-price-label">Precio:</span>
          <span class="shopV2-details-price-value">$${product.price}</span>
        </div>
        
        <button type="button" class="shopV2-details-btn-add-cart" data-product-id="${product.id}" title="Añadir al Carrito">
          <img src="./images/shopIcon-agregar_alCarrito.png" alt="Añadir al carrito" style="width:28px; height:28px;" />
        </button>
      </div>
    </div>
    <div class="shopV2-details-modal" style="display:none;" role="dialog" aria-modal="true" aria-labelledby="modal-title-${product.id}" aria-hidden="true">
      <div class="shopV2-details-modal-content">
        <button class="shopV2-details-modal-close" aria-label="Cerrar detalles del producto">&times;</button>
        <div class="shopV2-modal-header">
          <h3 id="modal-title-${product.id}">${product.name}</h3>
          <span class="shopV2-modal-product-code">Cod.: ${String(product.id).padStart(3, '0')}</span>
        </div>
        <div class="shopV2-modal-body">
          <img class="shopV2-details-modal-image" src="${initialImage}" alt="${product.name}" loading="lazy" />
          <div class="shopV2-details-meta-modal">
            <div class="shopV2-details-price-modal">
              <span class="shopV2-details-price-label">Precio:</span>
              <span class="shopV2-details-price-value">$${product.price}</span>
            </div>
            <details class="shopV2-modal-description-details">
              <summary>Descripción</summary>
              <p>${product.description}</p>
            </details>
            <p><b>Categoría:</b> ${product.category}</p>
            <p><b>Colección:</b> ${product.collection}</p>
            <p><b>Materiales:</b> ${(product.materials || []).join(', ')}</p>
            <p><b>Colores:</b> ${(product.colors || []).map(c => `<img src='${c}' class='shopV2-modal-color-swatch' alt="Muestra de color" loading="lazy">`).join('')}</p>
            <p><b>Medidas:</b> ${(product.size || []).join(' x ')} cm</p>
          </div>
        </div>
        <div class="shopV2-modal-actions">
          <button type="button" class="shopV2-modal-btn-add-cart" data-product-id="${product.id}">Añadir al Carrito</button>
        </div>
      </div>
    </div>
  `;
  container.style.minHeight = '160px';

  // --- Vinculación de eventos (se hace una sola vez) ---

  // Referencias a elementos que cambian
  const mainImageElement = container.querySelector('.shopV2-details-image-movil img');
  const modalImageElement = container.querySelector('.shopV2-details-modal-image');
  const thumbnails = container.querySelectorAll('.shopV2-details-thumb-movil');

  // Galería de thumbnails
  thumbnails.forEach(thumb => {
    thumb.onclick = function() {
      const newImageSrc = this.getAttribute('data-img');
      // Actualiza solo las imágenes
      mainImageElement.src = newImageSrc;
      modalImageElement.src = newImageSrc;
      // Actualiza la clase 'active'
      thumbnails.forEach(t => t.classList.remove('active'));
      this.classList.add('active');
    };
  });

  // Botón "Añadir al Carrito"
  const btnAddToCart = container.querySelector('.shopV2-details-btn-add-cart');
  if (btnAddToCart) {
    btnAddToCart.onclick = function() {
      const productId = this.getAttribute('data-product-id');
      if (window.addToCart) window.addToCart(productId);
    };
  }

  //
      
 
  // --- FUNCIONALIDAD DE COMPARTIR (OCULTA TEMPORALMENTE) ---
  // const btnShare = container.querySelector('.shopV2-details-btn-share');
  // if (btnShare) {
  //   btnShare.onclick = async function() {
  //     const productId = this.getAttribute('data-product-id');
  //     // ¡CONEXIÓN FINAL! Usamos la URL de share.html para una vista previa perfecta en redes.
  //     const shareUrl = new URL(`share.html?product=${productId}`, window.location.href).href;
  //     const shareData = {
  //       title: product.name,
  //       text: `¡Mira este producto en ${window.CLIENT_CONFIG?.brandName || 'RUIJOS.Store'}!`,
  //       url: shareUrl,
  //     };
  //
  //     try {
  //       // Usamos la API nativa de compartir si está disponible (ideal para móviles)
  //       if (navigator.share) {
  //         await navigator.share(shareData);
  //       } else {
  //         // Fallback para navegadores de escritorio: copiar al portapapeles
  //         await navigator.clipboard.writeText(shareUrl);
  //         alert('¡Enlace del producto copiado al portapapeles!');
  //       }
  //     } catch (err) {
  //       console.error('Error al compartir:', err);
  //     }
  //   };
  // }
    
  //

  // Botón de detalles (modal)
  const btnModalAddToCart = container.querySelector('.shopV2-modal-btn-add-cart');
  if (btnModalAddToCart) {
    btnModalAddToCart.onclick = function() {
      const productId = this.getAttribute('data-product-id');
      if (window.addToCart) window.addToCart(productId);
      // Opcional: cerrar el modal después de añadir
      // modal.style.display = 'none';
    };
  }
  const btnDetails = container.querySelector('.shopV2-details-btn-details');
  const modal = container.querySelector('.shopV2-details-modal');
  const closeModalBtn = modal.querySelector('.shopV2-details-modal-close');

  if (btnDetails && modal && closeModalBtn) {
    let lastFocusedElement; // Para guardar el elemento que abrió el modal

    const openModal = () => {
      lastFocusedElement = document.activeElement; // Guarda el foco actual
      modal.style.display = 'flex';
      modal.setAttribute('aria-hidden', 'false');
      closeModalBtn.focus(); // Mueve el foco al botón de cerrar
    };

    const closeModal = () => {
      modal.style.display = 'none';
      modal.setAttribute('aria-hidden', 'true');
      if (lastFocusedElement) {
        lastFocusedElement.focus(); // Devuelve el foco a donde estaba
      }
    };

    btnDetails.onclick = openModal;
    closeModalBtn.onclick = closeModal;

    // Cerrar con la tecla Escape
    modal.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });

    // Cerrar al hacer clic fuera
    modal.onclick = function(e) {
      if (e.target === modal) closeModal();
    };
  }
}; 