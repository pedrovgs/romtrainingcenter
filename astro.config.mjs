import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://romtrainingcenter.com',
  integrations: [
    sitemap({
      filter: (page) => page !== 'https://romtrainingcenter.com/',
      i18n: {
        defaultLocale: 'es',
        locales: {
          es: 'es',
          en: 'en',
          de: 'de',
          it: 'it',
          fr: 'fr',
          nl: 'nl',
        },
      },
      serialize(item) {
        if (item.links?.length && !item.links.some((link) => link.hreflang === 'x-default')) {
          item.links.push({
            hreflang: 'x-default',
            url: 'https://romtrainingcenter.com/es/',
          });
        }
        return item;
      },
    }),
  ],
});
