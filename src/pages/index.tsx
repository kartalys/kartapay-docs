import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

export default function Home(): ReactNode {
  return (
    <Layout
      title="KartaPay Developers"
      description="Integrate payments with KartaPay">
      <main style={{padding: '4rem 2rem', maxWidth: 960, margin: '0 auto'}}>
        <Heading as="h1">KartaPay Developers</Heading>
        <p>Everything you need to accept payments with KartaPay.</p>
        <div style={{display: 'flex', gap: '1rem', marginTop: '2rem'}}>
          <Link className="button button--primary button--lg" to="/guide/intro">
            User Guide
          </Link>
          <Link className="button button--secondary button--lg" to="/api/getting-started/authentication">
            API Integration Guide
          </Link>
        </div>
      </main>
    </Layout>
  );
}
