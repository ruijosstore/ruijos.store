// Funcionalidad de búsqueda independiente para shopV2
// Este archivo maneja únicamente la búsqueda de productos sin afectar otros componentes

document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.getElementById('shopV2-search-input');
  const searchBtn = document.getElementById('shopV2-search-btn');
  let searchResultsContainer = null;
  let searchTimeout = null;

  // Inicializar funcionalidad de búsqueda
  function initializeSearch() {
    if (!searchInput || !searchBtn) {
      console.log('Elementos de búsqueda no encontrados');
      return;
    }

    // Crear contenedor de resultados de búsqueda
    createSearchResultsContainer();

    // Eventos de búsqueda
    setupSearchEvents();
  }

  // Crear contenedor para resultados de búsqueda
  function createSearchResultsContainer() {
    searchResultsContainer = document.createElement('div');
    searchResultsContainer.className = 'shopV2-search-results';
    searchResultsContainer.style.display = 'none';
    
    // Insertar después del contenedor de búsqueda
    const searchContainer = document.querySelector('.shopV2-search-container');
    if (searchContainer) {
      searchContainer.appendChild(searchResultsContainer);
    }
  }

  // Configurar eventos de búsqueda
  function setupSearchEvents() {
    // Búsqueda en tiempo real al escribir
    searchInput.addEventListener('input', function() {
      const query = this.value.trim();
      
      // Limpiar timeout anterior
      if (searchTimeout) {
        clearTimeout(searchTimeout);
      }
      
      // Búsqueda con delay para evitar muchas consultas
      searchTimeout = setTimeout(() => {
        if (query.length >= 2) {
          performSearch(query);
        } else {
          hideSearchResults();
        }
      }, 300);
    });

    // Búsqueda al hacer clic en el botón
    searchBtn.addEventListener('click', function() {
      const query = searchInput.value.trim();
      if (query.length >= 2) {
        performSearch(query);
      }
    });

    // Búsqueda al presionar Enter
    searchInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        const query = this.value.trim();
        if (query.length >= 2) {
          performSearch(query);
        }
      }
    });

    // Cerrar resultados al hacer clic fuera
    document.addEventListener('click', function(e) {
      if (!e.target.closest('.shopV2-search-container')) {
        hideSearchResults();
      }
    });

    // Cerrar resultados con Escape
    searchInput.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        hideSearchResults();
        this.blur();
      }
    });
  }

  // Realizar búsqueda en los productos
  function performSearch(query) {
    if (!window.dataProducts) {
      console.log('Datos de productos no disponibles');
      return;
    }

    const searchText = query.toLowerCase();
    const isNumericSearch = /^\d+$/.test(query); // Verificar si es búsqueda numérica

    // Primero, filtramos solo los productos activos. ¡Esta es la corrección clave!
    const availableProducts = window.dataProducts.filter(p => p.isActive);

    const results = availableProducts.filter(product => {
      // Si es búsqueda numérica, buscar por ID y últimos 3 dígitos del código
      if (isNumericSearch) {
        const searchNumber = parseInt(query);
        
        // Búsqueda por ID directo
        if (product.id === searchNumber) {
          return true;
        }
        
        // Búsqueda por últimos 3 dígitos del código
        if (product.code && product.code.length >= 3) {
          const lastThreeDigits = product.code.slice(-3);
          if (lastThreeDigits === query) {
            return true;
          }
        }
        
        return false;
      }
      
      // Búsqueda por texto (funcionalidad existente)
      return (
        product.name.toLowerCase().includes(searchText) ||
        product.description.toLowerCase().includes(searchText) ||
        product.category.toLowerCase().includes(searchText) ||
        (product.collection && product.collection.toLowerCase().includes(searchText)) ||
        (product.materials && product.materials.some(material => 
          material.toLowerCase().includes(searchText)
        ))
      );
    });

    showSearchResults(results, query);
  }

  // Mostrar resultados de búsqueda
  function showSearchResults(results, query) {
    if (!searchResultsContainer) return;

    if (results.length === 0) {
      searchResultsContainer.innerHTML = `
        <div class="shopV2-search-no-results">
          <div class="shopV2-search-no-results-icon">🔍</div>
          <div class="shopV2-search-no-results-text">
            No se encontraron productos para "<strong>${query}</strong>"
          </div>
          <div class="shopV2-search-no-results-suggestion">
            Intenta con otros términos o revisa la ortografía
          </div>
        </div>
      `;
    } else {
      searchResultsContainer.innerHTML = `
        <div class="shopV2-search-results-header">
          <span class="shopV2-search-results-count">
            ${results.length} producto${results.length !== 1 ? 's' : ''} encontrado${results.length !== 1 ? 's' : ''}
          </span>
        </div>
        ${results.map(product => `
          <div class="shopV2-search-result-item" data-product-id="${product.id}">
            <img src="${product.images && product.images.length > 0 ? product.images[0] : ''}" 
                 alt="${product.name}" class="shopV2-search-result-img" 
                 onerror="this.style.display='none'" />
            <div class="shopV2-search-result-info">
              <div class="shopV2-search-result-name">${product.name}</div>
              <div class="shopV2-search-result-meta">
                <span class="shopV2-search-result-category">${product.category}</span>
                <span class="shopV2-search-result-code">${product.code}</span>
              </div>
            </div>
            <div class="shopV2-search-result-price">$${product.price}</div>
          </div>
        `).join('')}
      `;

      // Eventos para seleccionar producto desde búsqueda
      bindSearchResultEvents();
    }

    searchResultsContainer.style.display = 'block';
  }

  // Vincular eventos a los resultados de búsqueda
  function bindSearchResultEvents() {
    searchResultsContainer.querySelectorAll('.shopV2-search-result-item').forEach(item => {
      item.addEventListener('click', function() {
        const productId = parseInt(this.getAttribute('data-product-id'));
        selectProductFromSearch(productId);
      });

      // Efecto hover
      item.addEventListener('mouseenter', function() {
        this.style.backgroundColor = '#f5f5f5';
      });

      item.addEventListener('mouseleave', function() {
        this.style.backgroundColor = '';
      });
    });
  }

  // Seleccionar producto desde búsqueda
  function selectProductFromSearch(productId) {
    const product = window.dataProducts.find(p => p.id === productId);
    if (!product) return;

    // Limpiar búsqueda
    searchInput.value = '';
    hideSearchResults();

    // --- ¡CORRECCIÓN CRÍTICA PARA FALLO INTERMITENTE! ---
    // En lugar de llamar directamente, nos aseguramos de que el catálogo esté listo.
    // Creamos un evento personalizado para una comunicación más robusta.
    const event = new CustomEvent('productSelectedFromSearch', { detail: { product } });
    document.dispatchEvent(event);

    // Hacemos scroll suave a la sección del catálogo para que el usuario vea el cambio.
    const shopSection = document.getElementById('shopV2');
    if (shopSection) {
      // Usamos un pequeño delay para dar tiempo a que el DOM se actualice antes del scroll
      setTimeout(() => {
        shopSection.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
    
    // El código original se mantiene como un fallback de emergencia, aunque no debería ser necesario.
    if (!window.onProductSelectedFromSearch) {
      console.warn('Fallback de búsqueda: La función onProductSelectedFromSearch no estaba lista. Se usará recarga.');
      setTimeout(() => {
        window.location.href = `./index.html#product/${productId}`;
      }, 200);
    }
  }

  // Ocultar resultados de búsqueda
  function hideSearchResults() {
    if (searchResultsContainer) {
      searchResultsContainer.style.display = 'none';
    }
  }

  // Inicializar búsqueda
  initializeSearch();
}); 