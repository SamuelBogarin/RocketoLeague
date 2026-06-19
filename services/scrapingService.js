// ============================================================
// scrapingService.js
// Los servicios contienen funcionalidades reutilizables que
// pueden ser llamadas desde cualquier controlador.
// Este servicio usa Cheerio para leer y extraer información
// de un HTML, como si fuera un mini-buscador de etiquetas.
// ============================================================

const cheerio = require('cheerio');

// Ejemplo de procesamiento asíncrono avanzado
exports.procesarHtmlEjemplo = async (htmlContent) => {
    try {
        const $ = cheerio.load(htmlContent);
        const pageTitle = $('title').first().text().trim();
        const firstH1 = $('h1').first().text().trim();
        const linksCount = $('a').length;
        const formsCount = $('form').length;

        return {
            pageTitle,
            firstH1,
            linksCount,
            formsCount,
        };
    } catch (error) {
        console.error("Error al procesar HTML", error);
        throw new Error("No se pudo procesar el HTML");
    }
};