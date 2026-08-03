import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Translate, {translate} from '@docusaurus/Translate';
import styles from './index.module.css';

function HomepageHero() {
  const logoUrl = useBaseUrl('/img/logo-lockup.png');
  return (
    <header className={styles.heroBanner}>
      <div className={styles.heroInner}>
        <img
          className={styles.heroLogo}
          src={logoUrl}
          alt="KartaPay"
          width={120}
          height={146}
        />
        <Heading as="h1" className={styles.heroTitle}>
          <Translate id="homepage.heading">KartaPay Docs</Translate>
        </Heading>
        <p className={styles.heroTagline}>
          <Translate id="homepage.tagline">
            Tout ce dont vous avez besoin pour accepter les paiements avec KartaPay.
          </Translate>
        </p>
        <div className={styles.buttons}>
          <Link className="button button--primary button--lg" to="/user-guide/">
            <Translate id="homepage.userGuideButton">Guide utilisateur</Translate>
          </Link>
          <Link
            className="button button--secondary button--lg"
            to="/developer-guide/">
            <Translate id="homepage.developerGuideButton">Guide développeur</Translate>
          </Link>
        </div>
      </div>
    </header>
  );
}

type QuickLink = {
  titleId: string;
  titleDefault: string;
  descriptionId: string;
  descriptionDefault: string;
  to: string;
};

const quickLinks: QuickLink[] = [
  {
    titleId: 'homepage.card.userGuide.title',
    titleDefault: 'Guide utilisateur',
    descriptionId: 'homepage.card.userGuide.description',
    descriptionDefault:
      "Créez un compte marchand, connectez un fournisseur de paiement et configurez votre tableau de bord.",
    to: '/user-guide/',
  },
  {
    titleId: 'homepage.card.developerGuide.title',
    titleDefault: 'Guide développeur',
    descriptionId: 'homepage.card.developerGuide.description',
    descriptionDefault:
      "Authentification, création de paiements, webhooks et vérification de signature.",
    to: '/developer-guide/',
  },
  {
    titleId: 'homepage.card.apiReference.title',
    titleDefault: 'Référence API',
    descriptionId: 'homepage.card.apiReference.description',
    descriptionDefault:
      "Explorez chaque endpoint, ses paramètres et ses réponses.",
    to: '/developer-guide/category/référence-api',
  },
];

function QuickLinks() {
  return (
    <section className={styles.cards}>
      {quickLinks.map((link) => (
        <Link key={link.to} to={link.to} className={styles.card}>
          <Heading as="h3" className={styles.cardTitle}>
            <Translate id={link.titleId}>{link.titleDefault}</Translate>
          </Heading>
          <p className={styles.cardDescription}>
            <Translate id={link.descriptionId}>{link.descriptionDefault}</Translate>
          </p>
        </Link>
      ))}
    </section>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title={translate({
        id: 'homepage.title',
        message: 'KartaPay Docs',
      })}
      description={translate({
        id: 'homepage.description',
        message: 'Intégrez les paiements avec KartaPay',
      })}>
      <HomepageHero />
      <main className={styles.main}>
        <QuickLinks />
      </main>
    </Layout>
  );
}
