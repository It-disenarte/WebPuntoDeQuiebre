// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Sitio 100% estático para hosting compartido (Hostinger). El formulario usa public/api/diagnostico.php.
export default defineConfig({
  site: 'https://www.puntodequiebre.pro',
  trailingSlash: 'never',
  integrations: [
    sitemap({
      // Creadores está oculta por ahora (noindex); la página de error y la API no se listan.
      filter: (page) => !/\/(creadores|404|api)(\/|$)/.test(page),
      i18n: undefined,
      serialize(item) {
        item.url = item.url.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
        const u = item.url.replace(/\/$/, '');
        const prioridad = { '': 1.0, '/mentorias': 0.9, '/crm': 0.9, '/diagnostico': 0.9, '/como-nacimos': 0.6 };
        const ruta = u.replace('https://www.puntodequiebre.pro', '');
        item.priority = prioridad[ruta] ?? 0.3;
        item.changefreq = ruta === '' ? 'weekly' : 'monthly';
        item.lastmod = new Date().toISOString();
        return item;
      },
    }),
  ],
  // /crm.html en vez de /crm/index.html: el .htaccess sirve /crm sin barra final (coincide con el canonical).
  build: { format: 'file' },
  // Permite abrir el servidor local a través de un túnel temporal para compartir avances.
  vite: { server: { allowedHosts: true }, preview: { allowedHosts: true } },
});
