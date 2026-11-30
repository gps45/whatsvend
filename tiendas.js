/**
 * ============================================================================
 * WhatsVend - Directorio de Tiendas (tiendas.js)
 * ============================================================================
 * Aquí registras cada negocio que usa WhatsVend y su enlace/ID de hoja en
 * Google Sheets, además de los datos de contacto de WhatsVend para captar
 * nuevos clientes desde el pie de página de cada tienda.
 * ============================================================================
 */

const WHATSAPP_CREADOR_CONFIG = {
const WHATSAPP_CREADOR_CONFIG = {
  marcaPortada: 'WhatsVend',
  autorTarjeta: 'CRISTIAN R. SILVA',
  subtituloTarjeta: 'TIENDA ONLINE DESARROLLADO POR',
  etiquetaSuperior: 'TIENDA ONLINE CREADA POR CRISTIAN R. SILVA CON TECNOLOGÍA WHATSVEND',
  titulo: 'Tu negocio también puede vender así',
  descripcion:
    'Creamos catálogos y menús digitales rápidos y listos para recibir pedidos organizados por WhatsApp.',
  beneficios: [
    '✓ Carrito inteligente',
    '✓ Pedidos por WhatsApp',
    '✓ Diseño adaptable'
  ],
  whatsappNumero: '593939665618',
  textoBotonWhatsapp: 'WhatsApp',
  mensajePredeterminado:
    'Hola Cristian R. Silva, quiero información para crear mi tienda online con Tecnología WhatsVend.'
};

/**
 * Directorio de tiendas registradas.
 * - `slug`: ruta limpia en la URL (ej. /vend -> whatvend.pages.dev/vend)
 * - `sheetId`: ID del documento de Google Sheets de esa tienda
 * - `sheetUrlCsv` / `sheetUrlJson`: opcionalmente puedes poner URLs directas
 *   de exportación (por ejemplo vía Apps Script doGet o publicación CSV).
 */
const TIENDAS_WHATSAPPVEND = {
  foodwars: {
    nombreReferencia: 'Food Wars',
    activo: true,
    sheetId: '1ZBB7sOqFr9grdM_lzquL4-60xEO1jubjTGvbTNf7XJU',
    // Si usas un Apps Script publicado como Web App (doGet) que devuelve JSON
    // con las pestañas { Config, Portada, Secciones, Productos, Extras, ModulosExtra },
    // pon aquí la URL `/exec`. Si queda vacío, se intentará leer CSV público.
    logoUrl: 'https://pub-9275df094c63464c97430cc76cd36126.r2.dev/foodwars/foodwars-logo.png',
    appsScriptUrl: ''
  },

   oceano: {
    nombreReferencia: 'OCEANO',
    activo: true,
    sheetId: '1ZqFr9grdM_lzquL4-60xEO1jubjTGvbTNf7XJU',
    // Si usas un Apps Script publicado como Web App (doGet) que devuelve JSON
    // con las pestañas { Config, Portada, Secciones, Productos, Extras, ModulosExtra },
    // pon aquí la URL `/exec`. Si queda vacío, se intentará leer CSV público.
     logoUrl: '',
    appsScriptUrl: ''
  }
};

/**
 * Resuelve qué tienda cargar según la URL actual:
 * 1) Query string: `?tienda=vend`
 * 2) Ruta limpia: `/vend` o `/vend/` (ignorando archivos como `/index.html`)
 * 3) Por defecto: `'vend'`
 */
function resolverSlugTiendaActual() {
  const params = new URLSearchParams(window.location.search);
  const queryTienda = (params.get('tienda') || '').trim().toLowerCase();
  if (queryTienda) return queryTienda;

  const pathname = window.location.pathname.replace(/^\/+|\/+$/g, '');
  if (pathname && !pathname.includes('.')) {
    const primerSegmento = pathname.split('/')[0].toLowerCase();
    if (primerSegmento && TIENDAS_WHATSAPPVEND[primerSegmento]) {
      return primerSegmento;
    }
  }

  return 'foodwars';
}
