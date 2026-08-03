import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'KartaPay Docs',
  tagline: 'Integrate payments with KartaPay',
  favicon: 'img/favicon-32x32.png',

  headTags: [
    {
      tagName: 'link',
      attributes: {
        rel: 'icon',
        type: 'image/png',
        sizes: '16x16',
        href: '/img/favicon-16x16.png',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'apple-touch-icon',
        sizes: '180x180',
        href: '/img/apple-touch-icon.png',
      },
    },
  ],

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://docs.kartapay.me',
  // Set the /<baseUrl>/ pathname under which your site is served
  // Served from the custom domain root, not a GitHub Pages subpath
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'kartalys', // Usually your GitHub org/user name.
  projectName: 'kartapay-docs', // Usually your repo name.

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en'],
  },

  markdown: {
    mermaid: true,
  },
  themes: ['@docusaurus/theme-mermaid', 'docusaurus-theme-openapi-docs'],

  presets: [
    [
      'classic',
      {
        docs: {
          id: 'default',
          path: 'docs',
          routeBasePath: 'user-guide',
          sidebarPath: './sidebars.ts',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl: 'https://github.com/kartalys/kartapay-docs/tree/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'developer-guide',
        path: 'developer-guide',
        routeBasePath: 'developer-guide',
        sidebarPath: './sidebarsDeveloperGuide.ts',
        docItemComponent: '@theme/ApiItem',
        editUrl: 'https://github.com/kartalys/kartapay-docs/tree/main/',
      },
    ],
    [
      'docusaurus-plugin-openapi-docs',
      {
        id: 'api-reference',
        docsPluginId: 'developer-guide',
        config: {
          payments: {
            specPath: 'openapi/openapi.json',
            outputDir: 'developer-guide/reference',
            sidebarOptions: {
              groupPathsBy: 'tag',
            },
          },
        },
      },
    ],
  ],

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'KartaPay Docs',
      logo: {
        alt: 'KartaPay Logo',
        src: 'img/logo.png',
      },
      items: [
        {
          type: 'docSidebar',
          docsPluginId: 'default',
          sidebarId: 'userGuideSidebar',
          position: 'left',
          label: 'Guide utilisateur',
        },
        {
          type: 'docSidebar',
          docsPluginId: 'developer-guide',
          sidebarId: 'developerGuideSidebar',
          position: 'left',
          label: 'Guide développeur',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
        {
          href: 'https://github.com/kartalys/kartapay-docs',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentation',
          items: [
            {
              label: 'Introduction',
              to: '/user-guide/',
            },
          ],
        },
        {
          title: 'Plus',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/kartalys/kartapay-docs',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Kartalys. Créé avec Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
