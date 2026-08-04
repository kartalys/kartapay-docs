import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const apiReferenceSidebar = require('./developer-guide/reference/sidebar.ts');

const sidebars: SidebarsConfig = {
  developerGuideSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Prise en main',
      items: [
        'getting-started/environments',
        'getting-started/authentication',
      ],
    },
    {
      type: 'category',
      label: 'Guides',
      items: [
        'guides/create-a-payment',
        'guides/handle-cancel-and-approve',
        'guides/receive-webhooks',
        'guides/verify-webhook-signatures',
      ],
    },
    'errors-and-idempotency',
    {
      type: 'category',
      label: 'Référence API',
      link: {type: 'generated-index', title: 'Référence API'},
      items: apiReferenceSidebar,
    },
  ],
};

export default sidebars;
