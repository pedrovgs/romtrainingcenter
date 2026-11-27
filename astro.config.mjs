import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = process.env.PUBLIC_SITE_URL || 'https://pedrovgs.github.io';
const base = new URL(site).hostname === 'pedrovgs.github.io' ? '/romtrainingcenter' : '';

export default defineConfig({
  site,
  base,
  integrations: [
    sitemap({
      filter: (page) => page !== new URL(`${base}/`, site).href,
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
            url: new URL(`${base}/es/`, site).href,
          });
        }
        return item;
      },
    }),
  ],
});
