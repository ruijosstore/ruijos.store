// Componente base de slider de productos
// Uso: renderProductSlider(container, products, options)

window.renderProductSlider = function(container, products, options = {}) {
  let sliderStartIndex = 0;
  function getVisibleCount() {
    return window.innerWidth <= 600 ? 3 : (options.visible || 5);
  }
  const onProductSelect = options.onProductSelect || function(){};
  let selectedProduct = options.selectedProduct || null;

  function render() {
    const SLIDER_VISIBLE = getVisibleCount();
    const total = products.length;
    const canScrollLeft = sliderStartIndex > 0;
    const canScrollRight = sliderStartIndex + SLIDER_VISIBLE < total;
    const visibleProducts = products.slice(sliderStartIndex, sliderStartIndex + SLIDER_VISIBLE);

    container.innerHTML = `
      <div class="shopV2-slider-container">
        <button class="shopV2-slider-arrow shopV2-slider-arrow--left" aria-label="Anterior" ${canScrollLeft ? '' : 'disabled'}>&#8592;</button>
        <div class="shopV2-slider-track">
          ${visibleProducts.map((prod, idx) => `
            <div class="shopV2-slider-item${selectedProduct && prod.id === selectedProduct.id ? ' shopV2-slider-item--selected' : ''}" data-index="${sliderStartIndex + idx}">
              <img src="${prod.images[0]}" alt="${prod.name}" class="galleryProductsByCategoryImageV2" />
            </div>
          `).join('')}
        </div>
        <button class="shopV2-slider-arrow shopV2-slider-arrow--right" aria-label="Siguiente" ${canScrollRight ? '' : 'disabled'}>&#8594;</button>
      </div>
    `;

    // Eventos de flechas
    const leftArrow = container.querySelector('.shopV2-slider-arrow--left');
    const rightArrow = container.querySelector('.shopV2-slider-arrow--right');
    if (leftArrow) {
      leftArrow.onclick = function() {
        if (sliderStartIndex > 0) {
          sliderStartIndex--;
          render();
        }
      };
    }
    if (rightArrow) {
      rightArrow.onclick = function() {
        if (sliderStartIndex + SLIDER_VISIBLE < total) {
          sliderStartIndex++;
          render();
        }
      };
    }
    // Evento de selección de producto
    container.querySelectorAll('.shopV2-slider-item').forEach(item => {
      item.onclick = function() {
        const idx = Number(item.getAttribute('data-index'));
        selectedProduct = products[idx];
        onProductSelect(products[idx]);
        render(); // Redibuja para resaltar el seleccionado
      };
    });

    // Swipe en móvil
    const track = container.querySelector('.shopV2-slider-track');
    let touchStartX = null;
    let touchEndX = null;
    if (track) {
      track.addEventListener('touchstart', function(e) {
        if (e.touches.length === 1) {
          touchStartX = e.touches[0].clientX;
        }
      }, { passive: true });
      track.addEventListener('touchmove', function(e) {
        if (e.touches.length === 1) {
          touchEndX = e.touches[0].clientX;
        }
      }, { passive: true });
      track.addEventListener('touchend', function(e) {
        if (touchStartX !== null && touchEndX !== null) {
          const dx = touchEndX - touchStartX;
          if (Math.abs(dx) > 40) { // Umbral mínimo para swipe
            if (dx < 0 && sliderStartIndex + SLIDER_VISIBLE < total) {
              // Swipe izquierda: siguiente
              sliderStartIndex++;
              render();
            } else if (dx > 0 && sliderStartIndex > 0) {
              // Swipe derecha: anterior
              sliderStartIndex--;
              render();
            }
          }
        }
        touchStartX = null;
        touchEndX = null;
      }, { passive: true });
    }
  }

  render();
  window.addEventListener('resize', render);
  return {
    reset: function() {
      sliderStartIndex = 0;
      render();
    },
    setSelectedProduct: function(product) {
      selectedProduct = product;
      render();
    }
  };
}; 