document.addEventListener('DOMContentLoaded', () => {
  // --- SELECTORES DEL DOM ---
  const summaryItemsContainer = document.getElementById('cart-summary-items');
  const summaryTotalElement = document.getElementById('summary-total-amount');
  const calculatorSection = document.querySelector('.calculator-section');
  // Selectores de la calculadora
  const initialPaymentInput = document.getElementById('initial-payment');
  const installmentsGroup = document.getElementById('installments-group');
  const frequencyGroup = document.getElementById('frequency-group');
  // Selectores de los resultados
  const amountToFinanceElement = document.getElementById('amount-to-finance-result');
  const remainingInstallmentsElement = document.getElementById('remaining-installments-result');
  const installmentAmountElement = document.getElementById('installment-amount');
  const paymentFrequencyResultElement = document.getElementById('payment-frequency-result');
  // Selectores del formulario de solicitud
  const customerNameInput = document.getElementById('customer-name');
  const customerWhatsappInput = document.getElementById('customer-whatsapp');
  const requestPlanBtn = document.getElementById('request-plan-btn');

  // --- ESTADO ---
  const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
  let subtotal = 0;
  // Tasa de interés mensual para el financiamiento (ej. 3%). ¡Este valor es clave para el negocio!
  // Lo definimos como una constante para poder ajustarlo fácilmente en el futuro.
  const MONTHLY_INTEREST_RATE = 0.03; // 3%

  // --- URLs DE BIBLIOTECAS Y ESTADO DE CARGA ---
  const SCRIPT_URLS = {
    jspdf: 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
    jspdfAutotable: 'https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.23/jspdf.plugin.autotable.min.js',
    qrcode: 'https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js'
  };
  const loadedScripts = new Set();

  /**
   * Carga un script dinámicamente y devuelve una promesa.
   * @param {string} url - La URL del script a cargar.
   * @returns {Promise<void>}
   */
  const loadScript = (url) => {
    return new Promise((resolve, reject) => {
      if (loadedScripts.has(url)) return resolve();
      const script = document.createElement('script');
      script.src = url;
      script.onload = () => { loadedScripts.add(url); resolve(); };
      script.onerror = () => reject(new Error(`Error al cargar el script: ${url}`));
      document.body.appendChild(script);
    });
  };

  /**
   * Convierte una imagen a un formato Data URI (Base64).
   * @param {string} url - La ruta de la imagen.
   * @returns {Promise<string>}
   */
  const imageToDataUri = (url) => new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = 'Anonymous';
    image.onload = function () {
      const canvas = document.createElement('canvas');
      canvas.width = this.naturalWidth; canvas.height = this.naturalHeight;
      canvas.getContext('2d').drawImage(this, 0, 0);
      resolve(canvas.toDataURL('image/png'));
    };
    image.onerror = reject;
    image.src = url;
  });
  /**
   * Envía silenciosamente los datos del plan de compra programada a un endpoint de "caja negra" (Formspree)
   * para notificar al vendedor de una solicitud, incluso si el cliente no envía el WhatsApp.
   * @param {string} customerName - Nombre del cliente.
   * @param {string} customerWhatsapp - WhatsApp del cliente.
   * @param {Array} cartItems - Los productos en el carrito.
   * @param {object} planDetails - Detalles del plan de pagos.
   */
  async function sendPlanToBlackbox(customerName, customerWhatsapp, cartItems, planDetails) {
    const formspreeEndpoint = 'https://formspree.io/f/mwprparn'; // URL real para pre-orders.RUIJOS.store

    const productsSummary = cartItems.map(item =>
      `- ${item.name} (x${item.quantity}) - $${(item.price * item.quantity).toFixed(2)}`
    ).join('\n');

    const formData = new FormData();
    formData.append('Cliente', customerName); // Nombre del cliente
    formData.append('WhatsApp', customerWhatsapp); // WhatsApp del cliente
    formData.append('Tipo de Solicitud', 'Compra Programada'); // Tipo de formulario
    formData.append('Subtotal Original', `$${planDetails.subtotal.toFixed(2)}`); // Monto total de los productos
    formData.append('Plan Seleccionado', planDetails.planDescription); // Descripción del plan (ej: "1 inicial + 3 cuotas restantes (Quincenal)")
    formData.append('Monto por Cuota', `$${planDetails.amount.toFixed(2)}`); // Monto de cada cuota
    formData.append('Productos', productsSummary); // Listado de productos
    formData.append('_subject', planDetails.subject); // Asunto personalizado para el correo

    try {
      await fetch(formspreeEndpoint, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      });
      console.log('Solicitud de plan enviada a la caja negra.');
    } catch (error) {
      console.error('Error al enviar la solicitud de plan a la caja negra:', error);
    }
  }

  /**
   * Renderiza el resumen del carrito en la columna izquierda.
   */
  function renderCartSummary() {
    if (!summaryItemsContainer || !summaryTotalElement) return;

    // Limpiar el contenido actual
    summaryItemsContainer.innerHTML = '';

    if (cartItems.length === 0) {
      summaryItemsContainer.innerHTML = `
        <p class="summary-empty-message">
          No tienes productos en tu carrito para programar.
        </p>
        <a href="./index.html#shopV2" class="cta">Volver al catálogo</a>
      `;
      summaryTotalElement.textContent = '$0.00';
      // Ocultamos la calculadora si no hay nada que calcular
      if (calculatorSection) calculatorSection.style.display = 'none';
      return;
    }

    cartItems.forEach(item => {
      const itemElement = document.createElement('div');
      itemElement.className = 'summary-item';
      itemElement.innerHTML = `
        <img src="${item.images[0]}" alt="${item.name}" class="summary-item-img" loading="lazy">
        <div class="summary-item-details">
          <span class="summary-item-name">${item.name}</span>
          <span class="summary-item-info">${item.quantity} x $${item.price.toFixed(2)}</span>
        </div>
        <span class="summary-item-price">$${(item.quantity * item.price).toFixed(2)}</span>
      `;
      summaryItemsContainer.appendChild(itemElement);
      subtotal += item.quantity * item.price;
    });

    summaryTotalElement.textContent = `$${subtotal.toFixed(2)}`;
  }

  /**
   * Calcula y actualiza la simulación del plan de pagos.
   */
  function calculatePlan() {
    if (cartItems.length === 0) return;

    // Obtener valores de los radio buttons seleccionados
    const selectedInstallmentRadio = installmentsGroup.querySelector('input[name="installments"]:checked');
    const selectedFrequencyRadio = frequencyGroup.querySelector('input[name="frequency"]:checked');
    if (!selectedInstallmentRadio || !selectedFrequencyRadio) return;

    const numberOfInstallments = parseInt(selectedInstallmentRadio.value, 10);
    const frequencyValue = selectedFrequencyRadio.value;

    // --- CÁLCULO CON INTERÉS ---
    const numberOfMonths = numberOfInstallments / (frequencyValue === 'monthly' ? 1 : (frequencyValue === 'biweekly' ? 2 : 4));
    // El interés se calcula sobre el subtotal completo
    const totalWithInterest = subtotal * (1 + MONTHLY_INTEREST_RATE * numberOfMonths);

    // --- NUEVA LÓGICA DE CUOTAS ---
    // 1. La cuota es el total (con interés) dividido entre el número de pagos.
    const installmentAmount = totalWithInterest / numberOfInstallments;
    // 2. El pago inicial es igual al valor de una cuota.
    initialPaymentInput.value = installmentAmount.toFixed(2);
    // 3. El monto a financiar es el resto.
    const amountToFinance = totalWithInterest - installmentAmount;

    // Actualizar la UI con los resultados
    amountToFinanceElement.textContent = `$${amountToFinance.toFixed(2)}`;
    installmentAmountElement.textContent = `$${installmentAmount.toFixed(2)}`;
    remainingInstallmentsElement.textContent = `${numberOfInstallments - 1}`;
    
    const frequencyText = selectedFrequencyRadio.dataset.text || selectedFrequencyRadio.nextElementSibling.textContent;
    paymentFrequencyResultElement.textContent = frequencyText;
  }

  /**
   * Muestra un error de validación en línea para un campo del formulario.
   * @param {HTMLElement} inputElement - El elemento input que falló la validación.
   * @param {string} message - El mensaje de error a mostrar.
   */
  function showInlineError(inputElement, message) {
    const parent = inputElement.parentNode;
    const existingError = parent.querySelector('.inline-error-message');
    if (existingError) existingError.remove();

    inputElement.classList.add('invalid');

    const errorElement = document.createElement('span');
    errorElement.className = 'inline-error-message';
    errorElement.textContent = message;
    parent.insertBefore(errorElement, inputElement.nextSibling);

    setTimeout(() => {
      inputElement.classList.remove('invalid');
    }, 600);
  }

  /**
   * Genera y abre el enlace de WhatsApp con la solicitud del plan.
   */
  async function requestPlanViaWhatsApp() {
    const customerName = customerNameInput.value.trim();
    const customerWhatsapp = customerWhatsappInput.value.trim();

    // Validación mejorada sin alerts
    if (!customerName) {
      showInlineError(customerNameInput, 'Por favor, ingresa tu nombre.');
      customerNameInput.focus();
      return;
    }
    if (!customerWhatsapp || !/^\+?\d{7,15}$/.test(customerWhatsapp)) {
      showInlineError(customerWhatsappInput, 'Por favor, ingresa un número de WhatsApp válido.');
      customerWhatsappInput.focus();
      return;
    }

    // Deshabilitar botón para evitar clics múltiples
    requestPlanBtn.disabled = true;
    requestPlanBtn.textContent = 'Generando...';

    // --- 1. OBTENER Y CALCULAR TODOS LOS DATOS DEL PLAN ---
    const selectedInstallmentRadio = installmentsGroup.querySelector('input[name="installments"]:checked');
    const selectedFrequencyRadio = frequencyGroup.querySelector('input[name="frequency"]:checked');
    const numberOfInstallments = selectedInstallmentRadio.value;
    const remainingInstallments = numberOfInstallments - 1; // PASO 1: Variable estandarizada
    const frequencyValue = selectedFrequencyRadio.value;
    const frequencyText = selectedFrequencyRadio.dataset.text || selectedFrequencyRadio.nextElementSibling.textContent;

    const numberOfMonths = numberOfInstallments / (frequencyValue === 'monthly' ? 1 : (frequencyValue === 'biweekly' ? 2 : 4));
    const totalWithInterest = subtotal * (1 + MONTHLY_INTEREST_RATE * numberOfMonths);
    const installmentAmount = totalWithInterest / numberOfInstallments;
    const finalAmountToFinance = totalWithInterest - installmentAmount;
    const brandPrefix = (window.CLIENT_CONFIG.brandName || 'RUIJOS.Store').split('.')[0].toUpperCase();

    // --- 2. ENVIAR A LA CAJA NEGRA ---
    const planDetails = {
      subtotal: subtotal,
      installments: numberOfInstallments,
      frequency: frequencyText,
      amount: installmentAmount,
      // PASO 3: Nuevos campos para la "Caja Negra"
      planDescription: `1 inicial + ${remainingInstallments} cuotas restantes (${frequencyText})`,
      subject: `[${brandPrefix}] Plan Programado: ${customerName} (1+${remainingInstallments} cuotas)`
    };
    sendPlanToBlackbox(customerName, customerWhatsapp, cartItems, planDetails);

    // --- 3. CONSTRUIR MENSAJE Y PDF ---    
    const brandName = window.CLIENT_CONFIG.brandName || 'RUIJOS.Store';    
    const planId = `${brandPrefix}-PLAN-${Date.now().toString().slice(-6)}`;

    let message = `¡Hola ${brandName}! 👋\n\n`;
    message += `Soy *${customerName}* y acabo de generar mi Plan de Pagos Sugerido (Nº ${planId}) en PDF.\n\n`;
    message += `Estoy interesado/a en el siguiente plan:\n\n`;
    message += `*--- RESUMEN DEL PEDIDO ---*\n`;
    cartItems.forEach(item => {
      message += `• ${item.quantity}x ${item.name}\n`;
    });
    message += `\n*Total a Pagar:* $${subtotal.toFixed(2)}\n`;
    message += `*Pago Inicial (1ra Cuota):* $${installmentAmount.toFixed(2)}\n`;
    message += `*Monto Restante a Financiar:* $${finalAmountToFinance.toFixed(2)}\n`;
    // PASO 2: Mensaje de WhatsApp corregido
    message += `*Plan de Pagos:* 1 cuota inicial + ${remainingInstallments} cuotas restantes ${frequencyText.toLowerCase()} de *$${installmentAmount.toFixed(2)}* cada una.\n\n`;
    message += `Mi número de contacto es: ${customerWhatsapp}\n\n`;
    message += `¡Quedo a la espera de su asesoría para confirmar! 😊`;

    const storePhoneNumber = window.CLIENT_CONFIG.contact.whatsapp.replace(/\D/g, '');
    const whatsappUrl = `https://wa.me/${storePhoneNumber}?text=${encodeURIComponent(message)}`;

    // --- ¡NUEVA FUNCIONALIDAD: GENERACIÓN DE PDF PROFESIONAL! ---
    try {
      requestPlanBtn.textContent = 'Cargando herramientas...';
      await Promise.all([
        loadScript(SCRIPT_URLS.jspdf),
        loadScript(SCRIPT_URLS.qrcode)
      ]);
      await loadScript(SCRIPT_URLS.jspdfAutotable);
      requestPlanBtn.textContent = 'Creando documento...';

      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();

      // Logo
      try {
        const logoDataUri = await imageToDataUri(window.CLIENT_CONFIG.logoUrl);
        doc.addImage(logoDataUri, 'PNG', 14, 15, 40, 15);
      } catch (e) { console.error("Error cargando logo para PDF:", e); }

      // QR Code
      if (typeof qrcode !== 'undefined') {
        const qr = qrcode(0, 'L');
        qr.addData(whatsappUrl);
        qr.make();
        doc.addImage(qr.createDataURL(4, 0), 'PNG', 156, 15, 40, 40);
        doc.setFontSize(8);
        doc.text("Escanéame para contactar", 176, 60, null, null, "center");
      }

      // Títulos y Cabecera
      doc.setFontSize(20);
      doc.setFont("helvetica", "bold");
      doc.text("Plan de Pagos Sugerido", 105, 40, null, null, "center");
      doc.setFontSize(12);
      doc.setFont("helvetica", "normal");
      doc.text(brandName, 14, 52);
      doc.text(`Email: ${window.CLIENT_CONFIG.contact.email}`, 14, 58);
      doc.text(`Teléfono: ${window.CLIENT_CONFIG.contact.whatsapp}`, 14, 64);
      doc.setFont("helvetica", "bold");
      doc.text("Cliente:", 14, 72);
      doc.setFont("helvetica", "normal");
      doc.text(customerName, 32, 72);
      doc.text(`Nº de Plan: ${planId}`, 196, 68, null, null, "right");
      doc.text(`Fecha: ${new Date().toLocaleDateString('es-VE')}`, 196, 74, null, null, "right");

      // Tabla de productos
      const tableColumn = ["Producto", "Cantidad", "Precio", "Subtotal"];
      const tableRows = cartItems.map(item => [
        `(Cod.: ${String(item.id).padStart(3, '0')}) ${item.name}`,
        item.quantity, `$${item.price.toFixed(2)}`, `$${(item.quantity * item.price).toFixed(2)}`
      ]);
      tableRows.push(["", "", { content: "TOTAL", styles: { fontStyle: 'bold' } }, { content: `$${subtotal.toFixed(2)}`, styles: { fontStyle: 'bold' } }]);
      doc.autoTable({ head: [tableColumn], body: tableRows, startY: 82, theme: 'grid', headStyles: { fillColor: [139, 92, 42] } });

      // Detalles del plan (Tabla de Amortización Simplificada)
      let finalY = doc.lastAutoTable.finalY || 100;
      doc.setFontSize(14);
      doc.setFont("helvetica", "bold");
      doc.text("Resumen de tu Plan", 14, finalY + 12);
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      const planSummaryLine = `Pago Inicial: $${installmentAmount.toFixed(2)}  |  Monto a Financiar: $${finalAmountToFinance.toFixed(2)}  |  Plan: ${numberOfInstallments - 1} cuotas de $${installmentAmount.toFixed(2)} (${frequencyText.toLowerCase()})`;
      doc.text(planSummaryLine, 14, finalY + 18, { maxWidth: 180 });

      // --- ¡NUEVA TABLA DE AMORTIZACIÓN! ---
      doc.setFontSize(14);
      doc.setFont("helvetica", "bold");
      doc.text("Guía de Cuotas", 14, finalY + 28);

      const amortizationTableHead = [['Nº Cuota', 'Monto a Pagar', 'Capital Amortizado', 'Saldo Restante']];
      const amortizationTableBody = [];
      let remainingBalance = finalAmountToFinance;
      const capitalPerInstallment = subtotal / numberOfInstallments;

      for (let i = 1; i < numberOfInstallments; i++) {
        remainingBalance -= capitalPerInstallment;
        amortizationTableBody.push([
          `${i + 1}`,
          `$${installmentAmount.toFixed(2)}`,
          `$${capitalPerInstallment.toFixed(2)}`,
          `$${Math.max(0, remainingBalance).toFixed(2)}` // Asegura que el saldo no sea negativo
        ]);
      }
      doc.autoTable({ head: amortizationTableHead, body: amortizationTableBody, startY: finalY + 34, theme: 'striped' });

      // Instrucciones de pago
      finalY = doc.lastAutoTable.finalY || finalY + 60;
      // --- ¡CORRECCIÓN DE FUENTE! ---
      // Restauramos el tamaño y estilo de fuente para el texto de instrucciones.
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      const paymentInstructions = `\nEste es un plan sugerido. Para activarlo, sigue estos pasos:\n\n1. Realiza el pago de tu inicial ($${installmentAmount.toFixed(2)}) a través de:\n   - Pago Móvil: (CI: V-8.644.275, Teléfono: 0426-316.7673, Banco: Banesco)\n   - PayPal: (ziureg@gmail.com, Titular: José Ruiz)\n   - Transferencia Bancaria: (Cuenta: 0134-0378-3537-8102-1694, Banco: Banesco, Titular: José Ruiz, CI: V-8.644.275)\n\n2. Una vez realizado el pago, envía una captura de pantalla de la transacción junto con este documento\n   (o el número de plan ${planId}) a nuestro WhatsApp: ${window.CLIENT_CONFIG.contact.whatsapp}.\n\n3. Un asesor confirmará tu pago inicial y activará tu plan de Compra Programada.\n\n¡Gracias por elegir ${brandName}!`;
      doc.text(paymentInstructions, 14, finalY + 8);

      const brandNameForFile = (brandName || 'ruijos.store').toLowerCase().replace(/\s/g, '-');
      doc.save(`Plan-de-Pagos-${brandNameForFile}-${planId}.pdf`);

    } catch (error) {
      console.error("Error al generar el PDF del plan:", error);
      alert("Hubo un problema al generar el documento. Por favor, inténtalo de nuevo.");
    }

    window.open(whatsappUrl, '_blank');

    // --- ¡CORRECCIÓN CRÍTICA! ---
    // Vaciar el carrito y redirigir al usuario después de un breve instante
    // para asegurar que la pestaña de WhatsApp se haya abierto.
    setTimeout(() => {
      localStorage.removeItem('cartItems'); // Limpiamos el carrito
      window.location.href = './index.html'; // Redirigimos al inicio
    }, 1000); // 1 segundo de espera

    // Reactivar botón (aunque el usuario será redirigido)
    requestPlanBtn.disabled = false;
    requestPlanBtn.textContent = 'Solicitar Plan por WhatsApp';
  }


  // --- INICIALIZACIÓN ---
  renderCartSummary();

  // Solo configurar la calculadora si hay items en el carrito
  if (cartItems.length > 0) {
    // Usamos event delegation para los grupos de radio buttons
    installmentsGroup.addEventListener('change', calculatePlan);
    frequencyGroup.addEventListener('change', calculatePlan);

    // Limpiar errores de validación al empezar a escribir
    customerNameInput.addEventListener('input', () => {
      const errorMsg = customerNameInput.parentNode.querySelector('.inline-error-message');
      if (errorMsg) errorMsg.remove();
    });
    customerWhatsappInput.addEventListener('input', () => {
      const errorMsg = customerWhatsappInput.parentNode.querySelector('.inline-error-message');
      if (errorMsg) errorMsg.remove();
    });

    // Añadir listener al botón de solicitar plan
    requestPlanBtn.addEventListener('click', requestPlanViaWhatsApp);

    // Realizar el primer cálculo al cargar la página
    calculatePlan();
  }
});