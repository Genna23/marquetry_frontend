// @ts-check
import { writeFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import { storyblok }  from '@storyblok/astro';

import netlify from '@astrojs/netlify/functions';

import basicSsl from '@vitejs/plugin-basic-ssl'

import { loadEnv } from 'vite';

import tailwindcss from '@tailwindcss/vite';

import icon from 'astro-icon';

const { STORYBLOK_DELIVERY_API_TOKEN, STORYBLOK_IS_PREVIEW } = loadEnv(
    import.meta.env.MODE,
    process.cwd(),
    '',
);

const site = 'https://rk-marquetry.ru';
export default defineConfig({
  site,
  vite: {
    plugins: [tailwindcss(), basicSsl()]
  },
  integrations: [storyblok({
    bridge: STORYBLOK_IS_PREVIEW === 'true' || import.meta.env.DEV,
    accessToken: STORYBLOK_DELIVERY_API_TOKEN,
    apiOptions: { region: process.env.STORYBLOK_REGION ?? 'eu' },
    components: {                
      page: 'components/home/Page',
      hero: 'components/home/Hero',
      about: 'components/home/About',
      routes: 'components/home/Routes',
      prices_services: 'components/home/Services',
      portfolio: 'components/home/Portfolio',
      materials: 'components/home/Materials',
      cooperation: 'components/home/Cooperation',
      contacts: 'components/home/Contacts',
      button: 'components/base/Button',
      social_link: 'components/base/Icon',
      modal: 'components/base/Modal'
    },
  }), icon(), {
    name: 'sitemap',
    hooks: {
      'astro:build:done': async ({ pages, dir }) => {
        const urls = pages.map(({ pathname }) => {
          const loc = new URL(pathname, site).href.replaceAll('&', '&amp;');
          return '<url><loc>' + loc + '</loc></url>';
        });
        await writeFile(new URL('sitemap.xml', dir), [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...urls, '</urlset>'
        ].join('\n'));
      }
    }
  }],
  output: STORYBLOK_IS_PREVIEW === 'true' ? 'server' : 'static',
  // adapter: netlify()
});