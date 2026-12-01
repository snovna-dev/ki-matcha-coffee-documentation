const fs = require('node:fs');
const path = require('node:path');

const apkPath = path.join(__dirname, 'static', 'descargas', 'ki-matcha-coffee.apk');
const apkAvailable = fs.existsSync(apkPath) && fs.statSync(apkPath).isFile() && fs.statSync(apkPath).size > 0;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Ki Matcha Coffee',
  tagline: 'Manual de usuario de Ki Matcha Coffee',
  favicon: 'img/favicon.png',
  url: 'https://ki-matcha-coffee.netlify.app',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {hooks: {onBrokenMarkdownLinks: 'throw'}},
  i18n: {defaultLocale: 'es', locales: ['es']},
  customFields: {apkAvailable},
  presets: [
    ['classic', {
      docs: {sidebarPath: require.resolve('./sidebars.js'), routeBasePath: 'manual'},
      blog: false,
      theme: {customCss: require.resolve('./src/css/custom.css')},
    }],
  ],
  themeConfig: {
    colorMode: {defaultMode: 'light', disableSwitch: true, respectPrefersColorScheme: false},
    navbar: {
      title: 'Ki Matcha Coffee',
      logo: {alt: 'Logo de Ki Matcha Coffee', src: 'img/logo.png'},
      items: [
        {type: 'docSidebar', sidebarId: 'manualSidebar', position: 'right', label: 'Manual de usuario'},
        {to: '/#descarga', label: 'Descargar app', position: 'right'},
      ],
    },
    footer: {
      style: 'light',
      links: [
        {title: 'Explora', items: [
          {label: 'Manual de usuario', to: '/manual/introduccion'},
          {label: 'Descarga para Android', to: '/#descarga'},
        ]},
        {title: 'Primeros pasos', items: [
          {label: 'Instalación e ingreso', to: '/manual/primeros-pasos'},
          {label: 'Ayuda y errores comunes', to: '/manual/solucion-de-problemas'},
        ]},
      ],
      copyright: `Ki Matcha Coffee · Manual de usuario · ${new Date().getFullYear()}`,
    },
  },
};

module.exports = config;
