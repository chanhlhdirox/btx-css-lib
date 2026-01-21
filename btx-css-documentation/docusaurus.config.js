// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const lightCodeTheme = require('prism-react-renderer/themes/github');
const darkCodeTheme = require('prism-react-renderer/themes/dracula');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'BTX CSS',
  tagline: 'Design system documentation',
  favicon: 'img/favicon.ico',
  plugins: [
    'docusaurus-plugin-sass'
  ],
  // Set the production url of your site here
  url: 'https://your-docusaurus-test-site.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',
  projectName: 'BTX CSS Lib', // Usually your repo name.

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internalization, you can use this field to set useful
  // metadata like html lang. For example, if your site is Chinese, you may want
  // to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: require.resolve('./sidebars.js'),
        },
        blog: {
          showReadingTime: false
        },
        theme: {
          customCss: require.resolve('./src/css/custom.sass'),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      disableSwitch: true,
      style: 'light',
      navbar: {
        title: 'Design System',
        logo: {
          alt: 'UnifiedPost',
          src: 'data:image/svg+xml,%3Csvg id=\'logo\' xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 400.9 82.2\'%3E%3Cpath d=\'M139.6 30.4c-3.5-.1-6.9 1.5-8.9 4.4v-3.6H122v30.1h8.7V42.2c.9-2.4 3.1-3.9 5.6-4 3.2 0 5.2 1.7 5.2 5.9v17.2h8.7v-19c.2-8.2-4.4-11.9-10.6-11.9zm18.4.7h8.7v30.1H158V31.1zm38.6 0h8.7v30.1h-8.7V31.1zm181.5 21.1c0-6.2-4.8-8.6-10.7-9.6-3.8-.5-6.1-1-6.1-3 0-1.8 1.6-2.9 4.2-2.9s4.4 1.1 5 3.6l7.4-1.9c-1.3-4.7-5.1-8.1-12.4-8.1s-12.7 3.7-12.7 9.6c0 5.7 4.2 8.2 10.4 9.3 3.7.6 6.2 1.4 6.2 3.4s-2 2.8-4.5 2.8c-2.8.2-5.4-1.7-6-4.5l-7.4 2.1c1.5 5.7 6.1 8.8 13.4 8.8 7.8 0 13.2-3.8 13.2-9.6zm-272.8-3.1c0 3.4-1.9 5.4-5.2 5.4s-5.3-2.4-5.3-6V31.1h-8.7v18c0 4.2 1.1 7.2 3.4 9.3 2.5 2.3 6.3 3.5 10.7 3.5 3.7.1 7.4-1 10.3-3.3 2.6-2.2 3.6-4.8 3.6-9.5v-18h-8.7l-.1 18zm71.3-19.6v1.7h-4.5v7.2h4.5v22.9h8.7v-23h6.5v-7.2h-6.6v-1.7c0-2.7 1.2-4.2 4.2-4.2h2.4v-8h-2.4c-8.6.1-12.8 3.8-12.8 12.3zm20-12.2h8.9v8h-8.9v-8zm-38.8 0h8.9v8h-8.9v-8zm242 43.1v-7h-2.4c-2.9 0-4.1-1.5-4.1-4.1v-11h7.6v-7.2h-7.5v-8h-8.5v8h-4.4v7.2h4.3v11c0 7 2.9 10.6 8.9 11.6 2 .3 4.1.2 6.1-.5zM241 45.1c-.3-9.1-6.2-14.8-14.5-14.8-8.1 0-15.1 5.8-15.1 15.7 0 10.5 7.4 15.9 15.8 15.9 6.6 0 11.2-2.6 13.6-6.9l-5.9-4c-1.5 2.6-4.2 4.1-7.2 4.1-4 .2-7.3-2.9-7.5-6.8v-.1h21c-.1-.5-.1-1.3-.2-3.1zm-20.8-2.5c.1-3.2 2.9-5.7 6.1-5.6 3 0 5.8 1.8 5.9 5.6h-12zm46.3-9.6c-2.2-1.7-4.9-2.6-7.6-2.5-7 0-13.6 5.3-13.6 15.6s6.6 15.7 13.6 15.7c3.1 0 6-1.2 8.2-3.4v2.9h8.1V17.8h-8.7V33zm0 14.9c-.1 3.9-2.7 6.1-6 6.1s-6.4-2.4-6.4-7.9 3-7.9 6.4-7.9c3.2-.1 5.9 2.4 6 5.7v4zm46.8-1.8c0-10.4-6.5-15.7-13.6-15.7-3.1-.1-6.2 1.2-8.2 3.6v-2.9h-8.1v41.6h8.7V58.9c2.1 1.8 4.8 2.8 7.6 2.8 7 0 13.6-5.2 13.6-15.6zM298.1 54c-3.3.1-6-2.5-6.1-5.8v-4.1c-.1-3.2 2.5-5.9 5.7-6h.4c3.3 0 6.4 2.4 6.4 7.9s-3.1 8-6.4 8zM333 30.3c-7.8 0-15.5 5.5-15.5 15.7 0 10.4 7.4 15.9 15.5 15.9 7.9 0 15.5-5.6 15.5-15.9s-7.3-15.7-15.5-15.7zm0 23.9c-3.5 0-6.7-2.8-6.7-8.2s3.2-8 6.7-8 6.7 2.7 6.7 8-3.1 8.2-6.7 8.2zm-23.3 24.3h1.9c-.3.9-1.2 1.4-2.1 1.3-1.3 0-2.3-1-2.3-2.7s1-2.7 2.3-2.7c.9 0 1.8.5 2.1 1.4l1.7-.5c-.5-1.6-2.1-2.7-3.8-2.6-2.3 0-4.2 1.8-4.2 4.1v.3c-.2 2.3 1.5 4.2 3.8 4.4h.4c2.1.1 3.9-1.6 4-3.7V77h-3.8v1.5zm20.8-1.5c.5-.4.7-1.1.7-1.7 0-1.4-1.1-2.4-2.5-2.4H324.9v8.5h1.8v-3.5h1.1l2 3.5h2.1l-2.2-3.7c.3-.1.6-.4.8-.7zm-2.2-.7h-1.7v-1.8h1.6c.5 0 1 .3 1 .8v.1c.1.6-.3.9-.9.9zm18.2-3.5c-2.3 0-4.2 1.8-4.2 4.1v.3c-.2 2.3 1.5 4.2 3.8 4.4h.4c2.3 0 4.2-1.8 4.2-4.1v-.3c.2-2.3-1.5-4.2-3.8-4.4h-.4zm0 7c-1.3-.1-2.4-1.2-2.3-2.6v-.1c0-1.7 1-2.7 2.3-2.7s2.3 1 2.3 2.7-1.1 2.7-2.3 2.7zm20.5-1.7c.1.9-.5 1.7-1.4 1.8-.9.1-1.7-.5-1.8-1.4V72.9H362v5.3c-.2 1.7 1.1 3.2 2.8 3.4h.6c2.1 0 3.5-1.1 3.5-3.4V73h-1.8l-.1 5.1zm17-5.2h-3.5v8.5h1.8V78h1.6c1.4.1 2.7-.9 2.8-2.3v-.3c0-1.4-1.1-2.5-2.4-2.5h-.3zm-.3 3.5h-1.4v-1.9h1.4c.5-.1 1 .3 1.1.9v.1c0 .6-.4.9-1.1.9z\' fill=\'%23ffffff\'%3E%3C/path%3E%3Cpath fill=\'none\' stroke=\'%23ffffff\' stroke-width=\'4\' stroke-miterlimit=\'10\' d=\'M2 13.8L30.3 2.1l23.9 8.3 10.7 18.3-13.2 36.6-34.8 14.4L2 54.3z\'%3E%3C/path%3E%3C/svg%3E',
        },
        items: [
          {
            type: 'doc',
            docId: 'getting-started',
            position: 'left',
            label: 'Documentation',
          },
          {
            href: 'https://bitbucket.org/unifiedpost/btx-css-lib',
            label: 'Bitbucket',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'light',
        links: [],
        copyright: `Copyright © ${new Date().getFullYear()} UnifiedPost`,
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
      },
    }),
};

module.exports = config;
