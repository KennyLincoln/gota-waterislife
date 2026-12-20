/*
 * Configuración del chat de WATERisLIFE.
 * Es el único archivo que hay que tocar para apuntar el chat a otra API.
 *
 * La página elige sola la API según dónde se abre:
 * - En tu computador (localhost o un archivo): la API local, apiLocal.
 * - Publicada en internet (GitHub Pages): la API en Render, apiPublica.
 * Ambas sin barra final. La API publicada solo acepta llamadas desde los sitios
 * que lista su variable CORS_ORIGENES.
 */
const apiLocal = "http://127.0.0.1:8000";
const apiPublica = "https://gota-api-4t49.onrender.com"; 

const enMiComputador = ["localhost", "127.0.0.1", ""].includes(location.hostname);

window.WATERISLIFE_CONFIG = {
  apiBaseUrl: enMiComputador || !apiPublica ? apiLocal : apiPublica,

  // Canales oficiales de WATERisLIFE.
  donateUrl: "https://waterislife.org/donate/",
  financialsUrl: "https://waterislife.org/financials/",
  contactEmail: "info@waterislife.org",

  // Tiempo máximo de espera de una respuesta, en segundos.
  timeoutSeconds: 45,
};
