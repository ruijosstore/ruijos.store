/**
 * data-templates.js
 * Almacena la configuración de las plantillas para el generador de posts de redes sociales.
 * 
 * Estructura de cada objeto:
 * - id: Identificador único de la plantilla.
 * - name: Nombre descriptivo que verá el usuario (ej. "Clásico Blanco", "Oferta Especial Rojo").
 * - format: El 'value' del select de formato al que pertenece (ej. 'instagram-post', 'instagram-story').
 * - url: La ruta a la imagen de la plantilla.
 */
window.socialTemplates = [
    // Plantilla por defecto para todos los formatos
    { id: 0, name: 'Fondo Blanco (Por Defecto)', format: 'all', url: '' },

    // Plantillas para Instagram Post (1080x1080)
    { id: 101, name: 'Oferta Flash - Naranja', format: 'instagram-post', url: './images/post-templates/ig-post-oferta.png' },
    { id: 102, name: 'Nuevo Producto - Azul', format: 'instagram-post', url: './images/post-templates/gemsStore_instagram_post_10880x1080pxs-blueGreen.webp' },
    { id: 103, name: 'Nuevo Producto - Amarillo Pixelado', format: 'instagram-post', url: './images/post-templates/gemsStore_instagram_post_1080x1080pxs-amarillo_pixelado-brown.webp' },


    // Plantillas para Instagram Story (1080x1920)
    { id: 201, name: 'Story Clásica - Degradado', format: 'instagram-story', url: './images/post-templates/ig-story-gradiente.png' },
    { id: 202, name: 'Story "Pregúntame" - Verde', format: 'instagram-story', url: './images/post-templates/ig-story-pregunta.png' },

    // Plantillas para Facebook Post (1200x630)
    { id: 301, name: 'Anuncio Horizontal - Oscuro', format: 'facebook-post', url: './images/post-templates/fb-post-oscuro.png' }

    // ... puedes añadir más plantillas para 'whatsapp-status', 'pinterest-pin', etc.
];