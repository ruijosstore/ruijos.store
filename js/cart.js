document.addEventListener('DOMContentLoaded', () => {
  // --- SELECTORES (se obtienen una sola vez) ---
  const cartToggleButton = document.getElementById('cart-toggle');
  const cartPanel = document.getElementById('cart-panel');
  const cartCloseButton = document.getElementById('cart-close');
  const cartItemsContainer = document.getElementById('cart-items');
  const cartSubtotalElement = document.getElementById('cart-subtotal');
  const cartCountElement = document.getElementById('cart-count');
  const cartToggleTotalElement = document.getElementById('cart-toggle-total');
  const checkoutButton = document.getElementById('checkout-btn');
  const programButton = document.getElementById('program-btn');
  const aboutProgramButton = document.getElementById('about-program-btn');
  // --- SELECTORES DEL MODAL DE CHECKOUT ---
  const checkoutModal = document.getElementById('checkout-modal');
  const checkoutModalClose = document.getElementById('checkout-modal-close');
  const customerNameInput = document.getElementById('customer-name');
  const customerWhatsappInput = document.getElementById('customer-whatsapp-checkout'); // Nuevo selector
  const confirmCheckoutBtn = document.getElementById('confirm-checkout-btn');
  const clearCartButton = document.getElementById('cart-clear-btn');
  // --- SELECTORES DEL MODAL DE CONFIRMACIÓN ---
  const confirmationModal = document.getElementById('confirmation-modal');
  const confirmationModalTitle = document.getElementById('confirmation-modal-title');
  const confirmationModalText = document.getElementById('confirmation-modal-text');
  const confirmActionBtn = document.getElementById('confirm-action-btn');
  const cancelActionBtn = document.getElementById('cancel-action-btn');

  // --- ESTADO GLOBAL DEL MÓDULO ---
  let onConfirmAction = null; // Guardará la función a ejecutar al confirmar
  let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
  let notificationTimeout = null;

  // --- SELECTOR DE NOTIFICACIÓN (con verificación) ---
  const notificationElement = document.getElementById('add-to-cart-notification');
  if (!notificationElement) {
    console.error('Elemento de notificación #add-to-cart-notification no encontrado.');
  }

  // --- URLs DE BIBLIOTECAS Y ESTADO DE CARGA ---
  const SCRIPT_URLS = {
    jspdf: 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
    jspdfAutotable: 'https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.23/jspdf.plugin.autotable.min.js',
    qrcode: 'https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js'
  };
  const loadedScripts = new Set();

  /**
   * Carga un script dinámicamente y devuelve una promesa.
   * Evita cargar el mismo script varias veces.
   * @param {string} url - La URL del script a cargar.
   * @returns {Promise<void>}
   */
  const loadScript = (url) => {
    return new Promise((resolve, reject) => {
      if (loadedScripts.has(url)) {
        return resolve();
      }
      const script = document.createElement('script');
      script.src = url;
      script.onload = () => {
        loadedScripts.add(url);
        resolve();
      };
      script.onerror = () => reject(new Error(`Error al cargar el script: ${url}`));
      document.body.appendChild(script);
    });
  };

  /**
   * Envía silenciosamente los datos del pedido a un endpoint de "caja negra" (Formspree)
   * para notificar al vendedor de una intención de compra, incluso si el cliente no envía el WhatsApp.
   * @param {string} customerName - Nombre del cliente.
   * @param {string} customerWhatsapp - WhatsApp del cliente (opcional).
   * @param {Array} cartItems - Los productos en el carrito.
   */
  async function sendOrderToBlackbox(customerName, customerWhatsapp, cartItems) {
    const formspreeEndpoint = 'https://formspree.io/f/mwprparn'; // URL real para pre-orders.ruijos.store

    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const productsSummary = cartItems.map(item =>
      `- ${item.name} (x${item.quantity}) - $${(item.price * item.quantity).toFixed(2)}`
    ).join('\n');

    const formData = new FormData();
    formData.append('Cliente', customerName);
    formData.append('WhatsApp (Opcional)', customerWhatsapp || 'No proporcionado');
    formData.append('Subtotal', `$${subtotal.toFixed(2)}`);
    formData.append('Productos', productsSummary);
    formData.append('_subject', `[RUIJOS] Nueva Intención de Compra de ${customerName}`); // Asunto personalizado

    try {
      await fetch(formspreeEndpoint, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      });
      console.log('Intención de compra enviada a la caja negra.');
    } catch (error) {
      console.error('Error al enviar la intención de compra a la caja negra:', error);
    }
  }
  // --- FUNCIONES PRINCIPALES ---

  /**
   * Convierte una imagen a un formato Data URI (Base64) para poder ser incrustada en el PDF.
   * @param {string} url - La ruta de la imagen.
   * @returns {Promise<string>} Una promesa que se resuelve con el Data URI de la imagen.
   */
  const imageToDataUri = (url) => {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = function () {
        const canvas = document.createElement('canvas');
        canvas.width = this.naturalWidth;
        canvas.height = this.naturalHeight;
        canvas.getContext('2d').drawImage(this, 0, 0);
        resolve(canvas.toDataURL('image/png'));
      };
      image.onerror = reject;
      image.src = url;
    });
  };
  /**
   * Guarda el estado actual del carrito en localStorage y actualiza la vista.
   */
  const saveCart = () => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    // La llamada a renderCart() se hará explícitamente después de cada acción.
  };

  /**
   * Muestra una notificación temporalmente.
   */
  const showNotification = () => {
    if (!notificationElement) return;
    // Si ya hay una notificación mostrándose, resetea el temporizador
    if (notificationTimeout) {
      clearTimeout(notificationTimeout);
    }

    notificationElement.classList.add('show');
    notificationTimeout = setTimeout(() => {
      notificationElement.classList.remove('show');
    }, 2500); // La notificación desaparecerá después de 2.5 segundos
  };

  /**
   * Añade un producto al carrito o incrementa su cantidad si ya existe.
   * @param {string} productId - El ID del producto a añadir.
   */
  const addToCart = (productId) => {
    // Busca el producto convirtiendo el ID del botón (string) a número para una comparación segura.
    const numericProductId = Number(productId);
    const product = window.dataProducts.find(p => p.id === numericProductId);
    if (!product) {
      console.error("Producto no encontrado:", productId);
      return;
    }
    const existingItem = cartItems.find(item => item.id === numericProductId);

    if (existingItem) {
      // Si el producto ya está en el carrito, incrementa la cantidad.
      existingItem.quantity += 1;
    } else {
      // Si es un producto nuevo, lo añade al carrito con cantidad 1.
      cartItems.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    renderCart(); // Actualiza la vista explícitamente.
    // openCartPanel(); // Mantenemos deshabilitado para no interrumpir al usuario.
    showNotification(); // Muestra la notificación de "Producto añadido"
  };

  /**
   * Actualiza la cantidad de un producto en el carrito.
   * @param {number} productId - El ID del producto a actualizar.
   * @param {number} newQuantity - La nueva cantidad. Si es 0, elimina el producto.
   */
  const updateQuantity = (productId, newQuantity) => {
    const itemIndex = cartItems.findIndex(item => item.id === Number(productId));
    if (itemIndex === -1) return;

    if (newQuantity <= 0) {
      // Si la cantidad es 0 o menos, elimina el producto del carrito.
      cartItems.splice(itemIndex, 1);
    } else {
      // Actualiza la cantidad.
      cartItems[itemIndex].quantity = newQuantity;
    }
    saveCart();
    renderCart();
  };

  /**
   * Elimina un producto del carrito, sin importar su cantidad.
   * @param {number} productId - El ID del producto a eliminar.
   */
  const removeFromCart = (productId) => {
    // Filtra el array, manteniendo todos los productos excepto el que coincide con el ID.
    // Convertimos el productId (que puede ser string) a número para una comparación segura.
    cartItems = cartItems.filter(item => item.id !== Number(productId));
    saveCart();
    renderCart();
  };

  /**
   * Vacía completamente el carrito de compras.
   */
  const handleClearCartRequest = () => {
    if (cartItems.length === 0) return;

    // Verificación de seguridad: si el modal no existe, usar el confirm() nativo como fallback.
    if (!confirmationModal) {
      console.warn('Modal de confirmación no encontrado. Usando confirm() nativo.');
      if (confirm('¿Estás seguro de que quieres eliminar todos los productos de tu carrito?')) {
        cartItems.length = 0;
        saveCart();
        renderCart();
      }
      return;
    }

    // Definimos la acción que se ejecutará si el usuario confirma
    onConfirmAction = () => {
      cartItems.length = 0; // Vacía el array
      saveCart(); // Guarda el estado vacío
      renderCart(); // Vuelve a renderizar la UI para que se vea vacía
    };

    // Mostramos el modal con el texto adecuado
    showConfirmationModal('Vaciar Carrito', '¿Estás seguro de que quieres eliminar todos los productos de tu carrito? Esta acción no se puede deshacer.');
  };

  /**
   * Muestra el modal de confirmación genérico.
   * @param {string} title - El título para el modal.
   * @param {string} text - El texto de pregunta o advertencia.
   */
  const showConfirmationModal = (title, text) => {
    if (!confirmationModal || !confirmationModalTitle || !confirmationModalText) return;
    confirmationModalTitle.textContent = title;
    confirmationModalText.textContent = text;
    confirmationModal.style.display = 'flex';
  };

  const closeConfirmationModal = () => {
    if (confirmationModal) confirmationModal.style.display = 'none';
    onConfirmAction = null; // Limpiamos la acción si se cancela
  };

  // Hacemos la función `addToCart` accesible globalmente para que shopV2.js pueda llamarla.
  window.addToCart = addToCart;

  /**
   * Renderiza el contenido del panel del carrito y actualiza los contadores.
   */
  const renderCart = () => {    
    cartItemsContainer.innerHTML = ''; // Limpia el contenedor.
    let subtotal = 0;
    let totalItems = 0;

    // Limpia el contenedor y prepara para renderizar.
    if (cartItems.length === 0) {
      cartItemsContainer.innerHTML = '<p class="cart-empty-message">Tu carrito está vacío.</p>';
    } else {
      cartItems.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        // Estructura definitiva: Header (nombre/botón) y Body (imagen/acciones)
        itemElement.innerHTML = `
          <div class="cart-item-header">
            <span class="cart-item-name">${item.name}</span>
            <button class="cart-item-remove" data-id="${item.id}" title="Eliminar">&times;</button>
          </div>
          <div class="cart-item-body">
            <img src="${item.images[0]}" alt="${item.name}" class="cart-item-img" loading="lazy">
            <div class="cart-item-quantity">
                <button class="cart-quantity-btn" data-action="decrease" data-id="${item.id}">-</button>
                <span class="cart-quantity-text">${item.quantity}</span>
                <button class="cart-quantity-btn" data-action="increase" data-id="${item.id}">+</button>
            </div>
            <div class="cart-item-price-group">
                <span class="cart-item-price-label">Precio:</span>
                <span>$${item.price.toFixed(2)}</span>
            </div>
            <div class="cart-item-price-group">
                <span class="cart-item-price-label">Sub-total:</span>
                <span class="cart-item-price-value">$${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          </div>
        `;
        cartItemsContainer.appendChild(itemElement);
        // El subtotal se calcula aquí, dentro del bucle
        subtotal += item.price * item.quantity;
      });

    }

    totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    cartSubtotalElement.textContent = `$${subtotal.toFixed(2)}`;    
    cartCountElement.textContent = totalItems;
    cartToggleTotalElement.textContent = `$${subtotal.toFixed(2)}`;

    // Muestra u oculta el contador de ítems.
    cartCountElement.style.display = totalItems > 0 ? 'flex' : 'none';
    // Habilita o deshabilita el botón de checkout.
    checkoutButton.disabled = cartItems.length === 0;
    // Habilita o deshabilita el botón de programar compra.
    if (programButton) {
      if (cartItems.length === 0) {
        programButton.classList.add('disabled');
      } else {
        programButton.classList.remove('disabled');
      }
    }
    // Habilita o deshabilita el botón de la sección "Empresa"
    if (aboutProgramButton) {
      if (cartItems.length === 0) {
        aboutProgramButton.textContent = '¡Ver Catálogo y Empezar!';
        aboutProgramButton.href = '#shopV2';
      } else {
        aboutProgramButton.textContent = 'Programar mi Compra Ahora';
        aboutProgramButton.href = './programar-compra.html';
      }
    }

    // Muestra u oculta el total flotante
    if (totalItems > 0) {
      cartToggleTotalElement.style.opacity = '1';
    } else {
      cartToggleTotalElement.style.opacity = '0';
    }

    // Cambia el color del botón del carrito si está vacío.
    if (totalItems > 0) {
      cartToggleButton.classList.remove('empty');
    } else {
      cartToggleButton.classList.add('empty');
    }
  };

  /**
   * Muestra un error de validación en un campo del formulario del modal.
   * @param {HTMLElement} inputElement - El elemento input que falló la validación.
   * @param {string} message - El mensaje de error a mostrar.
   */
  const showInlineError = (inputElement, message) => {
    // Eliminar errores previos para este input
    const parent = inputElement.parentNode;
    const existingError = parent.querySelector('.inline-error-message');
    if (existingError) {
      existingError.remove();
    }

    // Añadir clase de animación y borde rojo
    inputElement.classList.add('invalid');

    // Crear y mostrar el mensaje de error
    const errorElement = document.createElement('span');
    errorElement.className = 'inline-error-message';
    errorElement.textContent = message;
    parent.insertBefore(errorElement, inputElement.nextSibling);

    // Quitar la clase de error después de la animación para permitir que se repita
    setTimeout(() => {
      inputElement.classList.remove('invalid');
    }, 600); // Duración de la animación
  };

  /**
   * Inicia el proceso de checkout mostrando el modal para pedir el nombre del cliente.
   */
  const startCheckoutProcess = () => {
    if (cartItems.length === 0) return;
    checkoutModal.style.display = 'flex';
    customerNameInput.focus();
  };

  /**
   * Genera la proforma y el mensaje de WhatsApp una vez que el cliente confirma su nombre.
   */
  const finalizeCheckout = async () => {
    if (cartItems.length === 0) return;
    const customerName = customerNameInput.value.trim();
    const customerWhatsapp = customerWhatsappInput.value.trim(); // Capturamos el WhatsApp
    if (!customerName) {
      showInlineError(customerNameInput, 'Por favor, ingresa tu nombre para continuar.');
      customerNameInput.focus();
      return;
    }

    // Deshabilitar el botón para evitar doble clic y mostrar feedback
    confirmCheckoutBtn.disabled = true;
    confirmCheckoutBtn.innerHTML = 'Generando...';

    // --- ¡AQUÍ OCURRE LA MAGIA! ---
    // Enviamos los datos a la "caja negra" en segundo plano, sin interrumpir al usuario.
    // Usamos los items del carrito directamente, ya que están en el scope.
    sendOrderToBlackbox(customerName, customerWhatsapp, cartItems);

    // --- 2. Cargar bibliotecas dinámicamente ---
    try {
      confirmCheckoutBtn.innerHTML = 'Cargando librerías...';
      // Cargar jspdf y qrcode en paralelo
      await Promise.all([
        loadScript(SCRIPT_URLS.jspdf),
        loadScript(SCRIPT_URLS.qrcode)
      ]);
      // Cargar autotable después de jspdf (aunque Promise.all ya esperó por jspdf)
      await loadScript(SCRIPT_URLS.jspdfAutotable);
      confirmCheckoutBtn.innerHTML = 'Generando proforma...';
    } catch (error) {
      console.error(error);
      alert('No se pudieron cargar las herramientas para generar el PDF. Revisa tu conexión e inténtalo de nuevo.');
      confirmCheckoutBtn.disabled = false;
      confirmCheckoutBtn.innerHTML = 'Confirmar y Generar Proforma';
      return;
    }

    // --- 1. Generar el PDF para el cliente ---
    // Verificación de seguridad: Asegurarse de que la biblioteca jsPDF esté cargada.
    if (typeof window.jspdf === 'undefined' || typeof window.jspdf.jsPDF === 'undefined') {
      console.error("Error: La biblioteca jsPDF no se ha cargado correctamente.");
      alert("Hubo un problema al generar la proforma. Por favor, intenta de nuevo en unos segundos.");
      return;
    }
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const brandPrefix = (window.CLIENT_CONFIG.brandName || 'RUIJOS').split('.')[0].toUpperCase();
    const orderId = `${brandPrefix}-${Date.now().toString().slice(-6)}`;
    const today = new Date().toLocaleDateString('es-VE');
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // --- Preparar URL de WhatsApp para usarla en el QR y en el botón ---
    const storePhoneNumber = window.CLIENT_CONFIG.contact.whatsapp.replace(/\D/g, '');
    let message = `¡Hola ${window.CLIENT_CONFIG.brandName}! ✨\n\nSoy *${customerName}* y acabo de generar mi Recibo Digital (Nº ${orderId}).\n\n*Resumen de mi compra:*\n\n`;
    cartItems.forEach(item => {
      message += `*${item.quantity}x* - (Cod.: ${String(item.id).padStart(3, '0')}) ${item.name} -> *$${(item.price * item.quantity).toFixed(2)}*\n`;
    });
    message += `\n*TOTAL: $${subtotal.toFixed(2)}*\n\n`;
    message += 'Quedo atento a los próximos pasos. ¡Gracias!';
    if (customerWhatsapp) {
      message += `\n\n(Mi número de contacto es ${customerWhatsapp})`;
    }
    const whatsappUrl = `https://wa.me/${storePhoneNumber}?text=${encodeURIComponent(message)}`;

    // --- Añadir Logo ---
    try {
      // Cambiamos la URL del placeholder por la ruta a tu imagen local.
      const logoUrl = './images/logo_gem.store.png'; // ¡Asegúrate de que este nombre de archivo sea correcto!
      const logoDataUri = await imageToDataUri(logoUrl);
      doc.addImage(logoDataUri, 'PNG', 14, 15, 40, 15); // (imagen, formato, x, y, ancho, alto)
    } catch (error) {
      console.error("No se pudo cargar el logo para el PDF:", error);
    }

    // --- Añadir Código QR en la esquina superior derecha ---
    if (typeof qrcode !== 'undefined') {
      try {
        const typeNumber = 0;
        const errorCorrectionLevel = 'L';
        const qr = qrcode(typeNumber, errorCorrectionLevel);
        qr.addData(whatsappUrl);
        qr.make();
        const qrCodeDataUri = qr.createDataURL(4, 0);
        // Posicionamos el QR a la derecha, alineado con el logo
        doc.addImage(qrCodeDataUri, 'PNG', 156, 15, 40, 40);
        doc.setFontSize(8);
        doc.text("Escanéame para contactar", 176, 60, null, null, "center");
      } catch (error) {
        console.error("No se pudo generar el código QR:", error);
      }
    }

    // Encabezado del PDF
    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");
    doc.text("Recibo Digital de Pedido", 105, 40, null, null, "center"); // Centrado y debajo del logo
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text(window.CLIENT_CONFIG.brandName, 14, 52);
    doc.text(`Email: ${window.CLIENT_CONFIG.contact.email}`, 14, 58);
    doc.text(`Teléfono: ${window.CLIENT_CONFIG.contact.whatsapp}`, 14, 64);

    // Personalización con el nombre del cliente
    doc.setFont("helvetica", "bold");
    doc.text("Cliente:", 14, 72);
    doc.setFont("helvetica", "normal");
    doc.text(customerName, 32, 72);
    doc.text(`Número de Pedido: ${orderId}`, 196, 68, null, null, "right");
    doc.text(`Fecha: ${today}`, 196, 74, null, null, "right");

    // Contenido de la tabla del PDF
    const tableColumn = ["Producto", "Cantidad", "Precio Unit.", "Subtotal"];
    const tableRows = [];
    cartItems.forEach(item => tableRows.push([
      `(Cod.: ${String(item.id).padStart(3, '0')}) ${item.name}`,
      item.quantity,
      `$${item.price.toFixed(2)}`,
      `$${(item.price * item.quantity).toFixed(2)}`
    ]));
    tableRows.push(["", "", { content: "TOTAL", styles: { fontStyle: 'bold' } }, { content: `$${subtotal.toFixed(2)}`, styles: { fontStyle: 'bold' } }]);

    doc.autoTable({
      head: [tableColumn],
      body: tableRows,
      startY: 82, // Ajustamos la posición para dar espacio a toda la cabecera
      theme: 'grid',
      headStyles: { fillColor: [139, 92, 42] } // Color corporativo
    });

    // Instrucciones de pago en el PDF
    let finalY = doc.lastAutoTable.finalY || 120; // Posición después de la tabla
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("Próximos Pasos para Completar tu Compra", 14, finalY + 15);
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    const paymentInstructions = `
1. Realiza el pago a través de:
   - Pago Móvil: (CI: V-8.644.275, Teléfono: 0426-316.7673, Banco: Banesco)
   - PayPal: (ziureg@gmail.com, Titular: José Ruiz)
   - Transferencia Bancaria: (Cuenta: 0134-0378-3537-8102-1694, Banco: Banesco, Titular: José Ruiz, CI: V-8.644.275)

2. Una vez realizado el pago, envía una captura de pantalla de la transacción junto con este documento (o el número de pedido ${orderId}) a nuestro WhatsApp: ${window.CLIENT_CONFIG.contact.whatsapp}.

3. Un asesor confirmará tu pago y coordinará la entrega de tu pedido.

¡Gracias por elegir ${window.CLIENT_CONFIG.brandName}!`;
    doc.text(paymentInstructions, 14, finalY + 22, { maxWidth: 180 });

    // --- Añadir Redes Sociales en el pie de página ---
    const socialY = finalY + 80; // Posición vertical para las redes
    // Verificamos que no se salga de la página, si es así, no lo mostramos.
    if (socialY < 270) { // Margen inferior de la página A4 (297mm)
      doc.setFontSize(11);
      doc.setFont("helvetica", "bold");
      doc.text("¡Síguenos!", 105, socialY, null, null, "center");

      doc.setFontSize(9);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(41, 121, 255); // Color azul para simular un enlace

      // Usamos textWithLink para hacer los enlaces clickables en el PDF
      const contactConfig = window.CLIENT_CONFIG.contact;
      if (contactConfig.instagramUrl) {
        doc.textWithLink("Instagram", 60, socialY + 8, { url: contactConfig.instagramUrl });
      }
      if (contactConfig.facebookUrl) {
        doc.textWithLink("Facebook", 110, socialY + 8, { url: contactConfig.facebookUrl });
      }

      doc.setTextColor(0, 0, 0); // Restaurar color de texto a negro
    }

    // Restaurar el botón para la próxima vez
    confirmCheckoutBtn.disabled = false;
    confirmCheckoutBtn.innerHTML = 'Confirmar y Generar Recibo';

    // --- ¡CORRECCIÓN CRÍTICA! ---
    // Primero, abrimos WhatsApp.
    window.open(whatsappUrl, '_blank');
    // Luego, iniciamos la descarga del PDF.
    const brandNameForFile = (window.CLIENT_CONFIG.brandName || 'RUIJOS.store').toLowerCase().replace(/\s/g, '-');
    doc.save(`Recibo-${brandNameForFile}-${orderId}.pdf`);

    // Finalmente, vaciamos el carrito y cerramos el modal.
    // Esto asegura que el carrito se limpie incluso si el navegador bloquea pop-ups.
    cartItems.length = 0; // Vacía el array local
    saveCart();           // Guarda el carrito vacío en localStorage
    renderCart();         // Actualiza la UI para mostrar el carrito vacío
    checkoutModal.style.display = 'none'; // Cierra el modal de datos del cliente
    customerNameInput.value = ''; // Limpia el campo para la próxima vez
    customerWhatsappInput.value = '';
  };

  /**
   * Maneja todas las acciones de clic dentro del contenedor de ítems del carrito (delegación de eventos).
   * @param {Event} e - El objeto del evento.
   */
  const handleCartActions = (e) => {
    const target = e.target;
    const productId = target.dataset.id;

    // Acción para cambiar cantidad
    if (target.matches('.cart-quantity-btn')) {
      const action = target.dataset.action;
      const item = cartItems.find(i => i.id == productId);
      if (!item) return;

      const newQuantity = action === 'increase' ? item.quantity + 1 : item.quantity - 1;
      updateQuantity(productId, newQuantity);
    }

    // Acción para eliminar ítem
    if (target.matches('.cart-item-remove')) {
      removeFromCart(productId);
    }
  };

  /**
   * Inicializa todos los event listeners de la aplicación.
   * Se llama una sola vez para evitar duplicados.
   */
  function initializeEventListeners() {
    // --- Eventos del panel del carrito (siempre deberían existir en la página principal) ---
    if (cartToggleButton) {
      cartToggleButton.addEventListener('click', () => {
        if (cartPanel) cartPanel.classList.add('open');
        // Ocultamos el botón flotante para no obstruir
        cartToggleButton.style.display = 'none';
      });
    }
    if (cartCloseButton) {
      cartCloseButton.addEventListener('click', () => {
        if (cartPanel) cartPanel.classList.remove('open');
        // Mostramos de nuevo el botón flotante
        if (cartToggleButton) {
          cartToggleButton.style.display = 'flex';
        }
      });
    }
    if (cartItemsContainer) cartItemsContainer.addEventListener('click', handleCartActions);
    if (checkoutButton) checkoutButton.addEventListener('click', startCheckoutProcess);
    if (clearCartButton) clearCartButton.addEventListener('click', handleClearCartRequest);

    // --- Eventos del modal de checkout (solo si existe) ---
    if (checkoutModal) {
      if (checkoutModalClose) checkoutModalClose.addEventListener('click', () => checkoutModal.style.display = 'none');
      if (confirmCheckoutBtn) confirmCheckoutBtn.addEventListener('click', finalizeCheckout);
      if (customerNameInput) customerNameInput.addEventListener('keypress', (e) => e.key === 'Enter' && finalizeCheckout());
      // Limpiar el error en línea cuando el usuario empieza a escribir de nuevo
      if (customerNameInput) {
        customerNameInput.addEventListener('input', () => {
          const errorMsg = customerNameInput.parentNode.querySelector('.inline-error-message');
          if (errorMsg) errorMsg.remove();
        });
      }
    }

    // --- Eventos del modal de confirmación (solo si existe) ---
    if (confirmationModal) {
      if (cancelActionBtn) cancelActionBtn.addEventListener('click', closeConfirmationModal);
      if (confirmActionBtn) {
        confirmActionBtn.addEventListener('click', () => {
          if (typeof onConfirmAction === 'function') {
            onConfirmAction();
            onConfirmAction = null;
          }
          closeConfirmationModal();
        });
      }
    }
  }

  // Renderiza el carrito por primera vez al cargar la página.
  renderCart();
  // Inicializa los listeners una sola vez.
  initializeEventListeners();
});
