import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  apiGuideSidebar: [
    {
      type: 'category',
      label: 'Getting Started',
      items: [
        'getting-started/authentication',
        'getting-started/environments',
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
  ],
};

export default sidebars;
