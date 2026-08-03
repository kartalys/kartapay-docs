import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Translate, {translate} from '@docusaurus/Translate';

export default function Home(): ReactNode {
  return (
    <Layout
      title={translate({
        id: 'homepage.title',
        message: 'KartaPay Developers',
      })}
      description={translate({
        id: 'homepage.description',
        message: 'Intégrez les paiements avec KartaPay',
      })}>
      <main style={{padding: '4rem 2rem', maxWidth: 960, margin: '0 auto'}}>
        <Heading as="h1">
          <Translate id="homepage.heading">KartaPay Developers</Translate>
        </Heading>
        <p>
          <Translate id="homepage.tagline">
            Tout ce dont vous avez besoin pour accepter les paiements avec KartaPay.
          </Translate>
        </p>
        <div style={{display: 'flex', gap: '1rem', marginTop: '2rem'}}>
          <Link className="button button--primary button--lg" to="/guide/intro">
            <Translate id="homepage.userGuideButton">Guide utilisateur</Translate>
          </Link>
          <Link className="button button--secondary button--lg" to="/api/getting-started/authentication">
            <Translate id="homepage.apiGuideButton">Guide développeur</Translate>
          </Link>
        </div>
      </main>
    </Layout>
  );
}
