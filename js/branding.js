/**
 * branding.js
 * 
 * Este script se encarga de aplicar la configuración de marca (branding)
 * definida en /data/config.js a toda la aplicación.
 * Lee el objeto window.CLIENT_CONFIG y actualiza dinámicamente elementos
 * como logos, nombres de marca, enlaces de contacto, etc.
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Verificar si la configuración está disponible. Si no, no hacer nada.
  if (!window.CLIENT_CONFIG) {
    console.error("El archivo de configuración (config.js) no se ha cargado o está vacío. El branding no se aplicará.");
    return;
  }

  const config = window.CLIENT_CONFIG;

  // 2. Aplicar el nombre de la marca donde sea necesario
  if (config.brandName) {
    // Título de la página
    document.title = document.title.replace(/GEMS\.Store/g, config.brandName);

    // Nombre en la sección "About" (Línea 197 de index.html)
    const aboutBrandNameElement = document.getElementById('about-brand-name');
    if (aboutBrandNameElement) {
      aboutBrandNameElement.textContent = config.brandName;
    }

    // Título del Blog
    const blogTitle = document.getElementById('js-blog-title');
    if (blogTitle) {
      blogTitle.textContent = `${config.brandName} BLOG`;
    }
  }

  // 3. Actualizar Favicon
  if (config.faviconUrl) {
    const favicon = document.querySelector("link[rel='icon']");
    if (favicon) {
      favicon.href = config.faviconUrl;
    }
    const appleIcon = document.querySelector("link[rel='apple-touch-icon']");
    if (appleIcon) {
      appleIcon.href = config.faviconUrl;
    }
  }

  // 4. Actualizar todos los logos del sitio
  if (config.logoUrl) {
    const logoImages = document.querySelectorAll('.js-logo-img');
    logoImages.forEach(img => {
      img.src = config.logoUrl;
      img.alt = `${config.brandName || 'Logo'} logo`;
    });
  }

  // 5. Actualizar enlaces de contacto (sección de contacto y footer)
  if (config.contact) {
    // WhatsApp
    if (config.contact.whatsapp) {
      const whatsappNumber = config.contact.whatsapp.replace(/\D/g, '');
      const whatsappUrl = `https://wa.me/${whatsappNumber}`;
      
      const contactWhatsapp = document.getElementById('js-contact-whatsapp');
      if (contactWhatsapp) {
        contactWhatsapp.innerHTML = `<a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer">${config.contact.whatsapp}</a>`;
      }
      
      const footerWhatsapp = document.getElementById('js-footer-whatsapp');
      if (footerWhatsapp) {
        footerWhatsapp.href = whatsappUrl;
        const p = footerWhatsapp.querySelector('p');
        if (p) p.textContent = config.contact.whatsapp;
      }
    }

    // Email
    if (config.contact.email) {
      const mailtoUrl = `mailto:${config.contact.email}`;
      
      const contactEmail = document.getElementById('js-contact-email');
      if (contactEmail) {
        contactEmail.innerHTML = `<a href="${mailtoUrl}">${config.contact.email}</a>`;
      }
      
      const footerEmail = document.getElementById('js-footer-email');
      if (footerEmail) {
        footerEmail.href = mailtoUrl;
        const p = footerEmail.querySelector('p');
        if (p) p.textContent = config.contact.email;
      }
    }

    // Instagram
    if (config.contact.instagramUrl) {
      const contactInstagram = document.getElementById('js-contact-instagram');
      if (contactInstagram) {
        contactInstagram.innerHTML = `<a href="${config.contact.instagramUrl}" target="_blank" rel="noopener noreferrer">${config.contact.instagramHandle || 'Instagram'}</a>`;
      }
      
      const footerInstagram = document.getElementById('js-footer-instagram');
      if (footerInstagram) {
        footerInstagram.href = config.contact.instagramUrl;
        const p = footerInstagram.querySelector('p');
        if (p) p.textContent = config.contact.instagramHandle || 'Instagram';
      }
    }

    // Facebook
    if (config.contact.facebookUrl) {
      const contactFacebook = document.getElementById('js-contact-facebook');
      if (contactFacebook) {
        contactFacebook.innerHTML = `<a href="${config.contact.facebookUrl}" target="_blank" rel="noopener noreferrer">${config.contact.facebookHandle || 'Facebook'}</a>`;
      }
      
      const footerFacebook = document.getElementById('js-footer-facebook');
      if (footerFacebook) {
        footerFacebook.href = config.contact.facebookUrl;
        const p = footerFacebook.querySelector('p');
        if (p) p.textContent = config.contact.facebookHandle || 'Facebook';
      }
    }
  }
  
  // 6. Aplicar Colores del Tema
  if (config.theme) {
    const root = document.documentElement;
    for (const [key, value] of Object.entries(config.theme)) {
      if (value) {
        root.style.setProperty(`--color-${key}`, value);
      }
    }
  }

  // 7. Actualizar Meta Tags de SEO y Redes Sociales
  if (config.storeUrl) {
    const storeUrl = config.storeUrl;

    // URL Canónica
    const canonicalLink = document.querySelector("link[rel='canonical']");
    if (canonicalLink) canonicalLink.href = storeUrl;

    // Open Graph (Facebook, WhatsApp, etc.)
    const ogUrl = document.querySelector("meta[property='og:url']");
    if (ogUrl) ogUrl.setAttribute('content', storeUrl);

    const ogImage = document.querySelector("meta[property='og:image']");
    if (ogImage) {
      // Asumimos que la imagen OG está en la raíz de la carpeta de imágenes
      ogImage.setAttribute('content', new URL('images/og-image-ruijos-store.jpg', storeUrl).href);
    }

    // Twitter Card
    const twitterImage = document.querySelector("meta[name='twitter:image']");
    if (twitterImage) {
      twitterImage.setAttribute('content', new URL('images/twitter-card-ruijos-store.jpg', storeUrl).href);
    }
  }
});
