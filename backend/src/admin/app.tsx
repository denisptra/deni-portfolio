import type { StrapiApp } from '@strapi/strapi/admin';

export default {
  config: {
    locales: ['id', 'en'],
    translations: {
      en: {
        'app.components.LeftMenu.navbrand.title': 'denisptra CMS',
        'app.components.LeftMenu.navbrand.workplace': 'Portfolio & Tempat Cerita',
        'Auth.form.welcome.title': 'Welcome to denisptra CMS',
        'Auth.form.welcome.subtitle': 'Kelola cerita santai, project, pengalaman & pesan masuk.',
      },
    },
    theme: {
      dark: {
        colors: {
          primary100: '#1c2b12',
          primary200: '#2e4d19',
          primary500: '#95ec33',
          primary600: '#84dc22',
          primary700: '#6ec015',
          buttonPrimary500: '#95ec33',
          buttonPrimary600: '#84dc22',
        },
      },
    },
  },
  bootstrap(_app: StrapiApp) {},
};
