---
sidebar_position: 4
sidebar_label: Aperçu du dashboard
---

# Aperçu

Deux sections du tableau de bord sont indispensables à l'intégration :
**Développeur**, pour vos identifiants API et vos webhooks, et **Modules**,
pour vos fournisseurs de paiement.

## Section Développeur

Une fois connecté, rendez-vous dans la section **Développeur** du tableau
de bord KartaPay, qui comporte deux pages :

- **Clés d'API** : créez une clé, qui vous fournit un **Client ID** et un
  **Client Secret** utilisés pour vous authentifier auprès de l'API
  KartaPay (voir [Authentification](/developer-guide/getting-started/authentication)).
- **Webhooks** : ajoutez un ou plusieurs **webhooks** pour recevoir les
  mises à jour sur les changements de statut des paiements (voir [Recevoir
  des webhooks](/developer-guide/guides/receive-webhooks)).

Chaque webhook est sécurisé par une signature afin que vous puissiez
vérifier que les événements proviennent bien de KartaPay — voir [Vérifier
la signature des webhooks](/developer-guide/guides/verify-webhook-signatures).

## Section Modules

Utilisée pour connecter des fournisseurs de paiement (Holo, MVola) à votre
compte marchand — voir [Connecter un fournisseur de
paiement](./connect-a-payment-provider).

:::info[Paiements de test en staging]
L'environnement de staging simule des paiements réels sans jamais déplacer
d'argent : aucun des comptes n'y est réel. Pour vous permettre de tester
sans délai, un compte MVola factice y est activé par défaut — vous pouvez
donc suivre le [guide de création d'un paiement](/developer-guide/guides/create-a-payment)
immédiatement, sans configurer de module au préalable.
:::

:::tip[Étape suivante]
Passez en revue la [checklist de mise en production](./going-live-checklist)
avant de basculer votre intégration en production.
:::
